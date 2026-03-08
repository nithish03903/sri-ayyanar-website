import { Metadata } from 'next'
import Link from 'next/link'
import {
    Heart,
    Pill,
    Baby,
    Activity,
    Truck,
    ClipboardCheck,
    ArrowRight,
    ShoppingBag,
    FlaskConical,
    Thermometer,
    Zap
} from 'lucide-react'
import QuickOrder from '@/components/sections/QuickOrder'
import MedicineList from '@/components/sections/MedicineList'
import { Suspense } from 'react'
import { MedicineRowSkeleton } from '@/components/ui/SkeletonLoader'

export const metadata: Metadata = {
    title: 'Our Medicines & Services | Sri Ayyanar Medical Store',
    description: 'Explore our wide range of authentic medicines, healthcare essentials, and professional pharmaceutical services at Sri Ayyanar Medical Store.',
}

const categories = [
    {
        icon: Pill,
        title: 'Prescription Drugs',
        description: 'Authentic prescription medicines verified by our licensed pharmacists. We ensure proper storage and handling.',
        features: ['Cardiac Care', 'Diabetic Medicines', 'Antibiotics', 'Specialty Drugs'],
        link: '/medicines/prescription',
    },
    {
        icon: ShoppingBag,
        title: 'OTC Medicines',
        description: 'Quality over-the-counter medications for common health concerns like fever, cold, and pain relief.',
        features: ['Pain Relief', 'Cold & Cough', 'Digestive Health', 'Allergy Care'],
        link: '/medicines/otc',
    },
    {
        icon: Zap,
        title: 'Wellness & Supplements',
        description: 'Boost your health with our range of vitamins, minerals, and natural health supplements.',
        features: ['Multivitamins', 'Immunity Boosters', 'Protein Powders', 'Herbal Care'],
        link: '/medicines/supplements',
    },
    {
        icon: Baby,
        title: 'Baby & Mother Care',
        description: 'Specialized products for infants and mothers, including nutritional supplements and hygiene essentials.',
        features: ['Baby Food', 'Diapers & Wipes', 'Skincare', 'Maternity Care'],
        link: '/medicines/baby-care',
    },
    {
        icon: Thermometer,
        title: 'Healthcare Devices',
        description: 'Reliable medical devices for home health monitoring and daily wellness tracking.',
        features: ['BP Monitors', 'Glucometers', 'Thermometers', 'Nebulizers'],
        link: '/medicines/devices',
    },
    {
        icon: Heart,
        title: 'Personal Care',
        description: 'Wide selection of skincare, haircare, and personal hygiene products from leading brands.',
        features: ['Skincare', 'Haircare', 'Oral Hygiene', 'Sanitizers'],
        link: '/medicines/personal-care',
    },
]

const services = [
    {
        icon: Truck,
        title: 'Express Home Delivery',
        description: 'Get your medicines delivered directly to your doorstep in Coimbatore within hours.',
        features: ['Fast Delivery', 'Safe Packaging', 'Contactless', 'Order Tracking'],
        link: '/services/delivery',
    },
    {
        icon: FlaskConical,
        title: 'Refill Reminders',
        description: 'Never miss a dose with our automated refill reminder service for chronic medications.',
        features: ['Auto Reminders', 'One-Tap Refill', 'Monthly Cycles', 'Pharmacist Check'],
        link: '/services/refills',
    },
    {
        icon: ClipboardCheck,
        title: 'Prescription Management',
        description: 'Securely store and manage your prescriptions for easy future access and ordering.',
        features: ['Digital Storage', 'Easy Ordering', 'Prescription History', 'Expert Verification'],
        link: '/services/prescription-care',
    },
]

export default function MedicinesPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-28 pb-16 md:pt-32 md:pb-20 bg-surface dark:bg-slate-950 transition-colors duration-300">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto text-center">
                        <span className="badge-primary mb-4">Our Catalog</span>
                        <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary-500 dark:text-white mb-6 transition-colors">
                            Authentic <span className="text-primary-500">Medicines</span> & Wellness
                        </h1>
                        <p className="text-lg text-muted">
                            Explore our comprehensive range of pharmaceutical products and specialized services designed for your health and convenience.
                        </p>
                    </div>
                </div>
            </section>

            {/* Medicine Categories */}
            <section className="section">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-heading font-bold text-secondary-500 dark:text-white mb-4 transition-colors">Medicine Categories</h2>
                        <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full" />
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {categories.map((category) => (
                            <div key={category.title} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-soft dark:shadow-none hover:shadow-medium transition-all group">
                                <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center mb-5 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                    <category.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-heading font-semibold text-secondary-500 dark:text-white mb-3 transition-colors">
                                    {category.title}
                                </h3>
                                <p className="text-sm text-muted mb-4">
                                    {category.description}
                                </p>
                                <ul className="flex flex-wrap gap-2 mb-5">
                                    {category.features.map((feature) => (
                                        <li key={feature} className="px-3 py-1 rounded-full bg-surface dark:bg-slate-800 text-xs font-medium text-secondary-500 dark:text-gray-300 transition-colors">
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href={category.link}
                                    className="inline-flex items-center gap-2 text-primary-500 font-medium group-hover:gap-3 transition-all"
                                >
                                    Explore Products
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Medicine Inventory Table */}
            <section className="pb-20">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <span className="badge-primary mb-4">Inventory</span>
                        <h2 className="text-3xl font-heading font-bold text-secondary-500 dark:text-white mb-4 transition-colors">Complete Medicine List</h2>
                        <p className="text-muted max-w-2xl mx-auto">
                            Browse through our extensive collection of medicines. Use the search and filter tools to find exactly what you need.
                        </p>
                    </div>
                    <Suspense fallback={
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-soft p-6">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <MedicineRowSkeleton key={i} />
                            ))}
                        </div>
                    }>
                        <MedicineList />
                    </Suspense>
                </div>
            </section>

            {/* Services */}
            <section className="section bg-surface dark:bg-slate-950 transition-colors duration-300">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-heading font-bold text-secondary-500 dark:text-white mb-4 transition-colors">Our Services</h2>
                        <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full" />
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <div key={service.title} className="text-center p-6">
                                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-lg shadow-primary-500/20">
                                    <service.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-heading font-semibold text-secondary-500 dark:text-white mb-3 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-muted mb-4">
                                    {service.description}
                                </p>
                                <Link
                                    href={service.link}
                                    className="text-primary-500 font-semibold hover:underline"
                                >
                                    Learn More
                                </Link>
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
