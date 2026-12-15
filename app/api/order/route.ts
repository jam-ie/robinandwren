import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import catalog from "@/lib/catalog";
import { calcOrder, type PricedItem } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = "Robin & Wren Studio <orders@robinandwrenstudio.com>";
const KATHY_EMAIL = "kathy@robinandwrenstudio.com";

type SubmittedItem = { productId: string; design: string | null; quantity: number };

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:6px 0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9a8a7a;vertical-align:top;padding-right:20px;white-space:nowrap;">${label}</td>
    <td style="padding:6px 0;font-size:14px;color:#2c3545;">${value || "—"}</td>
  </tr>`;
}

function buildEmailHtml({
  heading,
  name,
  email,
  phone,
  shippingAddress,
  items,
  summary,
  notes,
  closing,
}: {
  heading: string;
  name: string;
  email: string;
  phone: string;
  shippingAddress: string;
  items: PricedItem[];
  summary: ReturnType<typeof calcOrder>;
  notes: string;
  closing: string;
}) {
  const itemRows = items
    .map(
      ({ product, design, quantity }) =>
        `<tr>
          <td style="padding:8px 0;font-size:14px;color:#2c3545;border-bottom:1px solid #e8e0d5;">
            ${product.title}${design ? ` <span style="color:#9a8a7a;">— ${design}</span>` : ""}
          </td>
          <td style="padding:8px 0;font-size:14px;color:#2c3545;text-align:right;border-bottom:1px solid #e8e0d5;">${quantity}</td>
        </tr>`
    )
    .join("");

  const summaryRows = summary.lines
    .map(
      (line) =>
        `<tr>
          <td style="padding:4px 0;font-size:13px;color:#2c3545;">${line.title} <span style="color:#9a8a7a;font-size:11px;">(${line.note})</span></td>
          <td style="padding:4px 0;font-size:13px;color:#2c3545;text-align:right;">${formatPrice(line.subtotal)}</td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f0e8;font-family:Georgia,serif;">
<div style="max-width:600px;margin:40px auto;background:#faf7f2;padding:40px 36px;">

  <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#9a8a7a;margin:0 0 8px;">Robin &amp; Wren Studio</p>
  <h1 style="font-weight:normal;font-size:28px;color:#2c3545;margin:0 0 32px;">${heading}</h1>

  <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
    ${row("From", name)}
    ${row("Email", `<a href="mailto:${email}" style="color:#2c3545;">${email}</a>`)}
    ${row("Phone", phone)}
    ${row("Ship to", shippingAddress)}
  </table>

  <h2 style="font-weight:normal;font-size:18px;color:#2c3545;border-top:1px solid #e8e0d5;padding-top:20px;margin:0 0 12px;">Items</h2>
  <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
    <thead>
      <tr>
        <th style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9a8a7a;text-align:left;padding-bottom:8px;border-bottom:1px solid #e8e0d5;">Design</th>
        <th style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9a8a7a;text-align:right;padding-bottom:8px;border-bottom:1px solid #e8e0d5;">Qty</th>
      </tr>
    </thead>
    <tbody>${itemRows}</tbody>
  </table>

  <h2 style="font-weight:normal;font-size:18px;color:#2c3545;border-top:1px solid #e8e0d5;padding-top:20px;margin:0 0 12px;">Estimate</h2>
  <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
    <tbody>
      ${summaryRows}
      <tr>
        <td style="padding:8px 0 4px;font-size:12px;color:#9a8a7a;border-top:1px solid #e8e0d5;">Shipping (${summary.shippingNote})</td>
        <td style="padding:8px 0 4px;font-size:12px;color:#9a8a7a;text-align:right;border-top:1px solid #e8e0d5;">${formatPrice(summary.shipping)}</td>
      </tr>
      <tr>
        <td style="padding:4px 0;font-size:16px;color:#2c3545;font-weight:normal;">Estimated total</td>
        <td style="padding:4px 0;font-size:16px;color:#2c3545;text-align:right;">${formatPrice(summary.total)}</td>
      </tr>
    </tbody>
  </table>

  ${
    notes
      ? `<div style="background:#f0ebe3;padding:16px;margin-bottom:24px;">
           <p style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9a8a7a;margin:0 0 6px;">Notes</p>
           <p style="font-size:14px;color:#2c3545;margin:0;">${notes.replace(/\n/g, "<br>")}</p>
         </div>`
      : ""
  }

  <p style="font-size:13px;color:#9a8a7a;line-height:1.7;margin:0;">${closing}</p>

  <div style="margin-top:32px;padding-top:20px;border-top:1px solid #e8e0d5;">
    <p style="font-size:11px;color:#b8a898;letter-spacing:0.1em;margin:0;">Robin &amp; Wren Studio · Painted in Vermont</p>
  </div>
</div>
</body>
</html>`;
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, phone, address, city, state, zip, items, notes } = body as {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    items: SubmittedItem[];
    notes: string;
  };

  if (!name || !email || !address || !city || !state || !zip || !items?.length) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  // Resolve products
  let pricedItems: PricedItem[];
  try {
    pricedItems = items.map((item) => {
      const product = catalog.find((p) => p.id === item.productId);
      if (!product) throw new Error(`Unknown product: ${item.productId}`);
      return { product, design: item.design, quantity: item.quantity };
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }

  const summary = calcOrder(pricedItems);
  const shippingAddress = `${address}, ${city}, ${state} ${zip}`;

  const kathyHtml = buildEmailHtml({
    heading: `New order from ${name}`,
    name,
    email,
    phone,
    shippingAddress,
    items: pricedItems,
    summary,
    notes,
    closing: "Reply directly to this email to contact the buyer.",
  });

  const buyerHtml = buildEmailHtml({
    heading: "Thank you for your order!",
    name,
    email,
    phone,
    shippingAddress,
    items: pricedItems,
    summary,
    notes,
    closing:
      "Kathy will email you a Square invoice within 1 business day — nothing has been charged yet. Reply to this email with any questions.",
  });

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Email is not configured yet. Please email kathy@robinandwrenstudio.com directly." },
      { status: 503 }
    );
  }

  try {
    const [kathyResult, buyerResult] = await Promise.all([
      resend.emails.send({
        from: FROM,
        to: KATHY_EMAIL,
        replyTo: email,
        subject: `New order from ${name} — est. ${formatPrice(summary.total)}`,
        html: kathyHtml,
      }),
      resend.emails.send({
        from: FROM,
        to: email,
        subject: "Your Robin & Wren Studio order",
        html: buyerHtml,
      }),
    ]);

    if (kathyResult.error || buyerResult.error) {
      console.error("Resend error:", kathyResult.error || buyerResult.error);
      return NextResponse.json(
        { error: "Failed to send confirmation email. Please email kathy@robinandwrenstudio.com directly." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send confirmation email. Please email kathy@robinandwrenstudio.com directly." },
      { status: 500 }
    );
  }
}
