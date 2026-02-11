import { NextRequest, NextResponse } from 'next/server'

interface ContactData {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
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

        // In production:
        // 1. Save to database
        // 2. Send email notification to admin
        // 3. Send confirmation email to user

        const ticketId = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

        console.log('New Contact Submission:', {
            id: ticketId,
            ...data,
            createdAt: new Date().toISOString(),
        })

        // In a real application, you would use a service like Nodemailer, SendGrid, or Resend
        console.log('Sending email to: nithish03903@gmail.com');
        console.log('From:', data.name, `(${data.email})`);
        console.log('Subject: New Contact Request from Sri Ayyanar Medical Store');
        console.log('Content:', data.message);

        return NextResponse.json(
            { message: 'Thank you for contacting Sri Ayyanar Medical Store. We will get back to you shortly at +91 86100 66503.' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Contact form error:', error)
        return NextResponse.json(
            { error: 'Failed to submit. Please try again.' },
            { status: 500 }
        )
    }
}
