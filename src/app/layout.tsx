import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { Suspense } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-poppins',
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Sri Ayyanar Medical Store | Your Trusted Neighborhood Medical Store',
    description: 'Sri Ayyanar Medical Store in Coimbatore provides authentic medicines, healthcare essentials, and professional pharmaceutical care since 2015.',
    keywords: ['pharmacy', 'medical store', 'medicines coimbatore', 'home delivery medicines', 'healthcare essentials', 'Sri Ayyanar'],
    authors: [{ name: 'Sri Ayyanar Medical Store' }],
    openGraph: {
        title: 'Sri Ayyanar Medical Store | Your Trusted Neighborhood Medical Store',
        description: 'Quality medicines and professional pharmaceutical care at Sri Ayyanar Medical Store.',
        type: 'website',
        locale: 'en_US',
        siteName: 'Sri Ayyanar Medical Store',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sri Ayyanar Medical Store',
        description: 'Providing authentic medicines and healthcare essentials since 2015.',
    },
    robots: {
        index: true,
        follow: true,
    },
}

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
}

import { CartProvider } from '@/context/CartContext'
import { Providers } from '@/components/Providers'
import { AuthProvider } from '@/context/AuthContext'

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
            <body className="font-sans antialiased text-secondary-500 dark:text-gray-100 bg-background dark:bg-slate-950 transition-colors duration-300">
                <Providers>
                    <CartProvider>
                        <AuthProvider>
                        <script
                            type="application/ld+json"
                            dangerouslySetInnerHTML={{
                                __html: JSON.stringify({
                                    "@context": "https://schema.org",
                                    "@type": "Pharmacy",
                                    "name": "Sri Ayyanar Medical Store",
                                    "image": "https://sriayyanarmedical.shop/logo-medical.png",
                                    "@id": "https://sriayyanarmedical.shop",
                                    "url": "https://sriayyanarmedical.shop",
                                    "telephone": "+918610066503",
                                    "address": {
                                        "@type": "PostalAddress",
                                        "streetAddress": "1A, Thillai Nagar, Rathinapuri",
                                        "addressLocality": "Coimbatore",
                                        "postalCode": "641027",
                                        "addressCountry": "IN"
                                    },
                                    "geo": {
                                        "@type": "GeoCoordinates",
                                        "latitude": 11.0167,
                                        "longitude": 76.9620
                                    },
                                    "openingHoursSpecification": [
                                        {
                                            "@type": "OpeningHoursSpecification",
                                            "dayOfWeek": [
                                                "Monday",
                                                "Tuesday",
                                                "Wednesday",
                                                "Thursday",
                                                "Friday",
                                                "Saturday"
                                            ],
                                            "opens": "08:00",
                                            "closes": "22:00"
                                        },
                                        {
                                            "@type": "OpeningHoursSpecification",
                                            "dayOfWeek": "Sunday",
                                            "opens": "09:00",
                                            "closes": "18:00"
                                        }
                                    ],
                                    "sameAs": [
                                        "https://facebook.com/sriayyanarmedical",
                                        "https://instagram.com/sriayyanarmedical"
                                    ]
                                })
                            }}
                        />
                        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-500 focus:text-white focus:rounded-lg">
                            Skip to main content
                        </a>
                        <Suspense fallback={<div className="h-20" />}>
                            <Header />
                        </Suspense>
                        <main id="main-content">
                            <PageTransition>
                                {children}
                            </PageTransition>
                        </main>
                        <Footer />
                        </AuthProvider>
                    </CartProvider>
                </Providers>
            </body>
        </html>
    )
}
