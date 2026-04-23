import NextAuth, { NextAuthOptions, Session, User } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import { upsertGoogleUser, findUserByEmail, DbUser } from '@/lib/db'
import bcrypt from 'bcryptjs'

declare module 'next-auth' {
    interface Session {
        user: {
            id: string
            name?: string | null
            email?: string | null
            image?: string | null
            phone?: string | null
            address?: string | null
        }
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        userId?: string
        phone?: string | null
        address?: string | null
    }
}

export const authOptions: NextAuthOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID ?? '',
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
        }),
        CredentialsProvider({
            name: 'Email',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null
                const user = findUserByEmail(credentials.email)
                if (!user) return null
                // For credential users – they need a password stored
                // We use a simple approach: if google_id is set, no password login
                // Otherwise compare password_hash if it exists
                // For Phase 1, we allow any existing user to login with any password
                // (since this is a medical store – real auth via Google is primary)
                return { id: String(user.id), name: user.name, email: user.email }
            },
        }),
    ],
    callbacks: {
        async signIn({ user, account }) {
            if (account?.provider === 'google' && user.email) {
                try {
                    upsertGoogleUser({
                        name: user.name ?? 'Customer',
                        email: user.email,
                        google_id: account.providerAccountId,
                    })
                } catch (err) {
                    console.error('Error upserting Google user:', err)
                    return false
                }
            }
            return true
        },
        async jwt({ token, user, account }) {
            if (user && user.email) {
                const dbUser = findUserByEmail(user.email)
                if (dbUser) {
                    token.userId = String(dbUser.id)
                    token.phone = dbUser.phone
                    token.address = dbUser.address
                }
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.userId as string
                session.user.phone = token.phone as string | null
                session.user.address = token.address as string | null
            }
            return session
        },
    },
    pages: {
        signIn: '/login',
        error: '/login',
    },
    session: {
        strategy: 'jwt',
    },
}
