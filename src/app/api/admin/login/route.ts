import { NextResponse } from 'next/server'
import { findAdmin } from '@/lib/db'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json()

        if (!username || !password) {
            return NextResponse.json({ error: 'Username and password required' }, { status: 400 })
        }

        const admin = findAdmin(username)
        if (!admin) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        const isValid = bcrypt.compareSync(password, admin.password_hash)
        if (!isValid) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        const secret = process.env.ADMIN_JWT_SECRET ?? 'admin-fallback-secret-change-in-production'
        const token = jwt.sign(
            { adminId: admin.id, username: admin.username },
            secret,
            { expiresIn: '8h' }
        )

        const response = NextResponse.json({ success: true, message: 'Login successful' })
        response.cookies.set('admin_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 8, // 8 hours
            path: '/',
        })

        return response
    } catch (error) {
        console.error('Admin login error:', error)
        return NextResponse.json({ error: 'Login failed' }, { status: 500 })
    }
}
