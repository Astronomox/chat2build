import { Resend } from 'resend'
import nodemailer from 'nodemailer'
import {
  ASSISTANT_PHONE,
  ASSISTANT_DIGITS,
} from './constants'

const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim() || ''
const resendClient = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null
const DEFAULT_FROM = process.env.RESEND_FROM || 'Chat2Build <admissions@chat2build.pro>'

function getSmtpTransporter() {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT) || 587
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    })
  }
  return null
}

function buildAssistantWaLink(name: string, email: string, checkoutId?: string): string {
  const text = `Hi Chat2Build Admin! My name is ${name} (${email}). I just paid for the Chat2Build 4-Week Mobile App Bootcamp.${checkoutId ? ` Ref: ${checkoutId}` : ''} Please add me to the student group.`
  return `https://wa.me/${ASSISTANT_DIGITS}?text=${encodeURIComponent(text)}`
}

export async function sendWelcomeEmail({
  to,
  name,
  checkoutId,
}: {
  to: string
  name: string
  checkoutId?: string
  customCommunityUrl?: string
}) {
  const subject = 'Welcome to Chat2Build 4-Week Mobile App Bootcamp! [Message Our Admin]'
  const cleanName = name || 'Builder'
  const assistantWaLink = buildAssistantWaLink(cleanName, to, checkoutId)

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f7fa; margin: 0; padding: 24px; color: #111; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e5e5ec; padding: 32px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
          .badge { display: inline-block; background-color: #fdf596; color: #080981; font-weight: 800; font-size: 11px; padding: 6px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.1em; }
          h1 { color: #090BC2; font-size: 26px; font-weight: 900; margin-top: 16px; margin-bottom: 8px; line-height: 1.2; }
          p { font-size: 14px; line-height: 1.6; color: #444; margin: 12px 0; }
          .action-card { background: #090BC2; color: #ffffff; border-radius: 14px; padding: 24px; margin: 24px 0; text-align: center; }
          .action-card h2 { color: #ffffff; font-size: 20px; margin: 0 0 10px 0; font-weight: 800; }
          .action-card p { color: #e0e2ff; font-size: 13px; margin: 0 0 18px 0; line-height: 1.5; }
          .btn { display: inline-block; background: #25D366; color: #ffffff; font-weight: 900; font-size: 15px; padding: 14px 28px; border-radius: 10px; text-decoration: none; box-shadow: 0 4px 12px rgba(37,211,102,0.3); }
          .btn:hover { background: #20bd5a; }
          .steps-card { background: #f8f9ff; border: 1px solid #e0e4fc; border-radius: 12px; padding: 18px 20px; margin: 24px 0; }
          .steps-card h3 { margin: 0 0 12px 0; font-size: 14px; color: #090BC2; font-weight: 800; }
          .steps-card ul { margin: 0; padding-left: 20px; color: #333; font-size: 13px; line-height: 1.7; }
          .assistant-box { background: #fffbe6; border-left: 4px solid #f59e0b; padding: 14px 16px; border-radius: 8px; margin: 20px 0; font-size: 12px; color: #78350f; line-height: 1.6; }
          .footer { font-size: 11px; color: #888; text-align: center; margin-top: 28px; border-top: 1px solid #eee; padding-top: 16px; }
        </style>
      </head>
      <body>
        <div class="container">
          <span class="badge">Chat2Build • Payment Confirmed</span>
          <h1>Welcome to Chat2Build, ${cleanName}!</h1>
          <p>
            Congratulations! Your registration for the upcoming <strong>Chat2Build 4-Week AI Mobile App Bootcamp</strong> is confirmed. Over the next 4 weeks, you will learn how to design, build with Flutter, test, and publish real mobile apps using cutting-edge AI agent workflows.
          </p>

          <div class="action-card">
            <h2>Message Our Admin to Join the Student Group</h2>
            <p>
              To get verified and added to the private student cohort group (where live class links, lecture recordings, and mentor Q&amp;A happen), please message our Virtual Assistant / Admin directly on WhatsApp.
            </p>
            <a href="${assistantWaLink}" target="_blank" rel="noopener noreferrer" class="btn">
              Message Our Admin on WhatsApp →
            </a>
          </div>

          <div class="steps-card">
            <h3>Quick Next Steps:</h3>
            <ul>
              <li><strong>Message Our Admin on WhatsApp:</strong> Click the button above (or message <strong>${ASSISTANT_PHONE}</strong>) with your name and payment receipt so we can add you to the student group.</li>
              <li><strong>Get Your Setup Kit:</strong> Once added, you will receive the software setup guide for Flutter, Firebase, Stitch, and AI agents.</li>
              <li><strong>Commencement Date:</strong> Classes officially kick off on <strong>December 07, 2026</strong>.</li>
            </ul>
          </div>

          <div class="assistant-box">
            <strong>Need any help?</strong><br>
            Message our Virtual Assistant directly on WhatsApp at
            <a href="${assistantWaLink}" style="color: #080981; font-weight: bold;">${ASSISTANT_PHONE}</a> or email <a href="mailto:customersupport@chat2build.pro" style="color: #080981;">customersupport@chat2build.pro</a>.
          </div>

          <div class="footer">
            © 2026 Chat2Build Bootcamp. All rights reserved.<br>
            Empowering builders to ship real mobile applications with AI.
          </div>
        </div>
      </body>
    </html>
  `

  const text = `
Welcome to Chat2Build, ${cleanName}!

Congratulations! Your registration for the upcoming Chat2Build 4-Week AI Mobile App Bootcamp is officially confirmed.

NEXT STEP: MESSAGE OUR ADMIN ON WHATSAPP TO GET ADDED TO THE STUDENT GROUP
Please message our Virtual Assistant / Admin on WhatsApp (${ASSISTANT_PHONE}) with your payment receipt so we can add you to the private cohort group:
${assistantWaLink}

Classes officially kick off on December 07, 2026.

See you in class!
The Chat2Build Team
`

  // 1. Primary email service: Resend
  if (resendClient) {
    try {
      const resendRes = await resendClient.emails.send({
        from: DEFAULT_FROM,
        to: [to],
        subject,
        html,
        text,
      })
      if (resendRes.error) {
        console.error('[Resend Error] Failed to send welcome email:', resendRes.error)
      } else {
        console.log(`[Resend] Welcome email successfully sent to ${to}, id: ${resendRes.data?.id}`)
        return { success: true, id: resendRes.data?.id }
      }
    } catch (resendErr) {
      console.error('[Resend Exception] Welcome email failed:', resendErr)
    }
  }

  // 2. Fallback to SMTP if configured
  const transporter = getSmtpTransporter()
  if (transporter) {
    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || DEFAULT_FROM,
        to,
        subject,
        text,
        html,
      })
      console.log(`[SMTP] Welcome email sent to ${to}`)
      return { success: true }
    } catch (err) {
      console.error('[SMTP Error] Failed to send welcome email:', err)
      return { success: false, error: err }
    }
  }

  console.log(`[Email Mock] Welcome email logged for ${to}:`, { subject, assistantWaLink })
  return { success: true, mocked: true }
}

export async function sendSlackInviteEmail({
  to,
  name,
}: {
  to: string
  name: string
  customInviteUrl?: string
}) {
  const subject = 'Action Required: Message Chat2Build Admin to Join Your Cohort'
  const cleanName = name || 'Builder'
  const assistantWaLink = buildAssistantWaLink(cleanName, to)

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f7fa; margin: 0; padding: 24px; color: #111; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e5e5ec; padding: 32px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
          .badge { display: inline-block; background-color: #090BC2; color: #ffffff; font-weight: 800; font-size: 11px; padding: 6px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.1em; }
          h1 { color: #090BC2; font-size: 26px; font-weight: 900; margin-top: 16px; margin-bottom: 8px; }
          p { font-size: 14px; line-height: 1.6; color: #444; margin: 12px 0; }
          .action-card { background: #f4f4fa; border: 2px dashed #25D366; border-radius: 14px; padding: 24px; margin: 24px 0; text-align: center; }
          .btn { display: inline-block; background: #25D366; color: #ffffff; font-weight: 900; font-size: 14px; padding: 14px 28px; border-radius: 10px; text-decoration: none; }
          .footer { font-size: 11px; color: #888; text-align: center; margin-top: 28px; border-top: 1px solid #eee; padding-top: 16px; }
        </style>
      </head>
      <body>
        <div class="container">
          <span class="badge">Chat2Build • Cohort Onboarding</span>
          <h1>Get Added to Your Cohort on WhatsApp</h1>
          <p>
            Hello ${cleanName},<br><br>
            Your enrollment in Chat2Build Bootcamp is active. Please message our Virtual Assistant / Admin on WhatsApp so we can verify your seat and add you to the private student cohort group.
          </p>

          <div class="action-card">
            <h2 style="margin: 0 0 10px 0; color: #090BC2;">Message Our Admin on WhatsApp</h2>
            <p style="margin: 0 0 16px 0; color: #555;">Tap below to message our Virtual Assistant (${ASSISTANT_PHONE}) and get added immediately:</p>
            <a href="${assistantWaLink}" target="_blank" rel="noopener noreferrer" class="btn">Message Admin on WhatsApp →</a>
          </div>

          <div class="footer">
            Need help? Reach out to <a href="mailto:customersupport@chat2build.pro">customersupport@chat2build.pro</a>.<br>
            © 2026 Chat2Build Bootcamp. All rights reserved.
          </div>
        </div>
      </body>
    </html>
  `

  const text = `
Hello ${cleanName},

Your enrollment in Chat2Build Bootcamp is active!
Please message our Virtual Assistant / Admin on WhatsApp (${ASSISTANT_PHONE}) so we can add you to the private student cohort group:

${assistantWaLink}

Chat2Build Team
`

  // 1. Primary email service: Resend
  if (resendClient) {
    try {
      const resendRes = await resendClient.emails.send({
        from: DEFAULT_FROM,
        to: [to],
        subject,
        html,
        text,
      })
      if (resendRes.error) {
        console.error('[Resend Error] Failed to send onboarding email:', resendRes.error)
      } else {
        console.log(`[Resend] Onboarding email sent to ${to}, id: ${resendRes.data?.id}`)
        return { success: true, id: resendRes.data?.id }
      }
    } catch (resendErr) {
      console.error('[Resend Exception] Onboarding email failed:', resendErr)
    }
  }

  // 2. Fallback to SMTP
  const transporter = getSmtpTransporter()
  if (transporter) {
    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || DEFAULT_FROM,
        to,
        subject,
        text,
        html,
      })
      console.log(`[SMTP] Onboarding email sent to ${to}`)
      return { success: true }
    } catch (err) {
      console.error('[SMTP Error] Failed to send onboarding email:', err)
      return { success: false, error: err }
    }
  }

  console.log(`[Email Mock] Onboarding email logged for ${to}:`, { subject, assistantWaLink })
  return { success: true, mocked: true }
}
