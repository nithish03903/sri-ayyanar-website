'use client'

import { useEffect, useRef, useState } from 'react'
import {
    Shield,
    Clock,
    HeartPulse,
    Users,
    Truck,
    Award
} from 'lucide-react'

const features = [
    {
        icon: Shield,
        title: 'Quality Medicines',
        description: 'We source only authentic, high-quality medicines from trusted manufacturers.',
    },
    {
        icon: Clock,
        title: '24/7 Availability',
        description: 'Our medical store is open round the clock for your emergency medical needs.',
    },
    {
        icon: HeartPulse,
        title: 'Expert Consultation',
        description: 'Get advice from experienced pharmacists and healthcare professionals.',
    },
    {
        icon: Users,
        title: 'Personalized Care',
        description: 'We understand your unique health needs and provide customized solutions.',
    },
    {
        icon: Truck,
        title: 'Home Delivery',
        description: 'Quick and reliable medicine delivery right to your doorstep.',
    },
    {
        icon: Award,
        title: 'Trusted for 11+ Years',
        description: 'Serving the community with dedication and trust since 2015.',
    },
]

export default function WhyChooseUs() {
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
        <section ref={sectionRef} className="section bg-white dark:bg-slate-900 transition-colors duration-300" id="why-choose-us">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Left - Title */}
                    <div className={`transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
                        <span className="badge-primary mb-4">Why Choose Us</span>
                        <h2 className="text-headline-sm md:text-headline lg:text-headline-lg font-heading font-bold text-secondary-500 dark:text-white mb-6 transition-colors">
                            Why Choose Sri Ayyanar For Your{' '}
                            <span className="text-primary-500">Medical Store Needs?</span>
                        </h2>
                        <p className="section-subheading dark:text-gray-300 opacity-90 max-w-none transition-colors">
                            At Sri Ayyanar Medical Store, we combine quality, expertise, and speed to deliver healthcare essentials that you can trust. Serving Coimbatore since 2015 with unwavering dedication.
                        </p>

                        {/* Experience badge */}
                        <div className="inline-flex items-center gap-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-4 md:p-5 text-white">
                            <div className="text-center">
                                <span className="block text-3xl md:text-4xl font-bold">11+</span>
                                <span className="text-sm opacity-90">Years</span>
                            </div>
                            <div className="w-px h-12 bg-white/30" />
                            <div className="text-sm md:text-base">
                                <p className="font-semibold">Years of Excellence</p>
                                <p className="opacity-90">Trusted by thousands</p>
                            </div>
                        </div>
                    </div>

                    {/* Right - Features grid */}
                    <div className={`grid sm:grid-cols-2 gap-4 md:gap-6 transition-all duration-700 delay-200 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="group p-5 md:p-6 rounded-2xl bg-surface dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 hover:shadow-medium transition-all duration-300"
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-500 flex items-center justify-center mb-4 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-title font-heading font-semibold text-secondary-500 dark:text-white mb-2 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-body-sm text-muted dark:text-gray-400 transition-colors">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
