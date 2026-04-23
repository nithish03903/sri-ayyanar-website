'use client'

import { signIn } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail } from 'lucide-react'
import { useState } from 'react'

interface LoginModalProps {
    isOpen: boolean
    onClose: () => void
    redirectTo?: string
}

export default function LoginModal({ isOpen, onClose, redirectTo }: LoginModalProps) {
    const [isLoading, setIsLoading] = useState(false)

    const handleGoogle = async () => {
        setIsLoading(true)
        await signIn('google', { callbackUrl: redirectTo ?? window.location.href })
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gray-100 dark:border-slate-800 pointer-events-auto relative">

                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 rounded-full hover:bg-surface dark:hover:bg-slate-800 text-muted transition-colors"
                                aria-label="Close login modal"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Logo / heading */}
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4">
                                    <img src="/logo-medical.png" alt="Sri Ayyanar" className="w-10 h-10 object-contain" />
                                </div>
                                <h2 className="text-2xl font-bold font-heading text-secondary-500 dark:text-white">
                                    Sign in to continue
                                </h2>
                                <p className="text-sm text-muted dark:text-gray-400 mt-1">
                                    Login to add items to cart &amp; checkout
                                </p>
                            </div>

                            {/* Google Sign In */}
                            <button
                                id="google-signin-btn"
                                onClick={handleGoogle}
                                disabled={isLoading}
                                className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl border-2 border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-secondary-500 dark:text-white font-semibold hover:border-primary-500 hover:shadow-md transition-all disabled:opacity-60 disabled:cursor-not-allowed mb-4"
                            >
                                {/* Google SVG icon */}
                                <svg className="w-5 h-5" viewBox="0 0 48 48">
                                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                                </svg>
                                {isLoading ? 'Redirecting...' : 'Continue with Google'}
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-3 my-4">
                                <div className="flex-1 h-px bg-gray-100 dark:bg-slate-700" />
                                <span className="text-xs text-muted dark:text-gray-500">or</span>
                                <div className="flex-1 h-px bg-gray-100 dark:bg-slate-700" />
                            </div>

                            {/* Email login link */}
                            <a
                                href="/login"
                                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-surface dark:bg-slate-800 text-secondary-500 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors text-sm"
                                onClick={onClose}
                            >
                                <Mail className="w-4 h-4" />
                                Continue with Email
                            </a>

                            <p className="text-center text-xs text-muted dark:text-gray-500 mt-6">
                                By continuing, you agree to our terms of service
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
