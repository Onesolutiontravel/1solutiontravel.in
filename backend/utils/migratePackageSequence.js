import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './db.js';
import Package from '../models/package.model.js';

dotenv.config();

// Disable implicit auto-index creation so dry-run mode is truly non-destructive.
mongoose.set('autoIndex', false);

const args = new Set(process.argv.slice(2));
const shouldApply = args.has('--apply');
const forceApply = args.has('--force');
const MAX_UPDATES_WITHOUT_FORCE = 1000;

const getPackagesForPlanning = async () => {
   return Package.find({})
      .select('_id title sequence createdAt')
      .sort({ createdAt: 1, _id: 1 })
      .lean();
};

const getDatasetSignature = packages => {
   return packages
      .map(pkg => `${String(pkg._id)}:${pkg.sequence ?? 'null'}`)
      .join('|');
};

const ensureDatasetUnchanged = async previousSignature => {
   const latestPackages = await getPackagesForPlanning();
   const latestSignature = getDatasetSignature(latestPackages);

   if (latestSignature !== previousSignature) {
      throw new Error(
         'Package dataset changed after planning. Re-run migration during a maintenance window.'
      );
   }
};

const ensureUniqueSequenceIndex = async () => {
   const indexes = await Package.collection.indexes();
   const sequenceIndex = indexes.find(index => index.key?.sequence === 1);

   if (sequenceIndex && !sequenceIndex.unique) {
      console.log(`Dropping non-unique sequence index: ${sequenceIndex.name}`);
      await Package.collection.dropIndex(sequenceIndex.name);
   }

   await Package.collection.createIndex(
      { sequence: 1 },
      { unique: true, name: 'sequence_1' }
   );
};

const buildReorderPlan = packages => {
   const phaseOneOperations = [];
   const phaseTwoOperations = [];
   const changes = [];

   const maxAbsSequence = packages.reduce((max, pkg) => {
      if (!Number.isInteger(pkg.sequence)) {
         return max;
      }

      return Math.max(max, Math.abs(pkg.sequence));
   }, 0);

   const temporaryOffset = maxAbsSequence + packages.length + 100;

   packages.forEach((pkg, index) => {
      const targetSequence = index + 1;

      if (pkg.sequence === targetSequence) {
         return;
      }

      const temporarySequence = -(temporaryOffset + targetSequence);

      phaseOneOperations.push({
         updateOne: {
            filter: { _id: pkg._id },
            update: { $set: { sequence: temporarySequence } },
         },
      });

      phaseTwoOperations.push({
         updateOne: {
            filter: { _id: pkg._id },
            update: { $set: { sequence: targetSequence } },
         },
      });

      changes.push({
         id: String(pkg._id),
         title: pkg.title || null,
         oldSequence: pkg.sequence ?? null,
         newSequence: targetSequence,
      });
   });

   return {
      phaseOneOperations,
      phaseTwoOperations,
      changes,
   };
};

const getBackupFilePath = () => {
   const now = new Date();
   const safeTimestamp = now.toISOString().replace(/[:.]/g, '-');
   return path.resolve(
      process.cwd(),
      'migration-backups',
      `package-sequence-backup-${safeTimestamp}.json`
   );
};

const writeBackupFile = async packages => {
   const backupFilePath = getBackupFilePath();
   const backupDir = path.dirname(backupFilePath);

   await fs.mkdir(backupDir, { recursive: true });
   await fs.writeFile(
      backupFilePath,
      JSON.stringify(
         {
            createdAt: new Date().toISOString(),
            totalPackages: packages.length,
            packages: packages.map(pkg => ({
               id: String(pkg._id),
               title: pkg.title || null,
               sequence: pkg.sequence ?? null,
               createdAt: pkg.createdAt || null,
            })),
         },
         null,
         2
      ),
      'utf-8'
   );

   return backupFilePath;
};

const printSummary = async totalPackages => {
   const [minDoc, maxDoc, duplicateGroups] = await Promise.all([
      Package.findOne({}).sort({ sequence: 1 }).select('sequence').lean(),
      Package.findOne({}).sort({ sequence: -1 }).select('sequence').lean(),
      Package.aggregate([
         { $group: { _id: '$sequence', count: { $sum: 1 } } },
         { $match: { count: { $gt: 1 } } },
         { $limit: 5 },
      ]),
   ]);

   console.log('\nMigration summary:');
   console.log(`- Total packages: ${totalPackages}`);
   console.log(`- Min sequence: ${minDoc?.sequence ?? null}`);
   console.log(`- Max sequence: ${maxDoc?.sequence ?? null}`);
   console.log(`- Duplicate sequence groups: ${duplicateGroups.length}`);
};

const applyPlan = async plan => {
   const session = await mongoose.startSession();

   try {
      await session.withTransaction(async () => {
         if (plan.phaseOneOperations.length > 0) {
            await Package.bulkWrite(plan.phaseOneOperations, {
               ordered: true,
               session,
            });
         }

         if (plan.phaseTwoOperations.length > 0) {
            await Package.bulkWrite(plan.phaseTwoOperations, {
               ordered: true,
               session,
            });
         }
      });
   } finally {
      await session.endSession();
   }
};

const migratePackageSequence = async () => {
   let exitCode = 0;

   try {
      console.log('Starting package sequence migration...');
      console.log(
         shouldApply
            ? 'Mode: APPLY (writes enabled)'
            : 'Mode: DRY RUN (no writes)'
      );

      await connectDB();

      const packages = await getPackagesForPlanning();
      const totalPackages = packages.length;

      if (totalPackages === 0) {
         console.log('No packages found. Nothing to migrate.');
         return;
      }

      const datasetSignature = getDatasetSignature(packages);
      const plan = buildReorderPlan(packages);
      const affectedDocuments = plan.changes.length;

      console.log(`Total packages scanned: ${totalPackages}`);
      console.log(`Packages requiring sequence updates: ${affectedDocuments}`);

      if (affectedDocuments > 0) {
         console.log('\nSample changes (up to first 10):');
         plan.changes.slice(0, 10).forEach(change => {
            console.log(
               `- ${change.id}: ${change.oldSequence ?? 'null'} -> ${change.newSequence}`
            );
         });
      }

      if (affectedDocuments === 0) {
         if (shouldApply) {
            await ensureUniqueSequenceIndex();
         }

         await printSummary(totalPackages);
         console.log('No sequence updates were required.');
         return;
      }

      if (!shouldApply) {
         console.log('\nDry run complete.');
         console.log(
            'If this plan looks correct, run: npm run migrate:package-sequence:apply'
         );
         return;
      }

      if (affectedDocuments > MAX_UPDATES_WITHOUT_FORCE && !forceApply) {
         throw new Error(
            `Refusing to update ${affectedDocuments} packages without --force. Re-run with --force after review.`
         );
      }

      await ensureDatasetUnchanged(datasetSignature);
      const backupPath = await writeBackupFile(packages);
      console.log(`Backup written to: ${backupPath}`);

      await applyPlan(plan);
      await ensureUniqueSequenceIndex();
      await printSummary(totalPackages);

      console.log('\nPackage sequence migration completed successfully.');
   } catch (error) {
      exitCode = 1;
      console.error('Package sequence migration failed:', error.message || error);
   } finally {
      process.exit(exitCode);
   }
};

migratePackageSequence();
