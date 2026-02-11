import { NextRequest, NextResponse } from 'next/server'

interface OrderData {
    name: string
    email: string
    phone: string
    message: string
}

export async function POST(request: NextRequest) {
    try {
        const data: OrderData = await request.json()

        // Validate required fields
        const requiredFields = ['name', 'email', 'phone', 'message']
        for (const field of requiredFields) {
            if (!data[field as keyof OrderData]) {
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

        // Validate phone (basic validation)
        const phoneRegex = /^[\d\s+()-]{10,}$/
        if (!phoneRegex.test(data.phone)) {
            return NextResponse.json(
                { error: 'Invalid phone number' },
                { status: 400 }
            )
        }

        // Simulate order processing
        const { name, email, phone, message } = data;
        const orderId = `MED-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

        // In a real application, you would use a service like Nodemailer, SendGrid, or Resend
        console.log('--- NEW MEDICINE ORDER ---');
        console.log(`Order ID: ${orderId}`);
        console.log('Sending notification to: nithish03903@gmail.com');
        console.log('Customer Details:', { name, email, phone, message });
        console.log('-------------------------');

        return NextResponse.json(
            {
                message: 'Your medicine order request has been received. Our pharmacist will contact you at +91 86100 66503 for confirmation.',
                orderId
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('Order processing error:', error)
        return NextResponse.json(
            { error: 'Failed to process order. Please try again or call us at +91 86100 66503.' },
            { status: 500 }
        )
    }
}

export async function GET() {
    // Return medicine categories for reference
    const categories = [
        'Prescription Drugs',
        'OTC Medicines',
        'Personal Care',
        'Baby Care',
        'Health Devices',
        'Wellness & Supplements',
    ]

    return NextResponse.json({
        categories
    })
}
