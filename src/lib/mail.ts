// Envoi des alertes e-mail via le Google Workspace de Pyramide Énergie (SMTP Gmail + mot de passe d'application).
// Variables Vercel : SMTP_USER (adresse Workspace qui envoie), SMTP_PASS (mot de passe d'application), LEAD_NOTIFY_EMAIL (destinataire).
import nodemailer from 'nodemailer';

const env = (k: string) => (import.meta.env?.[k] as string | undefined) ?? process.env[k];
const user = env('SMTP_USER');
const pass = env('SMTP_PASS');
export const notifyTo = env('LEAD_NOTIFY_EMAIL') || 'projet@pyramides-energies.com';
export const mailReady = Boolean(user && pass);

const transport = mailReady
  ? nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } })
  : null;

export async function sendMail(opts: { subject: string; html: string; text: string; replyTo?: string }) {
  if (!transport) throw new Error('Envoi e-mail non configuré (SMTP_USER / SMTP_PASS).');
  await transport.sendMail({ from: `"Site Pyramide Énergie" <${user}>`, to: notifyTo, ...opts });
}

export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
