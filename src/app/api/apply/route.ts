import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { createSecretClient } from "@/lib/supabase/server";
import { smtpConfigured } from "@/lib/lead-email";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

function clip(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function hasSupabaseSecretEnv() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}

export async function POST(request: NextRequest) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form submission." }, { status: 400 });
  }

  const firstname = clip(formData.get("firstname"), 100);
  const lastname = clip(formData.get("lastname"), 100);
  const email = clip(formData.get("email"), 190);
  const phonenumber = clip(formData.get("phonenumber"), 40);
  const currentaddress = clip(formData.get("currentaddress"), 250);
  const paramentaddress = clip(formData.get("paramentaddress"), 250);
  const education = clip(formData.get("education"), 80);
  const stream = clip(formData.get("stream"), 200);
  const workexperience = clip(formData.get("workexperience"), 80);
  const join = clip(formData.get("join"), 80);
  const currentCTC = clip(formData.get("currentCTC"), 80);
  const expectedCTC = clip(formData.get("expectedCTC"), 80);
  const coverletter = clip(formData.get("coverletter"), 3000);
  const resume = formData.get("file-");

  if (
    !firstname ||
    !lastname ||
    !email ||
    !phonenumber ||
    !currentaddress ||
    !education ||
    !stream ||
    !workexperience ||
    !join ||
    !coverletter
  ) {
    return NextResponse.json(
      { ok: false, error: "Please fill in all required fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!(resume instanceof File) || resume.size === 0) {
    return NextResponse.json(
      { ok: false, error: "Please attach your resume (PDF preferred)." },
      { status: 400 },
    );
  }

  if (resume.size > MAX_RESUME_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Resume file must be 5 MB or smaller." },
      { status: 400 },
    );
  }

  const fullName = `${firstname} ${lastname}`.trim();
  const detailsText = [
    `Role: B2B Demand Generation Executive / Officer`,
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phonenumber}`,
    `Current Location: ${currentaddress}`,
    `Permanent Location: ${paramentaddress || "Same / Not provided"}`,
    `Education: ${education}`,
    `Stream / Institute: ${stream}`,
    `Work Experience: ${workexperience}`,
    `Availability to Join: ${join}`,
    `Current CTC (monthly in-hand): ${currentCTC || "Not provided"}`,
    `Expected CTC (monthly in-hand): ${expectedCTC || "Not provided"}`,
    "",
    "Cover Letter:",
    coverletter,
  ].join("\n");

  let emailStatus: "Sent" | "Failed" = "Failed";

  if (smtpConfigured()) {
    try {
      const host = process.env.SMTP_HOST!;
      const port = Number(process.env.SMTP_PORT) || 587;
      const secureMode = process.env.SMTP_SECURE || "tls";
      const user = process.env.SMTP_USER!;
      const password = (process.env.SMTP_PASS || "").replace(/\s/g, "");
      const to = (process.env.MAIL_TO || user)
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean);
      const bcc = (process.env.MAIL_BCC || "")
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean);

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

      const buffer = Buffer.from(await resume.arrayBuffer());

      await transporter.sendMail({
        from: {
          name: (process.env.MAIL_FROM_NAME || "DemandFluence Careers").slice(0, 100),
          address: process.env.MAIL_FROM || user,
        },
        to,
        bcc: bcc.length ? bcc : undefined,
        replyTo: email,
        subject: `New Job Application: ${fullName} (${workexperience}) - DemandFluence`,
        text: detailsText,
        attachments: [
          {
            filename: resume.name || "resume.pdf",
            content: buffer,
            contentType: resume.type || "application/pdf",
          },
        ],
      });
      emailStatus = "Sent";
    } catch (err) {
      console.error("[api/apply] SMTP send failed:", err);
      emailStatus = "Failed";
    }
  }

  if (hasSupabaseSecretEnv()) {
    try {
      const ip =
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip") ||
        "";
      await createSecretClient()
        .from("leads")
        .insert({
          form_type: "career_application",
          form_name: "Apply Now - B2B Demand Generation Executive",
          name: fullName,
          email,
          phone: phonenumber,
          address: currentaddress,
          interests: [education, workexperience, join],
          message: detailsText.slice(0, 2000),
          page_title: "Apply Now | DemandFluence",
          page_url: request.headers.get("referer") || "",
          device: (request.headers.get("user-agent") ?? "").slice(0, 255),
          ip: ip.slice(0, 64),
          email_status: emailStatus,
        });
    } catch (err) {
      console.error("[api/apply] Failed to save application to Supabase:", err);
    }
  }

  if (smtpConfigured() && emailStatus === "Failed") {
    return NextResponse.json(
      { ok: false, error: "Could not send your application email. Please try again." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
