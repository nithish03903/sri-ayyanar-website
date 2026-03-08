'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Play, ArrowRight, CheckCircle, Phone } from 'lucide-react'

export default function Hero() {
    const statsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                    }
                })
            },
            { threshold: 0.1 }
        )

        const elements = document.querySelectorAll('.animate-on-scroll')
        elements.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return (
        <section className="relative min-h-screen flex items-center pt-20 pb-10 md:pt-24 lg:pt-28 overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 -z-10 transition-colors duration-300">
                <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900/20 dark:to-transparent rounded-full blur-3xl opacity-60 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-primary-50 to-transparent dark:from-slate-900/50 dark:to-transparent rounded-full blur-3xl opacity-40 -translate-x-1/2" />
            </div>

            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Content */}
                    <div className="order-2 lg:order-1">
                        <div className="animate-on-scroll" style={{ transitionDelay: '0.1s' }}>
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500 text-white font-bold text-sm mb-4 shadow-lg shadow-primary-500/30">
                                Your Health, Our Priority
                            </span>
                        </div>

                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium text-sm mb-6 transition-colors">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                                </span>
                                Trusted Medical Store Since 2015
                            </div>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary-500 dark:text-white leading-tight mb-6 transition-colors">
                                Your Trusted <span className="text-primary-500">Medical Store</span> Partner For Life
                            </h1>
                            <p className="text-lg md:text-xl text-muted dark:text-gray-400 mb-10 leading-relaxed max-w-2xl transition-colors">
                                Providing authentic medicines, healthcare essentials, and professional pharmaceutical care right at your doorstep.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <Link href="/order" className="btn-primary w-full sm:w-auto text-lg py-4 px-8">
                                    Order Medicines
                                </Link>
                                <a href="tel:+918610066503" className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 dark:text-white font-semibold shadow-soft dark:shadow-none hover:shadow-medium transition-all group border border-gray-100 dark:border-slate-800">
                                    <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                                        <Phone className="w-5 h-5 text-primary-500 group-hover:text-white" />
                                    </div>
                                    +91 86100 66503
                                </a>
                            </div>

                            {/* Quick info */}
                            <div className="animate-on-scroll flex flex-wrap gap-6 mt-8" style={{ transitionDelay: '0.5s' }}>
                                <div className="flex items-center gap-2 text-secondary-500 dark:text-gray-300">
                                    <CheckCircle className="w-5 h-5 text-primary-500" />
                                    <span className="text-body-sm font-medium">24/7 Support</span>
                                </div>
                                <div className="flex items-center gap-2 text-secondary-500 dark:text-gray-300">
                                    <CheckCircle className="w-5 h-5 text-primary-500" />
                                    <span className="text-body-sm font-medium">Expert Pharmacists</span>
                                </div>
                                <div className="flex items-center gap-2 text-secondary-500 dark:text-gray-300">
                                    <CheckCircle className="w-5 h-5 text-primary-500" />
                                    <span className="text-body-sm font-medium">Quality Medicines</span>
                                </div>
                            </div>

                            {/* Contact info shortcut */}
                            <div className="animate-on-scroll mt-8 flex items-center gap-3 text-muted" style={{ transitionDelay: '0.6s' }}>
                                <span className="text-body-sm">Have a Question?</span>
                                <a href="mailto:nithish03903@gmail.com" className="text-primary-500 font-medium hover:underline">
                                    nithish03903@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Hero Image */}
                    <div className="order-1 lg:order-2 relative">
                        <div className="animate-on-scroll relative" style={{ transitionDelay: '0.3s' }}>
                            <div className="relative aspect-[4/5] md:aspect-square max-w-md mx-auto lg:max-w-none">
                                {/* Background shape */}
                                <div className="absolute inset-4 md:inset-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-[2rem] md:rounded-[3rem] rotate-3" />

                                {/* Pharmacist image */}
                                <div className="relative z-10 h-full w-full flex items-center justify-center">
                                    <Image
                                        src="/hero-medical-new.png"
                                        alt="Modern Medical Store Animation"
                                        fill
                                        className="object-contain rounded-[2rem] md:rounded-[3rem]"
                                        priority
                                    />
                                </div>

                                {/* Floating stat card */}
                                <div className="absolute -right-4 top-1/4 md:right-0 z-20 bg-white dark:bg-slate-900 rounded-2xl shadow-strong dark:shadow-none dark:border dark:border-slate-800 p-4 md:p-5 animate-float transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="relative w-16 h-16 md:w-20 md:h-20">
                                            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                                <circle
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="8"
                                                    className="text-gray-200 dark:text-slate-800"
                                                />
                                                <circle
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    fill="none"
                                                    stroke="url(#gradient)"
                                                    strokeWidth="8"
                                                    strokeLinecap="round"
                                                    strokeDasharray="251.2"
                                                    strokeDashoffset="15.1"
                                                    className="transition-all duration-1000"
                                                />
                                                <defs>
                                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                        <stop offset="0%" stopColor="#00AFC3" />
                                                        <stop offset="100%" stopColor="#008c9c" />
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className="text-lg md:text-xl font-bold text-primary-500">94%</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm md:text-base font-semibold text-secondary-500 dark:text-white">Fast Home</p>
                                            <p className="text-xs md:text-sm text-muted dark:text-gray-400">Delivery Rate</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Years experience badge */}
                                <div className="absolute -left-4 bottom-1/4 md:left-0 z-20 bg-secondary-500 text-white rounded-2xl shadow-strong p-4 md:p-5 animate-float" style={{ animationDelay: '1s' }}>
                                    <div className="text-center">
                                        <span className="block text-2xl md:text-3xl font-bold">11+</span>
                                        <span className="block text-xs md:text-sm opacity-80">Years Trust</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
