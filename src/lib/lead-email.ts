import "server-only";
import nodemailer from "nodemailer";

export type LeadNotification = {
  formName: string;
  name: string;
  email: string;
  phone: string;
  websiteUrl?: string;
  regions?: string[];
  message?: string;
  pageTitle?: string;
  pageUrl?: string;
};

const addresses = (value: string) =>
  value
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

const uniqueAddresses = (values: string[]) =>
  [...new Map(values.map((address) => [address.toLowerCase(), address])).values()];

export function smtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      (process.env.SMTP_PASS || "").replace(/\s/g, "") &&
      (process.env.MAIL_TO || process.env.SMTP_USER),
  );
}

export async function sendLeadNotification(lead: LeadNotification) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT) || 587;
  const secureMode = process.env.SMTP_SECURE || "tls";
  const user = process.env.SMTP_USER;
  const password = (process.env.SMTP_PASS || "").replace(/\s/g, "");
  const to = uniqueAddresses(addresses(process.env.MAIL_TO || user || ""));
  const toSet = new Set(to.map((address) => address.toLowerCase()));
  const bcc = uniqueAddresses(addresses(process.env.MAIL_BCC || "")).filter(
    (address) => !toSet.has(address.toLowerCase()),
  );

  if (!host || !user || !password || !to.length) {
    throw new Error("SMTP settings are incomplete.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: secureMode === "ssl",
    requireTLS: secureMode === "tls",
    auth: { user, pass: password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const subject = `New ${lead.formName.replace(/[\r\n]/g, " ").slice(0, 100)} enquiry - DemandFluence website`;
  const text = [
    `Form: ${lead.formName}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email || "Not provided"}`,
    `Phone: ${lead.phone || "Not provided"}`,
    lead.websiteUrl ? `Website URL: ${lead.websiteUrl}` : null,
    lead.regions?.length ? `Target Regions: ${lead.regions.join(", ")}` : null,
    "",
    lead.message || "No message provided.",
    "",
    lead.pageTitle ? `Page: ${lead.pageTitle}` : null,
    lead.pageUrl ? `Page URL: ${lead.pageUrl}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  await transporter.sendMail({
    from: {
      name: (process.env.MAIL_FROM_NAME || "DemandFluence Website")
        .replace(/[\r\n]/g, " ")
        .slice(0, 100),
      address: process.env.MAIL_FROM || user,
    },
    to,
    bcc: bcc.length ? bcc : undefined,
    replyTo: lead.email || undefined,
    subject,
    text,
  });
}
