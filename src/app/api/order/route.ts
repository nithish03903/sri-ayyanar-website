import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { createOrder } from '@/lib/db'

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
        const { items, total, mrpTotal, discount, deliveryFee, courierFee, paymentMethod, deliveryDetails, userId, razorpayOrderId, razorpayPaymentId } = body

        // Validate required fields
        if (!items?.length || !total || !paymentMethod || !deliveryDetails) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        const { name, phone, email, address, pincode, lat, lng } = deliveryDetails
        const fullAddress = `${address}\nPIN: ${pincode}${lat ? `\nLocation: ${lat},${lng}` : ''}`

        // Save to database
        const orderId = createOrder({
            user_id: userId ? Number(userId) : undefined,
            customer_name: name,
            customer_phone: phone,
            customer_email: email ?? '',
            customer_address: fullAddress,
            total,
            payment_method: paymentMethod,
            payment_status: paymentMethod === 'cod' ? 'pending' : (razorpayPaymentId ? 'paid' : 'pending'),
            razorpay_order_id: razorpayOrderId,
            razorpay_payment_id: razorpayPaymentId,
            items: items.map((item: { id: string; name: string; type: string; dosage: string; quantity: number; mrp: number }) => ({
                medicine_id: item.id,
                medicine_name: item.name,
                type: item.type,
                dosage: item.dosage,
                quantity: item.quantity,
                price: item.mrp,
            })),
        })

        // Send email notification (non-blocking)
        if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
            const itemsListHtml = items.map((item: { name: string; type: string; dosage: string; quantity: number; mrp: number }) => `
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
                subject: `New Order #${orderId} from ${name} (₹${total})`,
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
                        <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                            <h2 style="color: #0d9488; margin: 0;">Sri Ayyanar Medical Store</h2>
                            <p style="color: #64748b; margin: 5px 0 0 0; font-size: 13px;">Order #${orderId}</p>
                        </div>
                        <div style="padding: 20px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
                            <h3 style="border-bottom: 2px solid #f1f5f9; padding-bottom: 10px;">Customer Details</h3>
                            <p><strong>Name:</strong> ${name}</p>
                            <p><strong>Phone:</strong> ${phone}</p>
                            <p><strong>Email:</strong> ${email ?? 'N/A'}</p>
                            <p><strong>Address:</strong><br/>${fullAddress.replace(/\n/g, '<br/>')}</p>
                            <p><strong>Payment:</strong> <span style="background: #ecfdf5; color: #047857; padding: 4px 8px; border-radius: 4px;">${paymentMethod === 'cod' ? 'Cash on Delivery' : 'Razorpay Online'}</span></p>
                            <h3 style="border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; margin-top: 30px;">Order Summary</h3>
                            <table style="width: 100%; border-collapse: collapse;">
                                <thead>
                                    <tr style="background-color: #f8fafc;">
                                        <th style="padding: 10px; text-align: left;">Item</th>
                                        <th style="padding: 10px; text-align: center;">Qty</th>
                                        <th style="padding: 10px; text-align: right;">Price</th>
                                    </tr>
                                </thead>
                                <tbody>${itemsListHtml}</tbody>
                                <tfoot>
                                    <tr>
                                        <th colspan="2" style="padding: 10px; text-align: right; border-top: 2px solid #e2e8f0; color: #64748b;">Medicines Total (MRP):</th>
                                        <th style="padding: 10px; text-align: right; border-top: 2px solid #e2e8f0; color: #64748b;">₹${mrpTotal}</th>
                                    </tr>
                                    ${discount > 0 ? `
                                    <tr>
                                        <th colspan="2" style="padding: 5px 10px; text-align: right; color: #059669;">Discount (20%):</th>
                                        <th style="padding: 5px 10px; text-align: right; color: #059669;">-₹${discount.toFixed(0)}</th>
                                    </tr>` : ''}
                                    ${deliveryFee > 0 ? `
                                    <tr>
                                        <th colspan="2" style="padding: 5px 10px; text-align: right; color: #64748b;">Delivery Fee:</th>
                                        <th style="padding: 5px 10px; text-align: right; color: #64748b;">₹${deliveryFee.toFixed(0)}</th>
                                    </tr>` : ''}
                                    ${courierFee > 0 ? `
                                    <tr>
                                        <th colspan="2" style="padding: 5px 10px; text-align: right; color: #64748b;">Courier Fee:</th>
                                        <th style="padding: 5px 10px; text-align: right; color: #64748b;">₹${courierFee.toFixed(0)}</th>
                                    </tr>` : ''}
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

            // Fire-and-forget
            transporter.sendMail(mailOptions).catch(err => console.error('Email send error:', err))
        }

        return NextResponse.json({ success: true, orderId, message: 'Order placed successfully' })
    } catch (error) {
        console.error('Order API error:', error)
        return NextResponse.json({ error: 'Failed to process order' }, { status: 500 })
    }
}
