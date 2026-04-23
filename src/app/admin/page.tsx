'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Lock, User, Eye, EyeOff, ShieldCheck, LogOut, Package, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react'

export default function AdminLoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            })
            const data = await res.json()

            if (!res.ok) {
                setError(data.error ?? 'Invalid credentials')
                setIsLoading(false)
                return
            }

            router.replace('/admin/dashboard')
        } catch {
            setError('Something went wrong. Please try again.')
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-surface dark:bg-slate-950 flex items-center justify-center p-4 transition-colors">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-medium dark:shadow-none border border-gray-100 dark:border-slate-800 p-8 md:p-12 w-full max-w-md transition-colors">

                {/* Header */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 rounded-2xl bg-secondary-500 flex items-center justify-center mx-auto mb-5 shadow-md">
                        <ShieldCheck className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold font-heading text-secondary-500 dark:text-white mb-1">
                        Admin Login
                    </h1>
                    <p className="text-sm text-muted dark:text-gray-400">
                        Sri Ayyanar Medical Store — Admin Panel
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Username */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-500 dark:text-white">
                            Username
                        </label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                            <input
                                id="admin-username"
                                type="text"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                required
                                autoComplete="username"
                                className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border border-gray-100 dark:border-slate-700 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900 outline-none transition-all"
                                placeholder="admin"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-500 dark:text-white">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                            <input
                                id="admin-password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                                className="w-full pl-11 pr-12 py-3 rounded-xl bg-surface dark:bg-slate-800 border border-gray-100 dark:border-slate-700 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900 outline-none transition-all"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(v => !v)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary-500 transition-colors"
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        id="admin-login-btn"
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn-primary justify-center py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Verifying...' : 'Login to Admin Panel'}
                    </button>
                </form>

                <Link
                    href="/"
                    className="flex items-center justify-center gap-2 mt-6 text-sm text-muted dark:text-gray-400 hover:text-primary-500 transition-colors"
                >
                    ← Back to store
                </Link>
            </div>
        </div>
    )
}
