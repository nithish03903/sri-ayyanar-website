'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, ArrowRight } from 'lucide-react'

const blogs = [
    {
        id: 1,
        title: 'Proper Medicine Storage: Do’s and Don’ts',
        excerpt: 'Learn how to store your medications correctly to maintain their effectiveness and safety.',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?q=80&w=600&auto=format&fit=crop',
        category: 'Medicine Safety',
        author: 'Sr. Pharmacist',
        date: '2024-01-15',
        slug: 'medicine-storage-tips',
    },
    {
        id: 2,
        title: 'Common Vitamin Deficiencies and Supplements',
        excerpt: 'Identify the signs of common vitamin deficiencies and learn which supplements can help.',
        image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=600&auto=format&fit=crop',
        category: 'Wellness',
        author: 'Sr. Pharmacist',
        date: '2024-01-10',
        slug: 'vitamin-supplements-guide',
    },
    {
        id: 3,
        title: 'Digital Prescriptions: The Future of Medical Stores',
        excerpt: 'Discover the benefits of digital prescriptions and how they make medicine ordering easier.',
        image: 'https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=600&auto=format&fit=crop',
        category: 'Innovation',
        author: 'Admin',
        date: '2024-01-05',
        slug: 'digital-prescriptions-future',
    },
]

export default function Blog() {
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

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        })
    }

    return (
        <section ref={sectionRef} className="section bg-white dark:bg-slate-900 transition-colors duration-300" id="blog">
            <div className="container-custom">
                {/* Section header */}
                <div className={`text-center max-w-2xl mx-auto mb-12 md:mb-16 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <span className="badge-primary mb-4">Our Blog</span>
                    <h2 className="section-heading">
                        Our Latest Health{' '}
                        <span className="text-primary-500">Blogs & Articles</span>
                    </h2>
                    <p className="section-subheading mx-auto">
                        Stay informed with the latest pharmaceutical advice, health tips, and wellness articles from our medical store team.
                    </p>
                </div>

                {/* Blog grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {blogs.map((post, index) => (
                        <article
                            key={post.id}
                            className={`blog-card transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                }`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <Link href={`/blog/${post.slug}`} className="block">
                                <div className="blog-image">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="badge-primary">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-5 md:p-6 bg-white dark:bg-slate-800 transition-colors">
                                    <div className="flex items-center gap-4 text-body-sm text-muted mb-3">
                                        <span className="flex items-center gap-1.5 transition-colors">
                                            <User className="w-4 h-4" />
                                            {post.author}
                                        </span>
                                        <span className="flex items-center gap-1.5 transition-colors">
                                            <Calendar className="w-4 h-4" />
                                            {formatDate(post.date)}
                                        </span>
                                    </div>
                                    <h3 className="text-title font-heading font-semibold text-secondary-500 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-body-sm text-muted dark:text-gray-400 line-clamp-2 mb-4 transition-colors">
                                        {post.excerpt}
                                    </p>
                                    <span className="inline-flex items-center gap-2 text-primary-500 font-medium group-hover:gap-3 transition-all">
                                        Read More
                                        <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            </Link>
                        </article>
                    ))}
                </div>

                {/* View all button */}
                <div className={`text-center mt-10 transition-all duration-700 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <Link href="/blog" className="btn-outline dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-500 dark:hover:text-white transition-all">
                        View All Articles
                    </Link>
                </div>
            </div>
        </section>
    )
}
