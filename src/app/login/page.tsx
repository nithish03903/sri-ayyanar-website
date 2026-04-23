'use client'

import { signIn, signOut } from 'next-auth/react'
import { useState } from 'react'
import Link from 'next/link'
import { Mail, ArrowRight, Chrome } from 'lucide-react'

export default function LoginPage() {
    const [isGoogleLoading, setIsGoogleLoading] = useState(false)

    const handleGoogle = async () => {
        setIsGoogleLoading(true)
        await signIn('google', { callbackUrl: '/medicines' })
    }

    return (
        <div className="min-h-screen bg-surface dark:bg-slate-950 flex items-center justify-center p-4 pt-32 pb-20 transition-colors">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-medium dark:shadow-none border border-gray-100 dark:border-slate-800 p-8 md:p-12 w-full max-w-md transition-colors">

                {/* Logo */}
                <div className="text-center mb-10">
                    <Link href="/" className="inline-block">
                        <div className="w-20 h-20 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-5 shadow-soft">
                            <img src="/logo-medical.png" alt="Sri Ayyanar Medical Store" className="w-14 h-14 object-contain" />
                        </div>
                    </Link>
                    <h1 className="text-3xl font-bold font-heading text-secondary-500 dark:text-white mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-muted dark:text-gray-400 text-sm">
                        Sign in to Sri Ayyanar Medical Store
                    </p>
                </div>

                {/* Google Sign In */}
                <button
                    id="google-login-btn"
                    onClick={handleGoogle}
                    disabled={isGoogleLoading}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl border-2 border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-secondary-500 dark:text-white font-semibold hover:border-primary-500 hover:shadow-md transition-all disabled:opacity-60 disabled:cursor-not-allowed text-base"
                >
                    <svg className="w-5 h-5" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                    </svg>
                    {isGoogleLoading ? 'Redirecting to Google...' : 'Continue with Google'}
                </button>

                <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px bg-gray-100 dark:bg-slate-700" />
                    <span className="text-xs text-muted dark:text-gray-500 font-medium">Recommended</span>
                    <div className="flex-1 h-px bg-gray-100 dark:bg-slate-700" />
                </div>

                <div className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-5 border border-primary-100 dark:border-primary-900/40">
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-800/50 flex items-center justify-center shrink-0 mt-0.5">
                            <Mail className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                            <p className="font-semibold text-secondary-500 dark:text-white text-sm mb-1">
                                Why sign in?
                            </p>
                            <ul className="text-xs text-muted dark:text-gray-400 space-y-1">
                                <li>✓ Add medicines to cart</li>
                                <li>✓ Track your orders</li>
                                <li>✓ Save your delivery address</li>
                                <li>✓ Fast checkout with saved details</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <Link
                    href="/medicines"
                    className="flex items-center justify-center gap-2 mt-8 text-sm text-muted dark:text-gray-400 hover:text-primary-500 transition-colors font-medium"
                >
                    Browse medicines without login
                    <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-center text-xs text-muted dark:text-gray-500 mt-4">
                    By continuing, you agree to our{' '}
                    <span className="text-primary-500">Terms of Service</span>
                </p>
            </div>
        </div>
    )
}
