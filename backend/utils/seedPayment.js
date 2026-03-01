import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './db.js';
import Payment from '../models/payment.model.js';

// Load environment variables
dotenv.config();

/**
 * Seed Payment Settings
 * Creates initial payment settings document with default values
 */
const seedPaymentSettings = async () => {
   try {
      console.log('🔄 Starting payment settings seeding...');

      // Connect to database
      await connectDB();

      // Check if payment settings already exist
      const existingSettings = await Payment.findOne();

      if (existingSettings) {
         console.log('✅ Payment settings already exist:');
         console.log('   - ID:', existingSettings._id);
         console.log('   - Enabled:', existingSettings.isEnabled);
         console.log('   - Has QR Code:', !!existingSettings.qrCodeUrl);
         console.log('\n💡 Use the admin panel to update existing settings.');
         process.exit(0);
      }

      // Create default payment settings
      const paymentSettings = new Payment({
         isEnabled: false,
         qrCodeUrl: null,
         qrCodePublicId: null,
         upiId: null,
         instructions: 'Please scan the QR code to complete your payment. Once payment is done, share the transaction ID with us.',
         changeHistory: [],
      });

      await paymentSettings.save();

      console.log('✅ Payment settings seeded successfully!');
      console.log('\n📋 Initial Settings:');
      console.log('   - ID:', paymentSettings._id);
      console.log('   - Enabled:', paymentSettings.isEnabled);
      console.log('   - QR Code:', paymentSettings.qrCodeUrl || 'Not set');
      console.log('   - UPI ID:', paymentSettings.upiId || 'Not set');
      console.log('   - Instructions:', paymentSettings.instructions || 'Not set');
      console.log('\n🎉 You can now access the admin panel to upload QR code and configure payment settings.');

      process.exit(0);
   } catch (error) {
      console.error('❌ Error seeding payment settings:', error);
      process.exit(1);
   }
};

// Run seeder
seedPaymentSettings();
