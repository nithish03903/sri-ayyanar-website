import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Protect /admin/dashboard (and any sub-paths)
    if (pathname.startsWith('/admin/dashboard')) {
        const token = request.cookies.get('admin_token')?.value

        if (!token) {
            return NextResponse.redirect(new URL('/admin', request.url))
        }

        try {
            const secret = new TextEncoder().encode(
                process.env.ADMIN_JWT_SECRET ?? 'admin-fallback-secret-change-in-production'
            )
            await jwtVerify(token, secret)
            return NextResponse.next()
        } catch {
            // Token invalid or expired
            const response = NextResponse.redirect(new URL('/admin', request.url))
            response.cookies.set('admin_token', '', { maxAge: 0, path: '/' })
            return response
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/admin/dashboard/:path*'],
}
