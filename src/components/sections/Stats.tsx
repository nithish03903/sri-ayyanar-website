'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
    {
        value: 10000,
        suffix: '+',
        label: 'Happy Customers',
        prefix: '',
    },
    {
        value: 5000,
        suffix: '+',
        label: 'Medicines in Stock',
        prefix: '',
    },
    {
        value: 11,
        suffix: '',
        label: 'Years of Trust',
        prefix: '',
    },
    {
        value: 94,
        suffix: '%',
        label: 'Fast Home Delivery',
        prefix: '',
    },
]

function useCountUp(end: number, duration: number = 2000, start: boolean = false) {
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!start) return

        let startTime: number | null = null
        let animationFrame: number

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4)
            setCount(Math.floor(easeOutQuart * end))

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate)
            }
        }

        animationFrame = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animationFrame)
    }, [end, duration, start])

    return count
}

function StatItem({ value, suffix, prefix, label, isVisible, index }: {
    value: number
    suffix: string
    prefix: string
    label: string
    isVisible: boolean
    index: number
}) {
    const count = useCountUp(value, 2000, isVisible)

    return (
        <div
            className={`stat-card transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
            style={{ transitionDelay: `${index * 150}ms` }}
        >
            <div className="stat-number">
                {prefix}{count.toLocaleString()}{suffix}
            </div>
            <p className="stat-label">{label}</p>
        </div>
    )
}

export default function Stats() {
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
            { threshold: 0.3 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="py-12 md:py-16 bg-gradient-to-r from-secondary-500 via-secondary-600 to-secondary-500 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 relative overflow-hidden transition-colors duration-500"
        >
            {/* Decorative elements */}
            <div className="absolute inset-0 opacity-10 dark:opacity-20">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-400 rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {stats.map((stat, index) => (
                        <StatItem
                            key={stat.label}
                            value={stat.value}
                            suffix={stat.suffix}
                            prefix={stat.prefix}
                            label={stat.label}
                            isVisible={isVisible}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
