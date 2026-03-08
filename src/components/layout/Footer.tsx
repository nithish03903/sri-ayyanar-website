import Link from 'next/link'
import Image from 'next/image'
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    ArrowRight,
    Heart,
    Plus
} from 'lucide-react'

const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/medicines', label: 'Medicines' },
    { href: '/blog', label: 'Health Blog' },
    { href: '/contact', label: 'Contact' },
]

const services = [
    { href: '/medicines/prescription', label: 'Prescription Drugs' },
    { href: '/medicines/otc', label: 'OTC Medicines' },
    { href: '/medicines/personal-care', label: 'Personal Care' },
    { href: '/medicines/devices', label: 'Healthcare Devices' },
    { href: '/medicines', label: 'Home Delivery' },
]

const socialLinks = [
    { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
    { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
    { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
    { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
]

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-secondary-500 dark:bg-slate-950 text-white transition-colors duration-500" role="contentinfo">
            {/* Main Footer */}
            <div className="container-custom py-12 md:py-16 lg:py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Company Info */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-2 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-1 shadow-sm overflow-hidden relative">
                                <Image 
                                    src="/logo-medical.png" 
                                    alt="Sri Ayyanar Logo" 
                                    width={48} 
                                    height={48} 
                                    className="object-contain"
                                />
                            </div>
                            <div>
                                <span className="flex items-center gap-1.5 text-white font-heading font-bold text-xl md:text-2xl leading-tight">
                                    Sri Ayyanar
                                </span>
                                <span className="block text-primary-400 text-sm font-medium -mt-1">
                                    Medical Store
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-400 dark:text-gray-500 mb-8 max-w-xs transition-colors">
                            Your trusted neighborhood medical store since 2015. Providing quality medicines and healthcare essentials with professional care.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-primary-500 hover:scale-110 transition-all duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-heading font-semibold mb-4 md:mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2 text-gray-300 hover:text-primary-400 transition-colors"
                                    >
                                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-heading font-semibold mb-4 md:mb-6">Our Services</h3>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service.href}>
                                    <Link
                                        href={service.href}
                                        className="group flex items-center gap-2 text-gray-300 hover:text-primary-400 transition-colors"
                                    >
                                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                        <span>{service.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-heading font-semibold mb-4 md:mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="tel:+918610066503"
                                    className="flex items-start gap-3 text-gray-300 hover:text-primary-400 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-5 h-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-gray-400">Phone</span>
                                        <span className="font-medium">+91 86100 66503</span>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:nithish03903@gmail.com"
                                    className="flex items-start gap-3 text-gray-300 hover:text-primary-400 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-5 h-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-gray-400">Email</span>
                                        <span className="font-medium">nithish03903@gmail.com</span>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <div className="flex items-start gap-3 text-gray-300">
                                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-gray-400">Address</span>
                                        <span className="font-medium">1A, Thillai Nagar, Rathinapuri, Coimbatore - 641027</span>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className="flex items-start gap-3 text-gray-300">
                                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Clock className="w-5 h-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-gray-400">Working Hours</span>
                                        <span className="font-medium">Mon - Sat: 8:00 AM - 10:00 PM</span>
                                        <span className="block text-sm">Sunday: 9:00 AM - 6:00 PM</span>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="container-custom py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-400 dark:text-gray-500 text-sm text-center md:text-left transition-colors">
                            © {currentYear} Sri Ayyanar Medical Store. All rights reserved.
                        </p>
                        <p className="text-gray-400 text-sm flex items-center gap-1">
                            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for your health
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                            <Link href="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
