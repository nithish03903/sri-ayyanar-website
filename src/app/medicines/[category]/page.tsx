import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Suspense } from 'react'
import MedicineList from '@/components/sections/MedicineList'
import { MedicineRowSkeleton } from '@/components/ui/SkeletonLoader'

interface CategoryPageProps {
    params: {
        category: string
    }
}

export function generateStaticParams() {
    return [
        { category: 'otc' },
        { category: 'prescription' },
        { category: 'supplements' },
        { category: 'baby-care' },
        { category: 'devices' },
        { category: 'personal-care' },
    ]
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const categoryName = params.category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')

    return {
        title: `${categoryName} | Sri Ayyanar Medical Store`,
        description: `Browse our complete list of ${categoryName} available at Sri Ayyanar Medical Store.`,
    }
}

export default function CategoryPage({ params }: CategoryPageProps) {
    // Map URL slug back to actual category name
    const categoryMap: Record<string, string> = {
        'otc': 'OTC Medicines',
        'prescription': 'Prescription Drugs',
        'supplements': 'Wellness & Supplements',
        'baby-care': 'Baby & Mother Care',
        'devices': 'Healthcare Devices',
        'personal-care': 'Personal Care'
    }

    const actualCategory = categoryMap[params.category] || params.category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')

    return (
        <main className="min-h-screen pt-28 pb-20">
            <div className="container-custom">
                {/* Header */}
                <div className="mb-12">
                    <Link
                        href="/medicines"
                        className="inline-flex items-center gap-2 text-primary-500 font-medium hover:gap-3 transition-all mb-6"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back to Categories
                    </Link>
                    <h1 className="text-4xl font-heading font-bold text-secondary-500 mb-4">{actualCategory}</h1>
                    <p className="text-muted max-w-2xl">
                        Viewing all products in <span className="font-semibold text-primary-500">{actualCategory}</span>.
                        Each product is ethically sourced and verified for your safety.
                    </p>
                </div>

                {/* Medicine List Filtered by Category */}
                <Suspense fallback={
                    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-soft p-6">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <MedicineRowSkeleton key={i} />
                        ))}
                    </div>
                }>
                    <MedicineList initialCategory={actualCategory} />
                </Suspense>
            </div>
        </main>
    )
}
