'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
    Heart,
    Stethoscope,
    Eye,
    Brain,
    Bone,
    Pill,
    Baby,
    Activity,
    ArrowRight
} from 'lucide-react'

const services = [
    {
        icon: Pill,
        title: 'Prescription Drugs',
        description: 'Authentic prescription medicines verified by our licensed pharmacists.',
        info: 'Verified',
        link: '/medicines/prescription',
    },
    {
        icon: Heart,
        title: 'OTC Medicines',
        description: 'Quality over-the-counter medicines for common health needs.',
        info: 'Quality',
        link: '/medicines/otc',
    },
    {
        icon: Activity,
        title: 'Personal Care',
        description: 'Wellness and personal hygiene products from leading brands.',
        info: 'Top Brands',
        link: '/medicines/personal-care',
    },
    {
        icon: Stethoscope,
        title: 'Health Devices',
        description: 'Blood pressure monitors, glucometers, and other medical devices.',
        info: 'Accurate',
        link: '/medicines/devices',
    },
    {
        icon: Baby,
        title: 'Baby Care',
        description: 'Specialized nutritional and hygiene products for your little ones.',
        info: 'Safe',
        link: '/medicines/baby-care',
    },
    {
        icon: Bone,
        title: 'Supplements',
        description: 'Vitamins, minerals, and health supplements for daily wellness.',
        info: 'Natural',
        link: '/medicines/supplements',
    },
    {
        icon: Activity,
        title: 'Home Delivery',
        description: 'Fast and reliable medicine delivery to your home in Coimbatore.',
        info: 'Fast',
        link: '/services/home-delivery',
    },
    {
        icon: Pill,
        title: 'Refill Reminder',
        description: 'Never miss a dose with our automated medicine refill reminders.',
        info: 'Free',
        link: '/services/refills',
    },
]

export default function Services() {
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
        <section ref={sectionRef} className="section dark:bg-slate-900 transition-colors duration-300" id="services">
            <div className="container-custom">
                {/* Section header */}
                <div className={`text-center max-w-2xl mx-auto mb-12 md:mb-16 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <span className="badge-primary mb-4">Our Medical Store</span>
                    <h2 className="section-heading">
                        Healthcare Essentials Delivered
                        <br />
                        <span className="text-primary-500">Explore Our Wide Range</span>
                    </h2>
                    <p className="section-subheading mx-auto">
                        We provide authentic medicines and wellness products with professional consultation and home delivery.
                    </p>
                </div>

                {/* Services grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <Link
                            key={service.title}
                            href={service.link}
                            className={`service-card transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                }`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="service-icon">
                                <service.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-title font-heading font-semibold text-secondary-500 dark:text-white mb-2 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-body-sm text-muted dark:text-gray-400 mb-4 line-clamp-3 transition-colors">
                                {service.description}
                            </p>
                            <div className="flex items-center justify-center gap-2 text-primary-500 font-medium">
                                <span className="text-body-sm">{service.info}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View all services button */}
                <div className={`text-center mt-10 md:mt-12 transition-all duration-700 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <Link href="/medicines" className="btn-outline group">
                        Explore All Categories
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
