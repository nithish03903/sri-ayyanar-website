'use client'

import { motion } from 'framer-motion'

interface SkeletonProps {
    className?: string
}

export default function Skeleton({ className = "" }: SkeletonProps) {
    return (
        <div className={`relative overflow-hidden bg-gray-200 dark:bg-slate-800 rounded-lg ${className}`}>
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent"
                animate={{
                    x: ['-100%', '100%'],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear",
                }}
            />
        </div>
    )
}

export function MedicineCardSkeleton() {
    return (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-soft">
            <Skeleton className="w-14 h-14 rounded-2xl mb-5" />
            <Skeleton className="h-6 w-3/4 mb-3" />
            <Skeleton className="h-4 w-full mb-4" />
            <div className="flex gap-2 mb-5">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
            </div>
            <Skeleton className="h-6 w-1/2" />
        </div>
    )
}

export function MedicineRowSkeleton() {
    return (
        <tr className="border-b border-gray-50 dark:border-slate-800/50">
            <td className="px-6 py-4">
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-3 w-20" />
                </div>
            </td>
            <td className="px-6 py-4">
                <Skeleton className="h-4 w-24" />
            </td>
            <td className="px-6 py-4">
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-3 w-12" />
                </div>
            </td>
            <td className="px-6 py-4">
                <Skeleton className="h-5 w-12" />
            </td>
            <td className="px-6 py-4">
                <Skeleton className="h-5 w-20" />
            </td>
            <td className="px-6 py-4 text-center">
                <Skeleton className="h-10 w-28 mx-auto rounded-xl" />
            </td>
        </tr>
    )
}
