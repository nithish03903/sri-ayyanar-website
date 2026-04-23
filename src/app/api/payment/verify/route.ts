import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { updateOrderPayment } from '@/lib/db'

export async function POST(req: Request) {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = await req.json()

        const keySecret = process.env.RAZORPAY_KEY_SECRET
        if (!keySecret) {
            return NextResponse.json({ error: 'Payment configuration error' }, { status: 500 })
        }

        // Verify signature
        const body = `${razorpay_order_id}|${razorpay_payment_id}`
        const expectedSignature = crypto
            .createHmac('sha256', keySecret)
            .update(body)
            .digest('hex')

        if (expectedSignature !== razorpay_signature) {
            return NextResponse.json({ error: 'Payment verification failed' }, { status: 400 })
        }

        // Update order in DB if orderId provided
        if (orderId) {
            updateOrderPayment(Number(orderId), {
                payment_status: 'paid',
                razorpay_payment_id,
            })
        }

        return NextResponse.json({ success: true, message: 'Payment verified successfully' })
    } catch (error: unknown) {
        console.error('Razorpay verify error:', error)
        return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
    }
}
