import cron from 'node-cron';
import User from '../models/user.model.js';

/**
 * Cleanup unverified users that are older than 24 hours
 * Runs every hour at minute 0
 * Cron schedule: '0 * * * *' (At minute 0 of every hour)
 */
export const cleanupUnverifiedUsers = async () => {
   try {
      const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

      // Find and delete unverified users created more than 24 hours ago
      const result = await User.deleteMany({
         isVerified: false,
         createdAt: { $lt: twentyFourHoursAgo }
      });

      if (result.deletedCount > 0) {
         console.log('='.repeat(60));
         console.log(`🧹 Cleanup Job - ${new Date().toISOString()}`);
         console.log(`✅ Deleted ${result.deletedCount} unverified user(s) older than 24 hours`);
         console.log('='.repeat(60));
      } else {
         console.log(`🧹 Cleanup Job - ${new Date().toISOString()}: No unverified users to delete`);
      }

      return {
         success: true,
         deletedCount: result.deletedCount,
         timestamp: new Date()
      };

   } catch (error) {
      console.error('❌ Cleanup Job Error:', error);
      return {
         success: false,
         error: error.message,
         timestamp: new Date()
      };
   }
};

/**
 * Initialize and schedule the cleanup cron job
 * Runs every hour at minute 0
 */
export const initCleanupJob = () => {
   // Schedule to run every hour at minute 0
   // Cron format: minute hour day month weekday
   const job = cron.schedule('0 * * * *', async () => {
      await cleanupUnverifiedUsers();
   }, {
      scheduled: true,
      timezone: 'UTC' // Use UTC or change to your preferred timezone
   });

   console.log('✅ Cleanup job scheduled: Runs every hour to delete unverified users older than 24 hours');

   return job;
};

/**
 * Manual cleanup trigger (for testing or immediate execution)
 */
export const runCleanupNow = async () => {
   console.log('🔧 Manual cleanup triggered...');
   return await cleanupUnverifiedUsers();
};

export default {
   cleanupUnverifiedUsers,
   initCleanupJob,
   runCleanupNow
};
