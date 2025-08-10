import nodemailer from "nodemailer";
import { Resend } from "resend";

export async function sendOrderEmail({ html, text, to }: { html: string; text: string; to: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env as Record<string,string>;
  if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({ from: SMTP_FROM || SMTP_USER, to, subject: "New PASA Order", text, html });
    return { ok: true, via: "smtp" } as const;
  }
  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({ from: SMTP_FROM || "orders@pasa.coffee", to, subject: "New PASA Order", html, text });
    return { ok: true, via: "resend" } as const;
  }
  throw new Error("No email transport configured");
}
