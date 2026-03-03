import { sendEmail } from './sendEmail.js';
import {
   otpRegistrationTemplate,
   otpForgotPasswordTemplate,
   registrationSuccessTemplate,
   adminOTPTemplate,
   adminForgotPasswordOTPTemplate,
} from './emailTemplates.js';

/**
 * Fire-and-forget email queue.
 * Sends emails asynchronously — never blocks the API response.
 * Errors are logged internally; callers don't need try/catch.
 */

/**
 * Queue a single email (fire-and-forget)
 * @param {string} to - Recipient email
 * @param {{ subject: string, html: string }} template - Template object
 */
const queueEmail = (to, template) => {
   // Fire and forget — no await, no throw
   sendEmail({
      to,
      subject: template.subject,
      html: template.html,
   }).then((result) => {
      if (result.success) {
         if (process.env.NODE_ENV !== 'production') {
            console.log(`📧 Email sent to ${to} (${template.subject}) [attempt ${result.attempt}]`);
         }
      } else {
         console.error(`Email FAILED to ${to}: ${result.error}`);
      }
   }).catch((err) => {
      console.error(`Email queue error for ${to}:`, err.message);
   });
};

/**
 * Send OTP email — picks the right template based on context
 * @param {string} to - Recipient email
 * @param {string} name - User's name
 * @param {string} otp - 6-digit OTP
 * @param {'register'|'login'|'forgot-password'} context - Which flow triggered this
 */
export const sendOTPEmail = (to, name, otp, context = 'register') => {
   const template = context === 'forgot-password'
      ? otpForgotPasswordTemplate(name, otp)
      : otpRegistrationTemplate(name, otp);

   queueEmail(to, template);
};

/**
 * Send welcome email after successful verification
 * @param {string} to - Recipient email
 * @param {string} name - User's name
 */
export const sendWelcomeEmail = (to, name) => {
   const template = registrationSuccessTemplate(name);
   queueEmail(to, template);
};

/**
 * Send admin OTP email for 2FA login
 * @param {string} to - Admin email
 * @param {string} otp - 6-digit OTP
 */
export const sendAdminOTPEmail = (to, otp) => {
   const template = adminOTPTemplate(otp);
   queueEmail(to, template);
};

/**
 * Send admin forgot password OTP email
 * @param {string} to - Admin email
 * @param {string} otp - 6-digit OTP
 */
export const sendAdminForgotPasswordOTPEmail = (to, otp) => {
   const template = adminForgotPasswordOTPTemplate(otp);
   queueEmail(to, template);
};
