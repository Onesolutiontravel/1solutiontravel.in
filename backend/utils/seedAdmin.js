import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Admin from '../models/admin.model.js';
import connectDB from './db.js';

// Load environment variables
dotenv.config();

/**
 * Admin Injection Script
 * Usage: node backend/utils/seedAdmin.js
 * 
 * This script will create a demo admin user with predefined credentials.
 * Perfect for development and testing purposes.
 */

// Demo Admin Profile
const DEMO_ADMIN = {
   email: process.env.ADMIN_EMAIL || 'admin@1solutiontravel.in',
   phone: process.env.ADMIN_PHONE || '+916296869329',
   password: process.env.ADMIN_PASSWORD || '',
};

const seedAdmin = async () => {
   try {
      console.log('🚀 Starting Admin Injection Script...\n');

      // Connect to database
      await connectDB();
      console.log('✅ Database connected successfully!\n');

      // Check if admin already exists
      const existingAdmin = await Admin.findOne({
         $or: [{ email: DEMO_ADMIN.email }, { phone: DEMO_ADMIN.phone }]
      });

      if (existingAdmin) {
         console.log('⚠️  Admin already exists in database!');
         console.log('='.repeat(60));
         console.log(`   Email: ${existingAdmin.email}`);
         console.log(`   Phone: ${existingAdmin.phone || 'Not set'}`);
         console.log(`   Created: ${existingAdmin.createdAt}`);
         console.log('='.repeat(60));
         console.log('\n💡 Options:');
         console.log('   1. Use existing credentials to login');
         console.log('   2. Delete admin manually from database');
         console.log('   3. Use different email/phone in .env file');
         console.log('\n📝 To delete: db.admins.deleteOne({email: "admin@onesolutiontravel.com"})');
         process.exit(0);
      }

      console.log('📝 Creating demo admin profile...');

      // Create new admin
      const admin = new Admin({
         email: DEMO_ADMIN.email,
         phone: DEMO_ADMIN.phone,
         password: DEMO_ADMIN.password,
      });

      await admin.save();

      console.log('\n✅ Demo Admin Created Successfully!');
      console.log('='.repeat(60));
      console.log('📋 ADMIN CREDENTIALS (Save these securely)');
      console.log('='.repeat(60));
      console.log(`   Email     : ${admin.email}`);
      console.log(`   Phone     : ${admin.phone}`);
      console.log(`   Password  : ${DEMO_ADMIN.password}`);
      console.log(`   Admin ID  : ${admin._id}`);
      console.log(`   Created   : ${admin.createdAt}`);
      console.log('='.repeat(60));

      console.log('\n🔐 LOGIN INSTRUCTIONS:');
      console.log('   1. Navigate to: http://localhost:5173/admin/login');
      console.log('   2. Use email/phone + password to login');
      console.log('   3. Change password after first login!');

      console.log('\n📡 API ENDPOINT:');
      console.log('   POST http://localhost:3000/api/admin/login');
      console.log('   Body: { "email": "admin@onesolutiontravel.com", "password": "Admin@123" }');

      console.log('\n⚠️  SECURITY REMINDERS:');
      console.log('   • Change the default password immediately');
      console.log('   • Use strong passwords in production');
      console.log('   • Never commit credentials to version control');
      console.log('   • Use environment variables for sensitive data');

      console.log('\n✨ Admin injection completed successfully!\n');

      process.exit(0);
   } catch (error) {
      console.error('\n❌ Error during admin injection:');
      console.error(`   ${error.message}`);

      if (error.code === 11000) {
         console.error('\n💡 Duplicate key error - Admin with this email/phone already exists');
      }

      console.error('\n📝 Troubleshooting:');
      console.error('   1. Check MongoDB connection string in .env');
      console.error('   2. Verify database is running');
      console.error('   3. Check network connectivity');

      process.exit(1);
   }
};

// Run the seed script
console.log('\n' + '='.repeat(60));
console.log('   🔧 TRAVEL AGENCY - ADMIN INJECTION TOOL');
console.log('='.repeat(60) + '\n');

seedAdmin();

