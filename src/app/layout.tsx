import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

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
        description: 'Providing authentic medicines and healthcare essentials since 1995.',
    },
    robots: {
        index: true,
        follow: true,
    },
    viewport: {
        width: 'device-width',
        initialScale: 1,
        maximumScale: 5,
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
            <body className="font-sans antialiased">
                <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-500 focus:text-white focus:rounded-lg">
                    Skip to main content
                </a>
                <Header />
                <main id="main-content">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    )
}
