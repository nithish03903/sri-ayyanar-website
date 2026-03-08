import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, Award, Users, Heart, ArrowRight } from 'lucide-react'
import Stats from '@/components/sections/Stats'
import QuickOrder from '@/components/sections/QuickOrder'

export const metadata: Metadata = {
    title: 'About Us | Sri Ayyanar Medical Store',
    description: 'Sri Ayyanar Medical Store in Coimbatore provides authentic medicines, healthcare essentials, and professional pharmaceutical care since 2015.',
}

const milestones = [
    { year: '2015', title: 'Founded', description: 'Started as a small community medical store in Coimbatore with a mission to provide authentic medicines.' },
    { year: '2005', title: 'Expansion', description: 'Expanded our medicine range to include rare life-saving drugs and specialty medicines.' },
    { year: '2012', title: 'Digitalization', description: 'Implemented a modern inventory system for better medicine management and tracking.' },
    { year: '2018', title: 'Home Delivery', description: 'Launched dedicated home delivery services across Coimbatore for patient convenience.' },
    { year: '2024', title: 'Today', description: 'Serving 10,000+ happy customers with a committed team of licensed pharmacists.' },
]

const values = [
    {
        icon: Heart,
        title: 'Authenticity',
        description: 'We guarantee 100% genuine medicines sourced directly from authorized distributors.',
    },
    {
        icon: Award,
        title: 'Professionalism',
        description: 'Guided by licensed pharmacists to ensure safe and correct medicine usage.',
    },
    {
        icon: Users,
        title: 'Patient First',
        description: 'We prioritize your health needs with personalized care and timely delivery.',
    },
    {
        icon: CheckCircle,
        title: 'Integrity',
        description: 'Transparent pricing and ethical pharmaceutical practices are our core pillars.',
    },
]

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-28 pb-16 md:pt-32 md:pb-20 bg-surface dark:bg-slate-950 transition-colors duration-300">
                <div className="container-custom">
                    <div className="max-w-3xl">
                        <span className="badge-primary mb-4">About Us</span>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold text-secondary-500 dark:text-white mb-6 transition-colors">
                            Your Trusted <span className="text-primary-500">Medical Store Partner</span> Since 2015
                        </h1>
                        <p className="text-lg text-muted dark:text-gray-400 mb-8 transition-colors">
                            For over a decade, Sri Ayyanar Medical Store has been a cornerstone of healthcare in Coimbatore. We are dedicated to providing authentic medicines, quality healthcare products, and expert pharmaceutical guidance to our community.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/order" className="btn-primary">
                                Order Medicines
                            </Link>
                            <Link href="/contact" className="btn-outline">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="section">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-strong">
                                <Image
                                    src="https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=800&auto=format&fit=crop"
                                    alt="Sri Ayyanar Pharmacy facility"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white p-6 rounded-2xl shadow-strong">
                                <span className="block text-4xl font-bold">29+</span>
                                <span className="text-sm opacity-90">Years of Service</span>
                            </div>
                        </div>
                        <div>
                            <span className="badge-primary mb-4">Our Story</span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-500 dark:text-white mb-6 transition-colors">
                                A Legacy of Excellence in Pharmaceutical Care
                            </h2>
                            <p className="text-body text-muted mb-4">
                                Sri Ayyanar Pharmacy was founded with a clear purpose: to bridge the gap between quality healthcare and the people who need it. What began as a humble neighborhood chemist has evolved into a state-of-the-art pharmacy trusted by thousands.
                            </p>
                            <p className="text-body text-muted mb-6">
                                Our journey is defined by our commitment to authenticity and patient safety. We maintain rigorous standards in medicine storage and dispensing, ensuring that every product reaching you is of the highest quality.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {['100% Genuine Medicines', 'Expert Pharmacists', 'Temperature Controlled', 'Fast Home Delivery'].map((item) => (
                                    <div key={item} className="flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5 text-primary-500" />
                                        <span className="text-secondary-500 dark:text-gray-300 font-medium transition-colors">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <Stats />

            {/* Values */}
            <section className="section">
                <div className="container-custom">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="badge-primary mb-4">Our Values</span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-500">
                            What We <span className="text-primary-500">Stand For</span>
                        </h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value) => (
                            <div key={value.title} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-soft dark:shadow-none hover:shadow-medium transition-all text-center">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center transition-colors">
                                    <value.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-heading font-semibold text-secondary-500 dark:text-white mb-2 transition-colors">
                                    {value.title}
                                </h3>
                                <p className="text-sm text-muted">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section bg-surface">
                <div className="container-custom">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="badge-primary mb-4">Our Journey</span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-500 dark:text-white transition-colors">
                            Milestones in Our <span className="text-primary-500">Growth</span>
                        </h2>
                    </div>
                    <div className="max-w-3xl mx-auto">
                        {milestones.map((milestone, index) => (
                            <div key={milestone.year} className="flex gap-4 md:gap-8 mb-8 last:mb-0">
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold text-sm">
                                        {milestone.year}
                                    </div>
                                    {index < milestones.length - 1 && (
                                        <div className="w-0.5 flex-1 bg-primary-200 my-2" />
                                    )}
                                </div>
                                <div className="pb-8">
                                    <h3 className="text-xl font-heading font-semibold text-secondary-500 dark:text-white mb-1 transition-colors">
                                        {milestone.title}
                                    </h3>
                                    <p className="text-sm text-muted">{milestone.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Order Form */}
            <QuickOrder />
        </>
    )
}
