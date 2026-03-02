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
              <img src="${LOGO_URL}" alt="${BRAND_NAME}" width="160" style="display:block;max-width:160px;height:auto;" />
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
        Hi <strong>${name}</strong>, use the code below to verify your email address.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>.
      </p>
      <p style="margin:0;font-size:13px;color:#888;text-align:center;">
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
        Hi <strong>${name}</strong>, we received a request to reset your password. Use the code below to proceed.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        ⚠️ If you didn't request a password reset, please ignore this email or contact support.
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
  subject: `Welcome to ${BRAND_NAME}! 🎉`,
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

      <p style="margin:0;font-size:13px;color:#888;text-align:center;">
        Need help? Reply to this email or visit our website.
      </p>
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
        A login attempt was detected for the <strong>${BRAND_NAME}</strong> admin panel. Use the code below to complete authentication.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        ⚠️ If you didn't attempt to log in, your password may be compromised. Change it immediately.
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
        A password reset was requested for the <strong>${BRAND_NAME}</strong> admin panel. Use the code below to reset your password.
      </p>

      ${otpBlock(otp)}

      <p style="margin:0 0 4px;font-size:13px;color:#888;text-align:center;">
        This code expires in <strong>10 minutes</strong>.
      </p>
      <p style="margin:16px 0 0;font-size:13px;color:#c0392b;text-align:center;">
        ⚠️ If you didn't request a password reset, please ignore this email or secure your account immediately.
      </p>
   `),
});
