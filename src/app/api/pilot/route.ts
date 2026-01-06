import { NextResponse } from "next/server";

type PilotRequestBody = {
  name?: string;
  email?: string;
  role?: string;
  notes?: string;
};

export async function POST(req: Request) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.PILOT_TO_EMAIL ?? "benjaminkoredejesu@gmail.com";
  const fromEmail = process.env.RESEND_FROM ?? "OperantX <onboarding@resend.dev>";

  if (!resendApiKey) {
    return NextResponse.json(
      { ok: false, error: "Missing RESEND_API_KEY" },
      { status: 500 },
    );
  }

  let body: PilotRequestBody;
  try {
    body = (await req.json()) as PilotRequestBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const role = (body.role ?? "").trim();
  const notes = (body.notes ?? "").trim();

  if (!email) {
    return NextResponse.json(
      { ok: false, error: "Email is required" },
      { status: 400 },
    );
  }

  const subject = "OperantX Pilot - Early Access";
  const text = [
    "Pilot / Early Access Request",
    "",
    `Name: ${name || "-"}`,
    `Email: ${email}`,
    `Role: ${role || "-"}`,
    notes ? "" : undefined,
    notes ? `Notes: ${notes}` : undefined,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; line-height: 1.6;">
      <h2 style="margin: 0 0 12px;">Pilot / Early Access Request</h2>
      <table style="border-collapse: collapse;">
        <tr><td style="padding: 4px 12px 4px 0; font-weight: 600;">Name</td><td style="padding: 4px 0;">${escapeHtml(name || "-")}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0; font-weight: 600;">Email</td><td style="padding: 4px 0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0; font-weight: 600;">Role</td><td style="padding: 4px 0;">${escapeHtml(role || "-")}</td></tr>
      </table>
      ${
        notes
          ? `<p style="margin: 12px 0 0;"><span style="font-weight: 600;">Notes:</span><br/>${escapeHtml(notes).replace(/\n/g, "<br/>")}</p>`
          : ""
      }
    </div>
  `;

  const resendResp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject,
      text,
      html,
      reply_to: email,
    }),
  });

  if (!resendResp.ok) {
    const errorText = await resendResp.text().catch(() => "");
    return NextResponse.json(
      {
        ok: false,
        error: "Failed to send email",
        details: errorText || undefined,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
