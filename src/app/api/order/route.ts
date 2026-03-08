import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
})

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { items, total, paymentMethod, deliveryDetails } = body

        // Validate basic configuration
        if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
            console.error('Email credentials not configured')
            // Don't fail the request completely just because email failed,
            // but in a real app you might want to log this to an error tracking service
            return NextResponse.json({ success: true, message: 'Order submitted (email skipped due to missing config)' })
        }

        // Create an HTML representation of the ordered items
        const itemsListHtml = items.map((item: any) => `
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">
                    <strong>${item.name}</strong><br/>
                    <span style="color: #666; font-size: 12px;">${item.type} • ${item.dosage}</span>
                </td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">₹${item.mrp * item.quantity}</td>
            </tr>
        `).join('')

        const mailOptions = {
            from: `"Sri Ayyanar Medical Store" <${process.env.GMAIL_USER}>`,
            to: process.env.ADMIN_EMAIL || 'nithishsullan309@gmail.com',
            subject: `New Medicine Order from ${deliveryDetails.name} (₹${total})`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
                    <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                        <h2 style="color: #0d9488; margin: 0;">Sri Ayyanar Medical Store</h2>
                        <p style="color: #64748b; margin: 5px 0 0 0; font-size: 13px;">#1A Thillai Nagar, Rathinapuri, Coimbatore - 641027</p>
                        <p style="color: #64748b; margin: 2px 0 0 0; font-size: 13px;">Contact: +91 8610066503</p>
                    </div>
                    
                    <div style="padding: 20px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
                        
                        <div style="background-color: #fffbeb; border-left: 4px solid #f59e0b; padding: 15px; margin-bottom: 25px; border-radius: 4px;">
                            <h3 style="color: #b45309; margin-top: 0; margin-bottom: 8px; font-size: 16px;">⚠️ Pharmacist Instructions</h3>
                            <ul style="margin: 0; padding-left: 20px; color: #92400e; font-size: 14px; line-height: 1.5;">
                                <li>Please prepare the medicines listed below for final dispatch.</li>
                                <li>Verify the prescription attached (if applicable) for the specified patient before packing.</li>
                                <li><strong>Payment terms:</strong> The customer chose <b>${paymentMethod === 'gpay' ? 'GPay' : 'Cash on Delivery'}</b>. ${paymentMethod === 'gpay' ? 'Ensure the delivery agent scans the GPay QR upon arrival.' : 'Ensure exact cash is collected upon delivery.'}</li>
                            </ul>
                        </div>

                        <h3 style="border-bottom: 2px solid #f1f5f9; padding-bottom: 10px;">Customer Details</h3>
                        <p><strong>Name:</strong> ${deliveryDetails.name}</p>
                        <p><strong>Phone:</strong> ${deliveryDetails.phone}</p>
                        <p><strong>Address:</strong><br/>${deliveryDetails.address.replace(/\n/g, '<br/>')}</p>
                        <p><strong>Payment Method:</strong> <span style="background: #ecfdf5; color: #047857; padding: 4px 8px; border-radius: 4px;">${paymentMethod === 'gpay' ? 'GPay' : 'Cash on Delivery'}</span></p>

                        <h3 style="border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; margin-top: 30px;">Order Summary</h3>
                        <table style="width: 100%; border-collapse: collapse;">
                            <thead>
                                <tr style="background-color: #f8fafc; text-align: left;">
                                    <th style="padding: 10px;">Item</th>
                                    <th style="padding: 10px; text-align: center;">Qty</th>
                                    <th style="padding: 10px; text-align: right;">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${itemsListHtml}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <th colspan="2" style="padding: 15px 10px; text-align: right; border-top: 2px solid #e2e8f0;">Total Payable:</th>
                                    <th style="padding: 15px 10px; text-align: right; border-top: 2px solid #e2e8f0; color: #0d9488; font-size: 18px;">₹${total}</th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            `,
        }

        await transporter.sendMail(mailOptions)

        return NextResponse.json({ success: true, message: 'Order submitted and email sent successfully' })
    } catch (error) {
        console.error('Order API error:', error)
        // Check if error is related to missing email config vs real runtime failure
        return NextResponse.json(
            { error: 'Failed to process order' },
            { status: 500 }
        )
    }
}
