import "server-only";
import nodemailer from "nodemailer";

function getGmailLogin() {
  const user = process.env.GMAIL_USER?.trim();
  // Google shows the app password in groups of four, with spaces
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  return user && pass ? { user, pass } : null;
}

// Without the Gmail settings, forgot password is turned off
export function isEmailEnabled() {
  return getGmailLogin() !== null;
}

async function sendEmail({ to, subject, text, html }) {
  const auth = getGmailLogin();
  if (!auth) throw new Error("GMAIL_USER and GMAIL_APP_PASSWORD are not set.");

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth,
    // Gives up after a while, instead of nodemailer's default of minutes
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  await transport.sendMail({ from: { name: "Hishab", address: auth.user }, to, subject, text, html });
}

// The email has no user name in it: anyone can sign up with someone else's email
// and write a message to them as the name.
export async function sendPasswordEmail({ to, url }) {
  const intro = "Someone asked to set a new password for your Hishab account.";
  const details = "The link works once, for 1 hour. Setting a password logs you out on all your devices.";
  const ignore = "If this wasn't you, ignore this email. Your account stays as it is.";

  await sendEmail({
    to,
    subject: "Set a new Hishab password",
    text: [intro, `Open this link to choose it:\n${url}`, details, ignore].join("\n\n"),
    html: `
<div style="max-width:480px;margin:0 auto;padding:24px;font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#18181b">
  <p style="margin:0 0 24px;font-size:20px;font-weight:bold">Hishab</p>
  <p>${intro}</p>
  <p style="margin:24px 0"><a href="${url}" style="display:inline-block;padding:12px 20px;border-radius:24px;background:#0369e0;color:#ffffff;text-decoration:none;font-weight:bold">Set a new password</a></p>
  <p>${details}</p>
  <p>${ignore}</p>
  <p style="font-size:13px;color:#5b5b63">If the button doesn't work, open this link:<br><a href="${url}" style="color:#0369e0;word-break:break-all">${url}</a></p>
</div>`,
  });
}
