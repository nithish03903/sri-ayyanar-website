'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Phone, ChevronDown, Plus, ShoppingCart, Search, TrendingUp, User, LogOut, Package } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { useAuth } from '@/context/AuthContext'

const navLinks = [
    { href: '/', label: 'Home' },
    {
        href: '/medicines',
        label: 'Medicines',
        submenu: [
            { href: '/medicines/otc', label: 'OTC Medicines' },
            { href: '/medicines/prescription', label: 'Prescription Drugs' },
            { href: '/medicines/personal-care', label: 'Personal Care' },
            { href: '/medicines/devices', label: 'Healthcare Devices' },
        ]
    },
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Health Blog' },
    { href: '/contact', label: 'Contact Us' },
]

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [isSearchFocused, setIsSearchFocused] = useState(false)
    const { itemCount } = useCart()
    const router = useRouter()
    const searchParams = useSearchParams()

    const trendingSearches = [
        'Paracetamol', 'Dolo 650', 'Baby Wipes', 'BP Monitor', 'Multivitamins'
    ]

    useEffect(() => {
        const query = searchParams.get('search')
        if (query) setSearchQuery(query)
    }, [searchParams])

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            router.push(`/medicines?search=${encodeURIComponent(searchQuery.trim())}`)
            setIsSearchFocused(false)
        }
    }

    const handleTrendingClick = (term: string) => {
        setSearchQuery(term)
        router.push(`/medicines?search=${encodeURIComponent(term)}`)
        setIsSearchFocused(false)
    }

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isMobileMenuOpen])

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
                    ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg shadow-soft py-3 border-b border-gray-100 dark:border-slate-800'
                    : 'bg-transparent py-4 md:py-5'
                    }`}
                role="banner"
            >
                <div className="container-custom">
                    <nav className="flex items-center justify-between gap-4" role="navigation" aria-label="Main navigation">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="flex-shrink-0 flex items-center gap-3 group"
                            aria-label="Sri Ayyanar Medical Store - Home"
                        >
                            <div className="relative w-12 h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-105">
                                <Image 
                                    src="/logo-medical.png" 
                                    alt="Sri Ayyanar Logo" 
                                    fill
                                    className="object-contain drop-shadow-sm group-hover:drop-shadow-md transition-all duration-300"
                                    priority
                                />
                            </div>
                            <div className="hidden sm:block">
                                <div className="text-xl md:text-2xl font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-500">
                                    Sri Ayyanar
                                </div>
                                <div className="text-[10px] md:text-xs font-semibold text-muted tracking-widest uppercase">
                                    Medical Store
                                </div>
                            </div>
                        </Link>

                        {/* Desktop Search Bar */}
                        <div className="hidden lg:flex items-center flex-1 max-w-xl mx-4">
                            <form onSubmit={handleSearch} className="relative w-full group">
                                <div className={`relative flex items-center transition-all duration-300 ${isSearchFocused ? 'scale-[1.02]' : ''}`}>
                                    <Search className={`absolute left-4 w-5 h-5 transition-colors ${isSearchFocused ? 'text-primary-500' : 'text-muted'}`} />
                                    <input
                                        type="text"
                                        placeholder="Search medicines, health products..."
                                        className="w-full pl-12 pr-4 py-2.5 rounded-2xl bg-gray-100/50 dark:bg-slate-800/50 border border-transparent focus:bg-white dark:focus:bg-slate-800 focus:border-primary-500/50 dark:focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all text-sm backdrop-blur-md"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onFocus={() => setIsSearchFocused(true)}
                                        onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                                    />
                                </div>

                                <AnimatePresence>
                                    {isSearchFocused && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden z-50 p-4"
                                        >
                                            <div className="flex items-center gap-2 mb-3 px-2">
                                                <TrendingUp className="w-4 h-4 text-primary-500" />
                                                <span className="text-xs font-bold uppercase tracking-wider text-muted">Trending Searches</span>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {trendingSearches.map((term) => (
                                                    <button
                                                        key={term}
                                                        type="button"
                                                        onClick={() => handleTrendingClick(term)}
                                                        className="px-3 py-1.5 rounded-lg bg-surface dark:bg-slate-700/50 text-xs font-medium text-secondary-500 dark:text-gray-300 hover:bg-primary-500 hover:text-white transition-all"
                                                    >
                                                        {term}
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </form>
                        </div>

                        {/* Desktop Navigation Links */}
                        <div className="hidden xl:flex items-center gap-6">
                            {navLinks.map((link) => (
                                <div key={link.href} className="relative group">
                                    {link.submenu ? (
                                        <>
                                            <button
                                                className="nav-link flex items-center gap-1 text-sm font-semibold whitespace-nowrap"
                                                onClick={() => setOpenSubmenu(openSubmenu === link.href ? null : link.href)}
                                                aria-expanded={openSubmenu === link.href}
                                                aria-haspopup="true"
                                            >
                                                {link.label}
                                                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                                            </button>
                                            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-medium py-2 min-w-[180px] border border-gray-100 dark:border-slate-700">
                                                    {link.submenu.map((sublink) => (
                                                        <Link
                                                            key={sublink.href}
                                                            href={sublink.href}
                                                            className="block px-4 py-2 text-sm text-secondary-500 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-500 transition-colors"
                                                        >
                                                            {sublink.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <Link href={link.href} className="nav-link text-sm font-semibold whitespace-nowrap">
                                            {link.label}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Right side actions */}
                        <div className="flex items-center gap-2 md:gap-4 ml-auto">
                            {/* Theme Toggle */}
                            <div className="hidden md:block">
                                <ThemeToggle />
                            </div>

                            {/* Phone number - hidden on small screens */}
                            <a
                                href="tel:+918610066503"
                                className="hidden lg:flex items-center gap-2 text-secondary-500 dark:text-gray-200 hover:text-primary-500 transition-colors"
                                aria-label="Call us at +91 86100 66503"
                            >
                                <div className="w-9 h-9 rounded-full bg-primary-50 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-4 h-4 text-primary-500" />
                                </div>
                                <span className="hidden 2xl:block text-sm font-bold">+91 86100 66503</span>
                            </a>

                            {/* Cart Button */}
                            <Link href="/cart" className="relative p-2 text-secondary-500 hover:text-primary-500 transition-colors" aria-label="Cart">
                                <ShoppingCart className="w-6 h-6 md:w-5 md:h-5" />
                                {itemCount > 0 && (
                                    <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-red-500 rounded-full border-2 border-white pointer-events-none">
                                        {itemCount}
                                    </span>
                                )}
                            </Link>

                            {/* Auth Button */}
                            <AuthButton />

                            {/* Order Button */}
                            <Link
                                href="/medicines"
                                className="btn-primary py-2 px-4 text-xs md:text-sm whitespace-nowrap"
                            >
                                <span className="hidden sm:inline">Order</span> Medicines
                            </Link>

                            {/* Mobile Menu Button */}
                            <button
                                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors"
                                onClick={() => setIsMobileMenuOpen(true)}
                                aria-label="Open menu"
                                aria-expanded={isMobileMenuOpen}
                                aria-controls="mobile-menu"
                            >
                                <Menu className="w-6 h-6 text-secondary-500" />
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                className={`mobile-menu ${isMobileMenuOpen ? 'open' : 'closed'}`}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
            >
                <div className="flex flex-col h-full">
                    {/* Mobile Menu Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-slate-800">
                        <Link
                            href="/"
                            className="flex items-center gap-3"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <div className="relative w-12 h-12">
                                <Image 
                                    src="/logo-medical.png" 
                                    alt="Logo" 
                                    fill
                                    className="object-contain" 
                                />
                            </div>
                            <div>
                                <div className="text-lg font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-500">
                                    Sri Ayyanar
                                </div>
                                <div className="text-[10px] font-semibold text-muted tracking-widest uppercase">
                                    Medical Store
                                </div>
                            </div>
                        </Link>
                        <div className="flex items-center gap-3">
                            <ThemeToggle />
                            <button
                                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface dark:hover:bg-slate-800 transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                                aria-label="Close menu"
                            >
                                <X className="w-6 h-6 text-secondary-500 dark:text-white" />
                            </button>
                        </div>
                    </div>

                    {/* Mobile Search Bar */}
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-slate-800 bg-surface dark:bg-slate-900/50">
                        <form onSubmit={handleSearch} className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                            <input
                                type="text"
                                placeholder="Search medicines..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 focus:border-primary-500 transition-all outline-none text-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </form>
                    </div>

                    {/* Mobile Menu Links */}
                    <nav className="flex-1 overflow-y-auto py-4" role="navigation">
                        {navLinks.map((link) => (
                            <div key={link.href}>
                                {link.submenu ? (
                                    <>
                                        <button
                                            className="w-full flex items-center justify-between px-6 py-3 text-lg font-medium text-secondary-500 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-500 transition-colors"
                                            onClick={() => setOpenSubmenu(openSubmenu === link.href ? null : link.href)}
                                            aria-expanded={openSubmenu === link.href}
                                        >
                                            {link.label}
                                            <ChevronDown className={`w-5 h-5 transition-transform ${openSubmenu === link.href ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openSubmenu === link.href && (
                                            <div className="bg-surface dark:bg-slate-800/50">
                                                {link.submenu.map((sublink) => (
                                                    <Link
                                                        key={sublink.href}
                                                        href={sublink.href}
                                                        className="block px-10 py-3 text-secondary-500 dark:text-gray-400 hover:text-primary-500 transition-colors"
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        {sublink.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="block px-6 py-3 text-lg font-medium text-secondary-500 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-500 transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Mobile Menu Footer */}
                    <div className="p-4 border-t border-gray-100 dark:border-slate-800 pb-safe">
                        <a
                            href="tel:+918610066503"
                            className="flex items-center justify-center gap-2 w-full py-3 mb-3 rounded-xl bg-surface dark:bg-slate-800 text-secondary-500 dark:text-gray-300 font-medium"
                        >
                            <Phone className="w-5 h-5 text-primary-500" />
                            +91 86100 66503
                        </a>
                        <Link
                            href="/medicines"
                            className="btn-primary w-full justify-center"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Order Medicines
                        </Link>
                    </div>
                </div>
            </div>

            {/* Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-hidden="true"
                />
            )}
        </>
    )
}

// ─── Auth Button Component ───────────────────────────────────────────────────
function AuthButton() {
    const { isLoggedIn, user, logout, openLoginModal } = useAuth()
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

    if (!isLoggedIn) {
        return (
            <button
                id="header-login-btn"
                onClick={openLoginModal}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-secondary-500 dark:text-gray-200 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            >
                <User className="w-4 h-4" />
                Login
            </button>
        )
    }

    const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() ?? 'U'

    return (
        <div ref={ref} className="relative hidden sm:block">
            <button
                id="header-user-btn"
                onClick={() => setOpen(v => !v)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-surface dark:hover:bg-slate-800 transition-all"
                aria-expanded={open}
                aria-label="User menu"
            >
                <div className="w-7 h-7 rounded-full bg-primary-500 text-white flex items-center justify-center text-xs font-bold">
                    {initials}
                </div>
                <span className="hidden xl:block text-sm font-medium text-secondary-500 dark:text-gray-200 max-w-[100px] truncate">
                    {user?.name?.split(' ')[0]}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-slate-800 rounded-2xl shadow-medium border border-gray-100 dark:border-slate-700 overflow-hidden z-50"
                    >
                        <div className="px-4 py-3 border-b border-gray-100 dark:border-slate-700">
                            <p className="font-semibold text-sm text-secondary-500 dark:text-white truncate">{user?.name}</p>
                            <p className="text-xs text-muted dark:text-gray-400 truncate mt-0.5">{user?.email}</p>
                        </div>
                        <div className="p-1.5">
                            <Link
                                href="/medicines"
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-secondary-500 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-500 transition-colors"
                            >
                                <Package className="w-4 h-4" />
                                Browse Medicines
                            </Link>
                            <button
                                id="header-logout-btn"
                                onClick={() => { logout(); setOpen(false) }}
                                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
