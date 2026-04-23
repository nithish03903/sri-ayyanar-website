import { NextResponse } from 'next/server'
import { getRazorpay } from '@/lib/razorpay'

export async function POST(req: Request) {
    try {
        const { amount } = await req.json()
        if (!amount || amount <= 0) {
            return NextResponse.json({ error: 'Invalid amount' }, { status: 400 })
        }

        const razorpay = getRazorpay()
        const order = await razorpay.orders.create({
            amount: Math.round(amount * 100), // paise
            currency: 'INR',
            receipt: `receipt_${Date.now()}`,
        })

        return NextResponse.json({ orderId: order.id, amount: order.amount })
    } catch (error: unknown) {
        console.error('Razorpay create order error:', error)
        const message = error instanceof Error ? error.message : 'Failed to create payment order'
        return NextResponse.json({ error: message }, { status: 500 })
    }
}
