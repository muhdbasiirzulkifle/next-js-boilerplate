import nodemailer from "nodemailer";

export async function sendResetEmail(to: string, resetUrl: string) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 0);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || "App <no-reply@example.com>";

  if (!host || !port) {
    // Fallback: log to console
    console.log(`[mail] To: ${to} | Reset: ${resetUrl}`);
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    auth: user && pass ? { user, pass } : undefined,
    secure: false,
  });

  await transporter.sendMail({
    to,
    from,
    subject: "Reset your password",
    text: `Click to reset: ${resetUrl}`,
    html: `<p>Click to reset: <a href="${resetUrl}">${resetUrl}</a></p>`
  });
}

