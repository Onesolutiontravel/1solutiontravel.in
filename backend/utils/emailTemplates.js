/**
 * Email Templates for 1 Solution Travel
 * 
 * Simple, clean email templates with inline CSS for maximum compatibility.
 * Logo: https://1solutiontravel.com/logo.png
 * 
 * Templates:
 * 1. OTP for Registration / Login verification
 * 2. OTP for Forgot Password
 * 3. Registration Success (welcome email after OTP verified)
 */

const LOGO_URL = 'https://1solutiontravel.com/logo.png';
const BRAND_NAME = '1 Solution Travel';
const BRAND_COLOR = '#1a73e8';
const BRAND_URL = 'https://1solutiontravel.com';

// ─── Base wrapper for all emails ────────────────────────────────────────────

const baseTemplate = (content) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${BRAND_NAME}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:24px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background-color:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">
          
          <!-- Logo Header -->
          <tr>
            <td align="center" style="padding:28px 24px 20px;border-bottom:1px solid #eee;">
              <a href="${BRAND_URL}" target="_blank" style="text-decoration:none;">
                <img src="${LOGO_URL}" alt="${BRAND_NAME}" width="160" style="display:block;max-width:160px;height:auto;" />
              </a>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding:32px 28px 24px;">
              ${content}
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding:20px 28px 24px;border-top:1px solid #eee;text-align:center;">
              <!-- Social Media Links -->
              <p style="margin:0 0 14px;font-size:13px;">
                <a href="https://www.facebook.com/profile.php?id=61586796278633" target="_blank" style="color:${BRAND_COLOR};text-decoration:none;margin:0 6px;">Facebook</a>
                &middot;
                <a href="https://www.instagram.com/1solutiontravel" target="_blank" style="color:${BRAND_COLOR};text-decoration:none;margin:0 6px;">Instagram</a>
                &middot;
                <a href="https://x.com/1Travel8128" target="_blank" style="color:${BRAND_COLOR};text-decoration:none;margin:0 6px;">Twitter</a>
                &middot;
                <a href="https://www.linkedin.com/in/one-travel-solution-1b593a3b1" target="_blank" style="color:${BRAND_COLOR};text-decoration:none;margin:0 6px;">LinkedIn</a>
                &middot;
                <a href="https://wa.me/916296869329" target="_blank" style="color:${BRAND_COLOR};text-decoration:none;margin:0 6px;">WhatsApp</a>
              </p>
              <!-- Support Link -->
              <p style="margin:0 0 14px;font-size:12px;color:#888;">
                Need help? <a href="https://1solutiontravel.com/contact-us" style="color:${BRAND_COLOR};text-decoration:none;">Contact Support</a>
              </p>
              <!-- Copyright -->
              <p style="margin:0 0 6px;font-size:12px;color:#999;">
                &copy; ${new Date().getFullYear()} ${BRAND_NAME}. All rights reserved.
              </p>
              <p style="margin:0;font-size:12px;color:#999;">
                <a href="${BRAND_URL}" style="color:${BRAND_COLOR};text-decoration:none;">${BRAND_URL}</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

// ─── OTP Code Block (reusable) ──────────────────────────────────────────────

const otpBlock = (otp) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:20px 0;">
        <div style="display:inline-block;background-color:#f0f5ff;border:2px dashed ${BRAND_COLOR};border-radius:8px;padding:16px 40px;letter-spacing:8px;font-size:32px;font-weight:bold;color:#222;">
          ${otp}
        </div>
      </td>
    </tr>
  </table>
`;

// ─── 1. OTP Registration / Login Verification ──────────────────────────────

/**
 * OTP email for account verification (register or login)
 * @param {string} name - User's name
 * @param {string} otp - 6-digit OTP code
 * @returns {{ subject: string, html: string }}
 */
export const otpRegistrationTemplate = (name, otp) => ({
  subject: `${otp} — Verify your ${BRAND_NAME} account`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Verify Your Account</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        Hi <strong>${name}</strong>, thank you for registering with <strong>${BRAND_NAME}</strong>. To complete your account setup and start exploring our travel packages, please verify your email address using the code below.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.
      </p>
      <p style="margin:8px 0 0;font-size:13px;color:#888;text-align:center;">
        If you didn't create an account, you can safely ignore this email.
      </p>
   `),
});

// ─── 2. OTP Forgot Password ────────────────────────────────────────────────

/**
 * OTP email for password reset
 * @param {string} name - User's name
 * @param {string} otp - 6-digit OTP code
 * @returns {{ subject: string, html: string }}
 */
export const otpForgotPasswordTemplate = (name, otp) => ({
  subject: `${otp} — Reset your ${BRAND_NAME} password`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Password Reset</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        Hi <strong>${name}</strong>, we received a request to reset your ${BRAND_NAME} account password. Use the code below to set a new password.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        If you didn't request a password reset, please ignore this email or contact support.
      </p>
   `),
});

// ─── 3. Registration Success / Welcome ─────────────────────────────────────

/**
 * Welcome email after successful OTP verification
 * @param {string} name - User's name
 * @returns {{ subject: string, html: string }}
 */
export const registrationSuccessTemplate = (name) => ({
  subject: `Welcome to ${BRAND_NAME}!`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Welcome aboard, ${name}!</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        Your account has been verified successfully. You're all set to explore amazing travel packages and book your next adventure.
      </p>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding:8px 0 20px;">
            <a href="${BRAND_URL}" style="display:inline-block;background-color:${BRAND_COLOR};color:#fff;text-decoration:none;padding:12px 32px;border-radius:6px;font-size:15px;font-weight:bold;">
              Start Exploring
            </a>
          </td>
        </tr>
      </table>

   `),
});

// ─── 4. Admin Panel OTP Verification ───────────────────────────────────────

/**
 * OTP email for admin panel login (2FA)
 * @param {string} otp - 6-digit OTP code
 * @returns {{ subject: string, html: string }}
 */
export const adminOTPTemplate = (otp) => ({
  subject: `${otp} — Admin Panel Verification | ${BRAND_NAME}`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Admin Panel Verification</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        A login attempt was detected for the <strong>${BRAND_NAME}</strong> admin panel. To complete the two-factor authentication, please enter the verification code below.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.
      </p>
      <p style="margin:8px 0 0;font-size:13px;color:#888;text-align:center;">
        This request was made from your current browser session.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        If you didn't attempt to log in, your password may be compromised. Change it immediately.
      </p>
   `),
});

// ─── 5. Admin Panel Forgot Password OTP ────────────────────────────────────

/**
 * OTP email for admin panel password reset
 * @param {string} otp - 6-digit OTP code
 * @returns {{ subject: string, html: string }}
 */
export const adminForgotPasswordOTPTemplate = (otp) => ({
  subject: `${otp} — Admin Panel Password Reset | ${BRAND_NAME}`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Admin Password Reset</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        A password reset was requested for the <strong>${BRAND_NAME}</strong> admin panel. Use the code below to set a new password for your admin account.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.
      </p>
      <p style="margin:8px 0 0;font-size:13px;color:#888;text-align:center;">
        After resetting, all active admin sessions will be logged out.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        If you didn't request a password reset, please ignore this email or secure your account immediately.
      </p>
   `),
});

// ─── 6. Password Reset Success (User) ──────────────────────────────────────

/**
 * Confirmation email after successful password reset (user)
 * @param {string} name - User's name
 * @returns {{ subject: string, html: string }}
 */
export const passwordResetSuccessTemplate = (name) => ({
  subject: `Password Changed Successfully | ${BRAND_NAME}`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Password Changed Successfully</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        Hi <strong>${name}</strong>, your ${BRAND_NAME} account password has been changed successfully.
      </p>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding:12px 0 20px;">
            <div style="display:inline-block;background-color:#e8f5e9;border:1px solid #c8e6c9;border-radius:8px;padding:16px 32px;font-size:15px;color:#2e7d32;font-weight:bold;">
              Your password has been updated
            </div>
          </td>
        </tr>
      </table>

      <p style="margin:0 0 4px;font-size:13px;color:#555;text-align:center;line-height:1.5;">
        You can now log in with your new password. All previous sessions have been logged out for your security.
      </p>
      <p style="margin:8px 0 0;font-size:13px;color:#555;text-align:center;line-height:1.5;">
        For your safety, we recommend using a strong and unique password that you don't use on other websites.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        If you didn't make this change, please contact our support team immediately to secure your account.
      </p>
   `),
});

// ─── 7. Admin Password Changed Confirmation ────────────────────────────────

/**
 * Confirmation email after admin password change or reset
 * @returns {{ subject: string, html: string }}
 */
export const adminPasswordChangedTemplate = () => ({
  subject: `Password Changed Successfully | Admin Panel | ${BRAND_NAME}`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Admin Password Changed</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        The password for the <strong>${BRAND_NAME}</strong> admin panel has been changed successfully.
      </p>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding:12px 0 20px;">
            <div style="display:inline-block;background-color:#e8f5e9;border:1px solid #c8e6c9;border-radius:8px;padding:16px 32px;font-size:15px;color:#2e7d32;font-weight:bold;">
              Admin password has been updated
            </div>
          </td>
        </tr>
      </table>

      <p style="margin:0 0 4px;font-size:13px;color:#555;text-align:center;line-height:1.5;">
        You can now log in to the admin panel with your new password. All previous admin sessions have been invalidated.
      </p>
      <p style="margin:8px 0 0;font-size:13px;color:#555;text-align:center;line-height:1.5;">
        Keep your admin credentials secure and never share them with unauthorized personnel.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        If you didn't make this change, your admin account may be compromised. Secure it immediately by resetting your password.
      </p>
   `),
});

// ─── 8. Admin Change Password OTP ──────────────────────────────────────────

/**
 * OTP email for admin change password verification
 * @param {string} otp - 6-digit OTP code
 * @returns {{ subject: string, html: string }}
 */
export const adminChangePasswordOTPTemplate = (otp) => ({
  subject: `${otp} — Confirm Password Change | ${BRAND_NAME}`,
  html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Confirm Password Change</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        A password change was initiated for the <strong>${BRAND_NAME}</strong> admin panel. To confirm this change, please enter the verification code below.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.
      </p>
      <p style="margin:8px 0 0;font-size:13px;color:#888;text-align:center;">
        Once confirmed, your current session will end and you will need to log in again.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        If you didn't initiate this change, secure your account immediately by resetting your password.
      </p>
   `),
});

// ─── 9. Booking Confirmation (Flight / Car / Bus / Train / Hotel) ──────────

/**
 * Confirmation email for any booking type
 * @param {string} name - Customer name
 * @param {string} bookingType - 'Flight'|'Car'|'Bus'|'Train'|'Hotel'
 * @param {{ label: string, value: string }[]} details - Key-value pairs for the details table
 * @returns {{ subject: string, html: string }}
 */
export const bookingConfirmationTemplate = (name, bookingType, details) => {
  const detailRows = details
    .filter(d => d.value)
    .map(d => `
      <tr>
        <td style="padding:8px 12px;font-size:14px;color:#888;border-bottom:1px solid #f0f0f0;white-space:nowrap;">${d.label}</td>
        <td style="padding:8px 12px;font-size:14px;color:#333;border-bottom:1px solid #f0f0f0;font-weight:500;">${d.value}</td>
      </tr>
    `).join('');

  return {
    subject: `${bookingType} Booking Confirmed — ${BRAND_NAME}`,
    html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">${bookingType} Booking Received</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        Hi <strong>${name}</strong>, thank you for your ${bookingType.toLowerCase()} booking with <strong>${BRAND_NAME}</strong>. We have received your request and our team will review it shortly.
      </p>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border:1px solid #eee;border-radius:8px;overflow:hidden;">
        <tr>
          <td colspan="2" style="padding:12px;background-color:#f8f9fa;font-size:14px;font-weight:bold;color:${BRAND_COLOR};border-bottom:1px solid #eee;">
            Booking Details
          </td>
        </tr>
        ${detailRows}
      </table>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding:8px 0 20px;">
            <div style="display:inline-block;background-color:#e8f5e9;border:1px solid #c8e6c9;border-radius:8px;padding:12px 24px;font-size:14px;color:#2e7d32;font-weight:bold;">
              Our team will contact you soon to confirm your booking.
            </div>
          </td>
        </tr>
      </table>

    `),
  };
};

// ─── 10. Package Request Confirmation ──────────────────────────────────────

/**
 * Confirmation email for package request
 * @param {string} name - Customer name
 * @param {{ label: string, value: string }[]} details - Key-value pairs
 * @returns {{ subject: string, html: string }}
 */
export const packageRequestConfirmationTemplate = (name, details) => {
  const detailRows = details
    .filter(d => d.value)
    .map(d => `
      <tr>
        <td style="padding:8px 12px;font-size:14px;color:#888;border-bottom:1px solid #f0f0f0;white-space:nowrap;">${d.label}</td>
        <td style="padding:8px 12px;font-size:14px;color:#333;border-bottom:1px solid #f0f0f0;font-weight:500;">${d.value}</td>
      </tr>
    `).join('');

  return {
    subject: `Package Request Received — ${BRAND_NAME}`,
    html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Package Request Received</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        Hi <strong>${name}</strong>, thank you for your interest in our travel package! We have received your request and our team will review it shortly.
      </p>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border:1px solid #eee;border-radius:8px;overflow:hidden;">
        <tr>
          <td colspan="2" style="padding:12px;background-color:#f8f9fa;font-size:14px;font-weight:bold;color:${BRAND_COLOR};border-bottom:1px solid #eee;">
            Request Details
          </td>
        </tr>
        ${detailRows}
      </table>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding:8px 0 20px;">
            <div style="display:inline-block;background-color:#e8f5e9;border:1px solid #c8e6c9;border-radius:8px;padding:12px 24px;font-size:14px;color:#2e7d32;font-weight:bold;">
              We'll get back to you with the best options for your trip!
            </div>
          </td>
        </tr>
      </table>

    `),
  };
};

// ─── 11. Trip Request Confirmation ─────────────────────────────────────────

/**
 * Confirmation email for trip planning request
 * @param {string} name - Customer name
 * @param {{ label: string, value: string }[]} details - Key-value pairs
 * @returns {{ subject: string, html: string }}
 */
export const tripRequestConfirmationTemplate = (name, details) => {
  const detailRows = details
    .filter(d => d.value)
    .map(d => `
      <tr>
        <td style="padding:8px 12px;font-size:14px;color:#888;border-bottom:1px solid #f0f0f0;white-space:nowrap;">${d.label}</td>
        <td style="padding:8px 12px;font-size:14px;color:#333;border-bottom:1px solid #f0f0f0;font-weight:500;">${d.value}</td>
      </tr>
    `).join('');

  return {
    subject: `Trip Planning Request Received — ${BRAND_NAME}`,
    html: baseTemplate(`
      <h2 style="margin:0 0 8px;font-size:20px;color:#222;">Trip Planning Request Received</h2>
      <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.5;">
        Hi <strong>${name}</strong>, thank you for reaching out to <strong>${BRAND_NAME}</strong> for your trip planning! We have received your request and our travel experts will craft the perfect itinerary for you.
      </p>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border:1px solid #eee;border-radius:8px;overflow:hidden;">
        <tr>
          <td colspan="2" style="padding:12px;background-color:#f8f9fa;font-size:14px;font-weight:bold;color:${BRAND_COLOR};border-bottom:1px solid #eee;">
            Trip Details
          </td>
        </tr>
        ${detailRows}
      </table>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding:8px 0 20px;">
            <div style="display:inline-block;background-color:#e8f5e9;border:1px solid #c8e6c9;border-radius:8px;padding:12px 24px;font-size:14px;color:#2e7d32;font-weight:bold;">
              Our travel experts will reach out to you soon!
            </div>
          </td>
        </tr>
      </table>
    `),
  };
};
