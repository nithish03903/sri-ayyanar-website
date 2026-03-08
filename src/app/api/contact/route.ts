import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

interface ContactData {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
    paymentMethod?: 'cash' | 'gpay'
}

function createContactEmailHTML(data: ContactData, ticketId: string): string {
    const subjectLabels: Record<string, string> = {
        general: 'General Inquiry',
        order: 'Order Inquiry',
        pharmacy: 'Pharmacy Services',
        feedback: 'Feedback',
        other: 'Other',
    }

    const paymentInfo = data.paymentMethod
        ? data.paymentMethod === 'gpay'
            ? `<tr>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;background:#f8f9fa;"><strong style="color:#555;">Payment Method</strong></td>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;">
                  <span style="background:#00b894;color:white;padding:3px 10px;border-radius:20px;font-size:13px;">📱 GPay / UPI</span>
                </td>
               </tr>
               <tr>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;"><strong style="color:#555;">GPay VPA (UPI ID)</strong></td>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;font-family:monospace;font-size:15px;color:#00AFC3;">
                  ${process.env.GPAY_VPA ?? 'nithishsullan309-1@oksbi'}
                </td>
               </tr>`
            : `<tr>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;background:#f8f9fa;"><strong style="color:#555;">Payment Method</strong></td>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;">
                  <span style="background:#636e72;color:white;padding:3px 10px;border-radius:20px;font-size:13px;">💵 Cash on Delivery</span>
                </td>
               </tr>`
        : ''

    return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:white;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#00AFC3,#008c9c);padding:32px;text-align:center;">
            <h1 style="margin:0;color:white;font-size:24px;letter-spacing:1px;">🏥 Sri Ayyanar Medical Store</h1>
            <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">New Customer Query Received</p>
          </td>
        </tr>

        <!-- Ticket Banner -->
        <tr>
          <td style="background:#e8f8fb;padding:16px 32px;text-align:center;border-bottom:2px dashed #b2eaf2;">
            <p style="margin:0;font-size:13px;color:#666;">Ticket Reference</p>
            <p style="margin:4px 0 0;font-size:20px;font-weight:700;color:#00AFC3;letter-spacing:1px;">${ticketId}</p>
          </td>
        </tr>

        <!-- Subject Badge -->
        <tr>
          <td style="padding:20px 32px 0;text-align:center;">
            <span style="background:#e8f8fb;color:#00AFC3;padding:6px 18px;border-radius:30px;font-size:14px;font-weight:600;">
              ${subjectLabels[data.subject] ?? data.subject}
            </span>
          </td>
        </tr>

        <!-- Contact Details -->
        <tr>
          <td style="padding:20px 32px 8px;">
            <h2 style="margin:0 0 16px;font-size:16px;color:#2d3436;text-transform:uppercase;letter-spacing:1px;border-left:4px solid #00AFC3;padding-left:12px;">Customer Details</h2>
            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f0f0f0;border-radius:8px;overflow:hidden;">
              <tr style="background:#f8f9fa;">
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;width:40%;"><strong style="color:#555;">Name</strong></td>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;color:#2d3436;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;"><strong style="color:#555;">Email</strong></td>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;"><a href="mailto:${data.email}" style="color:#00AFC3;text-decoration:none;">${data.email}</a></td>
              </tr>
              ${data.phone ? `
              <tr style="background:#f8f9fa;">
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;"><strong style="color:#555;">Phone</strong></td>
                <td style="padding:8px 16px;border-bottom:1px solid #f0f0f0;"><a href="tel:${data.phone}" style="color:#00AFC3;text-decoration:none;">${data.phone}</a></td>
              </tr>` : ''}
              ${paymentInfo}
            </table>
          </td>
        </tr>

        <!-- Message -->
        <tr>
          <td style="padding:20px 32px 8px;">
            <h2 style="margin:0 0 16px;font-size:16px;color:#2d3436;text-transform:uppercase;letter-spacing:1px;border-left:4px solid #00AFC3;padding-left:12px;">Message</h2>
            <div style="background:#f8f9fa;border-radius:8px;padding:16px 20px;border-left:4px solid #00AFC3;">
              <p style="margin:0;white-space:pre-wrap;color:#2d3436;line-height:1.7;">${data.message}</p>
            </div>
          </td>
        </tr>

        <!-- Action Prompt -->
        <tr>
          <td style="padding:20px 32px;">
            <div style="background:linear-gradient(135deg,#fff3cd,#fff8e1);border-radius:8px;padding:16px 20px;">
              <p style="margin:0;color:#856404;font-size:14px;">⚡ <strong>Action Required:</strong> Please reply to <a href="mailto:${data.email}" style="color:#856404;font-weight:700;">${data.email}</a>${data.phone ? ` or call <a href="tel:${data.phone}" style="color:#856404;font-weight:700;">${data.phone}</a>` : ''} to address this inquiry.</p>
            </div>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8f9fa;padding:24px 32px;text-align:center;border-top:1px solid #f0f0f0;">
            <p style="margin:0;color:#999;font-size:12px;">Sri Ayyanar Medical Store • 1A, Thillai Nagar, Rathinapuri, Coimbatore - 641027</p>
            <p style="margin:8px 0 0;color:#999;font-size:12px;">📞 +91 86100 66503 • This is an automated notification.</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export async function POST(request: NextRequest) {
    try {
        const data: ContactData = await request.json()

        // Validate required fields
        const requiredFields = ['name', 'email', 'subject', 'message']
        for (const field of requiredFields) {
            if (!data[field as keyof ContactData]) {
                return NextResponse.json(
                    { error: `${field} is required` },
                    { status: 400 }
                )
            }
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(data.email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            )
        }

        const ticketId = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

        // Create Nodemailer transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        })

        const paymentLabel = data.paymentMethod === 'gpay' ? 'GPay' : data.paymentMethod === 'cash' ? 'Cash on Delivery' : ''
        const subjectSuffix = paymentLabel ? ` (${paymentLabel})` : ''

        await transporter.sendMail({
            from: `"Sri Ayyanar Medical Store" <${process.env.GMAIL_USER}>`,
            to: process.env.ADMIN_EMAIL ?? 'nithishsullan309@gmail.com',
            subject: `📩 New Customer Query [${ticketId}] — ${data.name}${subjectSuffix}`,
            html: createContactEmailHTML(data, ticketId),
        })

        return NextResponse.json(
            { message: 'Thank you for contacting Sri Ayyanar Medical Store. We will get back to you shortly at +91 86100 66503.' },
            { status: 200 }
        )
    } catch (error) {
        console.error('Contact form error:', error)
        return NextResponse.json(
            { error: 'Failed to submit. Please try again.' },
            { status: 500 }
        )
    }
}
