import { NextResponse } from 'next/server'
import { getOrdersWithItems } from '@/lib/db'
import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'

function verifyAdminToken(token: string): boolean {
    try {
        const secret = process.env.ADMIN_JWT_SECRET ?? 'admin-fallback-secret-change-in-production'
        jwt.verify(token, secret)
        return true
    } catch {
        return false
    }
}

export async function GET() {
    try {
        const cookieStore = cookies()
        const token = cookieStore.get('admin_token')?.value

        if (!token || !verifyAdminToken(token)) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const orders = getOrdersWithItems()
        return NextResponse.json({ orders })
    } catch (error) {
        console.error('Admin orders error:', error)
        return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
    }
}
