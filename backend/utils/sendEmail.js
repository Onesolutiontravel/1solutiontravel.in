import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter using environment variables
const createTransporter = () => {
   const requiredEnvVars = [
      'SMTP_HOST',
      'SMTP_PORT',
      'SMTP_USER',
      'SMTP_PASSWORD',
      'FROM_EMAIL',
   ];
   const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

   if (missingVars.length > 0) {
      throw new Error(
         `Missing required environment variables: ${missingVars.join(', ')}`
      );
   }

   return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT),
      secure: false,
      requireTLS: true,
      auth: {
         user: process.env.SMTP_USER,
         pass: process.env.SMTP_PASSWORD,
      },
      pool: true,
      maxConnections: 5,
      maxMessages: 10,
      rateDelta: 1000,
      rateLimit: 14,
      tls: {
         rejectUnauthorized: true,
         servername: process.env.SMTP_HOST,
      },
      connectionTimeout: 60000,
      greetingTimeout: 30000,
      socketTimeout: 60000,
   });
};

/**
 * Send a single email with retry logic
 * @param {Object} mailOptions - { to, subject, html }
 * @param {number} retryCount - Number of retry attempts (default: 3)
 * @returns {Promise<{success: boolean, messageId?: string, error?: string}>}
 */
export const sendEmail = async (mailOptions, retryCount = 3) => {
   let lastError;

   for (let attempt = 1; attempt <= retryCount; attempt++) {
      try {
         const transporter = createTransporter();

         const emailToSend = {
            ...mailOptions,
            from: `1 Solution Travel <${process.env.FROM_EMAIL}>`,
         };

         const result = await transporter.sendMail(emailToSend);
         transporter.close();

         return {
            success: true,
            messageId: result.messageId,
            attempt,
         };
      } catch (error) {
         lastError = error;
         console.error(`Email sending failed (attempt ${attempt}/${retryCount}):`, error.message);

         if (attempt < retryCount) {
            const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000);
            await new Promise(resolve => setTimeout(resolve, delay));
         }
      }
   }

   console.error(`Email sending failed after ${retryCount} attempts:`, lastError.message);
   return {
      success: false,
      error: lastError.message,
      attempts: retryCount,
   };
};

/**
 * Verify SMTP configuration is working
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const verifyEmailConfig = async () => {
   try {
      const transporter = createTransporter();
      await transporter.verify();
      transporter.close();
      if (process.env.NODE_ENV !== 'production') {
         console.log('✅ SMTP configuration verified successfully');
      }
      return { success: true };
   } catch (error) {
      console.error('❌ SMTP configuration verification failed:', error.message);
      return { success: false, error: error.message };
   }
};
