import { NextResponse, type NextRequest } from "next/server";
import { createSecretClient } from "@/lib/supabase/server";
import { sendLeadNotification, smtpConfigured } from "@/lib/lead-email";

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function hasSupabaseSecretEnv() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  if (body._honey) return NextResponse.json({ ok: true });

  const name = clip(body.name, 150);
  const email = clip(body.email, 190);
  const phone = clip(body.phone, 40);
  const websiteUrl = clip(body.websiteUrl, 300);
  const message = clip(body.message, 2000);
  const formName = clip(body.form_name, 100) || "Website enquiry";
  const pageTitle = clip(body.page_title, 200);
  const pageUrl = clip(body.page_url, 500);
  const regions = Array.isArray(body.regions)
    ? body.regions.map((r) => clip(r, 80)).filter(Boolean)
    : [];

  if (!name || (!email && !phone)) {
    return NextResponse.json({ ok: false, error: "Please provide your name and contact details." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, code: "invalid_email", error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";
  const device = (request.headers.get("user-agent") ?? "").slice(0, 255);

  let emailStatus: "Sent" | "Failed" = "Failed";

  if (smtpConfigured()) {
    try {
      await sendLeadNotification({
        formName,
        name,
        email,
        phone,
        websiteUrl,
        regions,
        message: message || (websiteUrl ? `Website: ${websiteUrl}` : ""),
        pageTitle,
        pageUrl,
      });
      emailStatus = "Sent";
    } catch (err) {
      console.error("[api/enquiry] SMTP send failed:", err);
      emailStatus = "Failed";
    }
  } else {
    console.warn("[api/enquiry] SMTP is not configured; skipping email notification.");
  }

  if (hasSupabaseSecretEnv()) {
    try {
      const { error } = await createSecretClient()
        .from("leads")
        .insert({
          form_type: "enquiry",
          form_name: formName,
          name,
          email,
          phone,
          address: websiteUrl,
          interests: regions,
          message: message || (websiteUrl ? `Website: ${websiteUrl}` : ""),
          page_title: pageTitle,
          page_url: pageUrl,
          referrer: clip(body.referrer, 500),
          device,
          ip: ip.slice(0, 64),
          email_status: emailStatus,
        });
      if (error) console.error("[api/enquiry] Failed to save lead to Supabase:", error.message);
    } catch (err) {
      console.error("[api/enquiry] Failed to save lead to Supabase:", err);
    }
  }

  if (smtpConfigured() && emailStatus === "Failed") {
    return NextResponse.json(
      {
        ok: false,
        code: "email_failed",
        error: "Your enquiry was received, but we couldn't notify the team by email.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
