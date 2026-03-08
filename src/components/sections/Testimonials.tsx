'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
    {
        id: 1,
        name: 'Anitha Krishnan',
        role: 'Customer',
        image: '/avatar-1.png',
        rating: 5,
        text: 'Amazing service and care! The staff at Sri Ayyanar Medical Store went above and beyond to help me with my medication needs. Highly recommend!',
    },
    {
        id: 2,
        name: 'Suresh Rajan',
        role: 'Regular Customer',
        image: '/avatar-2.png',
        rating: 5,
        text: 'I have been a customer for over 5 years. The quality of medicines and the expertise of the pharmacists is exceptional. Their home delivery is always on time.',
    },
    {
        id: 3,
        name: 'Lakshmi Devi',
        role: 'Customer',
        image: 'https://avatar.iran.liara.run/public/65',
        rating: 5,
        text: 'The pharmacists here are very knowledgeable and caring. They take time to explain everything clearly. The medicine delivery service is also excellent.',
    },
    {
        id: 4,
        name: 'Mohan Kumar',
        role: 'Regular Customer',
        image: 'https://avatar.iran.liara.run/public/43',
        rating: 5,
        text: 'Best medical store in the area! They have all the medicines I need and the staff is always helpful. The 24/7 availability is a lifesaver.',
    },
]

export default function Testimonials() {
    const [isVisible, setIsVisible] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)
    const sectionRef = useRef<HTMLElement>(null)
    const [itemsPerView, setItemsPerView] = useState(1)

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setItemsPerView(3)
            } else if (window.innerWidth >= 768) {
                setItemsPerView(2)
            } else {
                setItemsPerView(1)
            }
        }

        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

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

    const maxIndex = Math.max(0, testimonials.length - itemsPerView)

    const handlePrev = () => {
        setCurrentIndex(prev => Math.max(0, prev - 1))
    }

    const handleNext = () => {
        setCurrentIndex(prev => Math.min(maxIndex, prev + 1))
    }

    return (
        <section ref={sectionRef} className="section bg-surface dark:bg-slate-950 transition-colors duration-300" id="testimonials">
            <div className="container-custom">
                {/* Section header */}
                <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <div className="max-w-xl">
                        <span className="badge-primary mb-4">Testimonials</span>
                        <h2 className="section-heading">
                            Trusted <span className="text-primary-500">Service Stories</span>
                        </h2>
                        <p className="section-subheading">
                            Hear what our customers have to say about their experience with Sri Ayyanar Medical Store.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className="w-12 h-12 rounded-full border-2 border-gray-200 dark:border-slate-800 flex items-center justify-center text-secondary-500 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={currentIndex >= maxIndex}
                            className="w-12 h-12 rounded-full border-2 border-gray-200 dark:border-slate-800 flex items-center justify-center text-secondary-500 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Testimonials carousel */}
                <div className="overflow-hidden">
                    <div
                        className="flex gap-6 transition-transform duration-500 ease-out"
                        style={{
                            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                        }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={testimonial.id}
                                className={`flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                    }`}
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 shadow-soft dark:shadow-none dark:border dark:border-slate-800 h-full transition-colors">
                                    <Quote className="w-10 h-10 text-primary-200 dark:text-primary-900/40 mb-4 transition-colors" />
                                    <p className="text-body text-muted dark:text-gray-400 mb-6 transition-colors">
                                        &ldquo;{testimonial.text}&rdquo;
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="relative w-14 h-14 rounded-full overflow-hidden">
                                            <Image
                                                src={testimonial.image}
                                                alt={testimonial.name}
                                                fill
                                                className="object-cover"
                                                sizes="56px"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-heading font-semibold text-secondary-500 dark:text-white transition-colors">
                                                {testimonial.name}
                                            </h4>
                                            <p className="text-body-sm text-muted dark:text-gray-400 transition-colors">{testimonial.role}</p>
                                        </div>
                                        <div className="flex gap-0.5">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className="w-4 h-4 text-yellow-400 fill-yellow-400"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dots indicator */}
                <div className="flex justify-center gap-2 mt-8">
                    {[...Array(maxIndex + 1)].map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentIndex
                                ? 'bg-primary-500 w-8'
                                : 'bg-gray-300 hover:bg-gray-400'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
