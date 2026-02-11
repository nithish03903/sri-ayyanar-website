'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Phone } from 'lucide-react'

const features = [
    'Authentic Medicines',
    'Professional Pharmacists',
    'Temperature Controlled Storage',
    'Free Home Delivery',
    'Quick Refill System',
    'Healthcare Consultation',
]

export default function About() {
    const [isVisible, setIsVisible] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true)
                    }
                })
            },
            { threshold: 0.1 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <section ref={sectionRef} className="section bg-surface overflow-hidden" id="about">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Left - Image */}
                    <div className={`relative transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
                        <div className="relative">
                            {/* Main image */}
                            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-strong">
                                <Image
                                    src="https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=1000&auto=format&fit=crop"
                                    alt="Professional medical store interior at Sri Ayyanar Medical Store"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>

                            {/* Floating accent image */}
                            <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden shadow-strong border-4 border-white z-10">
                                <Image
                                    src="https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?q=80&w=400&auto=format&fit=crop"
                                    alt="Pharmacist checking medicines"
                                    fill
                                    className="object-cover"
                                    sizes="200px"
                                />
                            </div>

                            {/* Decorative element */}
                            <div className="absolute -top-4 -left-4 w-24 h-24 md:w-32 md:h-32 bg-primary-500/10 rounded-2xl -z-10" />
                        </div>

                        {/* Video call support badge */}
                        <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-white rounded-xl shadow-medium p-3 md:p-4 flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                                <span className="text-xl">🎥</span>
                            </div>
                            <div className="hidden sm:block">
                                <p className="font-semibold text-secondary-500 text-sm">Pharmacist Consultation</p>
                                <p className="text-xs text-muted">Available via WhatsApp</p>
                            </div>
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div className={`transition-all duration-700 delay-200 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                        <span className="badge-primary mb-4">About Us</span>

                        <h2 className="text-headline-sm md:text-headline lg:text-headline-lg font-heading font-bold text-secondary-500 mb-4 md:mb-6">
                            Professional Pharmaceutical{' '}
                            <span className="text-primary-500">Care For You</span>
                        </h2>

                        <p className="text-body md:text-body-lg text-muted mb-6 md:mb-8">
                            Since 2015, Sri Ayyanar Medical Store has been a trusted name in Coimbatore for authentic medicines and healthcare essentials. Our modern medical store is designed to provide you with the best pharmaceutical care, featuring temperature-controlled storage and expert guidance from licensed pharmacists.
                        </p>

                        {/* Features grid */}
                        <div className="grid sm:grid-cols-2 gap-3 mb-8">
                            {features.map((feature, index) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3"
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                                    <span className="text-body-sm md:text-body text-secondary-500">{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA buttons */}
                        <div className="flex flex-wrap gap-4 mb-8">
                            <Link href="/about" className="btn-primary group">
                                About Us
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <a href="tel:+918610066503" className="btn-outline group">
                                <Phone className="w-5 h-5" />
                                +91 86100 66503
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
