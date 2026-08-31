import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      phone,
      email,
      district,
      city,
      address,
      spaceType,
      bedrooms,
      bathrooms,
      approxSize,
      selectedServices,
      preferredDate,
      preferredTime,
      notes,
    } = body;

    const toEmail = process.env.NEXT_PUBLIC_EMAIL;

    if (!toEmail) {
      return NextResponse.json(
        { error: "Recipient email not configured. Set NEXT_PUBLIC_EMAIL in your environment variables." },
        { status: 500 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "RESEND_API_KEY not configured." },
        { status: 500 }
      );
    }

    const submittedAt = new Date().toLocaleString("en-LK", {
      timeZone: "Asia/Colombo",
      dateStyle: "full",
      timeStyle: "short",
    });

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Quote Request — Tidy Up</title>
</head>
<body style="margin:0;padding:0;background:#F8F7F2;font-family:system-ui,-apple-system,sans-serif;color:#202522;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F7F2;padding:40px 16px;">
    <tr>
      <td>
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid rgba(32,37,34,0.10);">

          <!-- Header -->
          <tr>
            <td style="background:#173F35;padding:32px 36px;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.55);">SRI LANKA</p>
              <p style="margin:0;font-size:28px;font-weight:900;color:#ffffff;letter-spacing:-0.03em;text-transform:uppercase;">Tidy Up</p>
            </td>
          </tr>

          <!-- Title bar -->
          <tr>
            <td style="padding:24px 36px 20px;border-bottom:1px solid rgba(32,37,34,0.10);">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(32,37,34,0.45);">NEW QUOTE REQUEST</p>
              <h1 style="margin:0;font-size:22px;font-weight:800;color:#173F35;letter-spacing:-0.02em;">Quote from ${fullName}</h1>
              <p style="margin:6px 0 0;font-size:12px;color:rgba(32,37,34,0.45);">${submittedAt}</p>
            </td>
          </tr>

          <!-- Customer details -->
          <tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 14px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(32,37,34,0.45);">CUSTOMER</p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;width:140px;color:rgba(32,37,34,0.55);">Full Name</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${fullName}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">Phone / WhatsApp</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;"><a href="tel:${phone}" style="color:#173F35;">${phone}</a></td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">Email</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${email || "—"}</td></tr>
              </table>
            </td>
          </tr>

          <!-- Location -->
          <tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 14px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(32,37,34,0.45);">LOCATION</p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;width:140px;color:rgba(32,37,34,0.55);">District</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${district}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">City / Town</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${city}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">Address</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${address || "—"}</td></tr>
              </table>
            </td>
          </tr>

          <!-- Space details -->
          <tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 14px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(32,37,34,0.45);">SPACE</p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;width:140px;color:rgba(32,37,34,0.55);">Type</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${spaceType}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">Bedrooms</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${bedrooms}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">Bathrooms</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${bathrooms}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">Approx. Size</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${approxSize || "—"}</td></tr>
              </table>
            </td>
          </tr>

          <!-- Services -->
          <tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 14px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(32,37,34,0.45);">SERVICES REQUESTED</p>
              ${(selectedServices as string[])
                .map(
                  (s) =>
                    `<p style="margin:0 0 6px;font-size:13px;color:#173F35;font-weight:700;">• ${s}</p>`
                )
                .join("")}
            </td>
          </tr>

          <!-- Schedule -->
          <tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 14px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(32,37,34,0.45);">PREFERRED SCHEDULE</p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;width:140px;color:rgba(32,37,34,0.55);">Date</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${preferredDate || "Flexible / Not specified"}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;font-weight:700;color:rgba(32,37,34,0.55);">Time</td><td style="padding:10px 0;border-bottom:1px solid rgba(32,37,34,0.08);font-size:13px;color:#202522;">${preferredTime}</td></tr>
              </table>
            </td>
          </tr>

          <!-- Notes -->
          ${
            notes
              ? `<tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 10px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(32,37,34,0.45);">ADDITIONAL NOTES</p>
              <p style="margin:0;font-size:13px;color:#202522;line-height:1.6;background:#F8F7F2;padding:14px 16px;border-left:3px solid #173F35;">${notes}</p>
            </td>
          </tr>`
              : ""
          }

          <!-- CTA -->
          <tr>
            <td style="padding:32px 36px;">
              <a href="https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567"}?text=${encodeURIComponent(`Hi ${fullName}, thanks for your quote request for ${(selectedServices as string[]).join(", ")} in ${city}. We're reviewing your details and will get back to you shortly. — Tidy Up`)}"
                style="display:inline-block;background:#173F35;color:#ffffff;padding:14px 28px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;text-decoration:none;border-radius:4px;">
                REPLY VIA WHATSAPP →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 36px;border-top:1px solid rgba(32,37,34,0.10);background:#F8F7F2;">
              <p style="margin:0;font-size:11px;color:rgba(32,37,34,0.40);text-align:center;">This email was sent automatically from the Tidy Up quote request form.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const { error } = await resend.emails.send({
      from: "Tidy Up Quotes <onboarding@resend.dev>",
      to: [toEmail],
      replyTo: email || undefined,
      subject: `New Quote Request — ${fullName} · ${selectedServices[0]}${selectedServices.length > 1 ? ` +${selectedServices.length - 1} more` : ""} · ${city}`,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Quote API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
