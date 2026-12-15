import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = "Robin & Wren Studio <hello@robinandwrenstudio.com>";
const KATHY_EMAIL = "kathy@robinandwrenstudio.com";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, subject, message } = body as {
    name: string;
    email: string;
    subject: string;
    message: string;
  };

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Email is not configured yet. Please email kathy@robinandwrenstudio.com directly." },
      { status: 503 }
    );
  }

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f5f0e8;font-family:Georgia,serif;">
<div style="max-width:600px;margin:40px auto;background:#faf7f2;padding:40px 36px;">
  <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#9a8a7a;margin:0 0 8px;">Robin &amp; Wren Studio</p>
  <h1 style="font-weight:normal;font-size:28px;color:#2c3545;margin:0 0 32px;">New message from ${name}</h1>
  <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
    <tr><td style="padding:6px 0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9a8a7a;vertical-align:top;padding-right:20px;white-space:nowrap;">From</td><td style="padding:6px 0;font-size:14px;color:#2c3545;">${name}</td></tr>
    <tr><td style="padding:6px 0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9a8a7a;vertical-align:top;padding-right:20px;white-space:nowrap;">Email</td><td style="padding:6px 0;font-size:14px;color:#2c3545;"><a href="mailto:${email}" style="color:#2c3545;">${email}</a></td></tr>
    <tr><td style="padding:6px 0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9a8a7a;vertical-align:top;padding-right:20px;white-space:nowrap;">Subject</td><td style="padding:6px 0;font-size:14px;color:#2c3545;">${subject || "—"}</td></tr>
  </table>
  <div style="border-top:1px solid #e8e0d5;padding-top:20px;">
    <p style="font-size:14px;color:#2c3545;line-height:1.8;margin:0;white-space:pre-wrap;">${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
  </div>
  <div style="margin-top:32px;padding-top:20px;border-top:1px solid #e8e0d5;">
    <p style="font-size:11px;color:#b8a898;letter-spacing:0.1em;margin:0;">Robin &amp; Wren Studio · Painted in Vermont</p>
  </div>
</div>
</body>
</html>`;

  try {
    const { error: sendError } = await resend.emails.send({
      from: FROM,
      to: KATHY_EMAIL,
      replyTo: email,
      subject: subject ? `Contact: ${subject}` : `New message from ${name}`,
      html,
    });

    if (sendError) {
      console.error("Resend error:", sendError);
      return NextResponse.json(
        { error: "Failed to send message. Please email kathy@robinandwrenstudio.com directly." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please email kathy@robinandwrenstudio.com directly." },
      { status: 500 }
    );
  }
}
