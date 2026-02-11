'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, ChevronDown, Plus } from 'lucide-react'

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
                    ? 'bg-white/95 backdrop-blur-lg shadow-soft py-3'
                    : 'bg-transparent py-4 md:py-5'
                    }`}
                role="banner"
            >
                <div className="container-custom">
                    <nav className="flex items-center justify-between" role="navigation" aria-label="Main navigation">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="flex items-center gap-2 group"
                            aria-label="Sri Ayyanar Medical Store - Home"
                        >
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow duration-300">
                                <span className="text-white font-bold text-lg md:text-xl">SA</span>
                            </div>
                            <div className="hidden sm:block">
                                <span className="flex items-center gap-1.5 text-secondary-500 font-heading font-bold text-lg md:text-xl leading-tight">
                                    Sri Ayyanar
                                    <Plus className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                                </span>
                                <span className="block text-primary-500 text-xs md:text-sm font-medium -mt-0.5">
                                    Medical Store
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <div key={link.href} className="relative group">
                                    {link.submenu ? (
                                        <>
                                            <button
                                                className="nav-link flex items-center gap-1"
                                                onClick={() => setOpenSubmenu(openSubmenu === link.href ? null : link.href)}
                                                aria-expanded={openSubmenu === link.href}
                                                aria-haspopup="true"
                                            >
                                                {link.label}
                                                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                                            </button>
                                            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                                <div className="bg-white rounded-xl shadow-medium py-2 min-w-[200px]">
                                                    {link.submenu.map((sublink) => (
                                                        <Link
                                                            key={sublink.href}
                                                            href={sublink.href}
                                                            className="block px-4 py-2 text-secondary-500 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                                                        >
                                                            {sublink.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <Link href={link.href} className="nav-link">
                                            {link.label}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Right side actions */}
                        <div className="flex items-center gap-3 md:gap-4">
                            {/* Phone number - hidden on small screens */}
                            <a
                                href="tel:+918610066503"
                                className="hidden md:flex items-center gap-2 text-secondary-500 hover:text-primary-500 transition-colors"
                                aria-label="Call us at +91 86100 66503"
                            >
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                                    <Phone className="w-5 h-5 text-primary-500" />
                                </div>
                                <span className="hidden xl:block font-medium">+91 86100 66503</span>
                            </a>

                            {/* Appointment Button */}
                            <Link
                                href="/order"
                                className="btn-primary text-sm md:text-base"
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
                    <div className="flex items-center justify-between p-4 border-b border-gray-100">
                        <Link
                            href="/"
                            className="flex items-center gap-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">SA</span>
                            </div>
                            <div>
                                <span className="flex items-center gap-1.5 text-secondary-500 font-heading font-bold text-lg leading-tight">
                                    Sri Ayyanar
                                    <Plus className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                                </span>
                                <span className="block text-primary-500 text-xs font-medium -mt-0.5">
                                    Medical Store
                                </span>
                            </div>
                        </Link>
                        <button
                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                            aria-label="Close menu"
                        >
                            <X className="w-6 h-6 text-secondary-500" />
                        </button>
                    </div>

                    {/* Mobile Menu Links */}
                    <nav className="flex-1 overflow-y-auto py-4" role="navigation">
                        {navLinks.map((link) => (
                            <div key={link.href}>
                                {link.submenu ? (
                                    <>
                                        <button
                                            className="w-full flex items-center justify-between px-6 py-3 text-lg font-medium text-secondary-500 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                                            onClick={() => setOpenSubmenu(openSubmenu === link.href ? null : link.href)}
                                            aria-expanded={openSubmenu === link.href}
                                        >
                                            {link.label}
                                            <ChevronDown className={`w-5 h-5 transition-transform ${openSubmenu === link.href ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openSubmenu === link.href && (
                                            <div className="bg-surface">
                                                {link.submenu.map((sublink) => (
                                                    <Link
                                                        key={sublink.href}
                                                        href={sublink.href}
                                                        className="block px-8 py-3 text-secondary-500 hover:text-primary-500 transition-colors"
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
                                        className="block px-6 py-3 text-lg font-medium text-secondary-500 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Mobile Menu Footer */}
                    <div className="p-4 border-t border-gray-100 pb-safe">
                        <a
                            href="tel:+918610066503"
                            className="flex items-center justify-center gap-2 w-full py-3 mb-3 rounded-xl bg-surface text-secondary-500 font-medium"
                        >
                            <Phone className="w-5 h-5 text-primary-500" />
                            +91 86100 66503
                        </a>
                        <Link
                            href="/order"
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
