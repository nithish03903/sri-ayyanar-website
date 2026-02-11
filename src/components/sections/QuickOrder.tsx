'use client'

import { useState, useEffect, useRef } from 'react'
import { Phone, Mail, Activity, User, Check, AlertCircle } from 'lucide-react'

export default function QuickOrder() {
    const [isVisible, setIsVisible] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus('idle')

        try {
            const response = await fetch('/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (response.ok) {
                setSubmitStatus('success')
                setFormData({ name: '', email: '', phone: '', message: '' })
            } else {
                setSubmitStatus('error')
            }
        } catch (error) {
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
            setTimeout(() => {
                setSubmitStatus('idle')
            }, 5000)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <section
            ref={sectionRef}
            className="section bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 relative overflow-hidden"
            id="quick-order"
        >
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Left - Content */}
                    <div className={`text-white transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-sm font-medium mb-4">
                            Quick Order
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                            Order Medicines in <span className="opacity-80">Seconds</span>
                        </h2>
                        <p className="text-lg opacity-90 mb-8 max-w-lg">
                            Need medicines urgently? Just fill out this form with your requirement or describe your prescription, and our pharmacist will contact you for confirmation and delivery.
                        </p>

                        {/* Contact info */}
                        <div className="space-y-4">
                            <a href="tel:+918610066503" className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-primary-500 transition-all">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm opacity-80">Call for Direct Order</p>
                                    <p className="font-semibold text-xl">+91 86100 66503</p>
                                </div>
                            </a>
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                                    <Activity className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm opacity-80">Fast Home Delivery</p>
                                    <p className="font-semibold text-lg">Free delivery for orders above ₹500 in Coimbatore.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Form */}
                    <div className={`transition-all duration-700 delay-200 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                        <form
                            onSubmit={handleSubmit}
                            className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl shadow-primary-900/20"
                        >
                            {submitStatus === 'success' ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-heading font-bold text-secondary-500 mb-2">
                                        Request Received!
                                    </h3>
                                    <p className="text-muted">
                                        Our pharmacist will call you shortly at +91 86100 66503 to confirm.
                                    </p>
                                </div>
                            ) : submitStatus === 'error' ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-red-100 text-red-500 flex items-center justify-center mx-auto mb-4">
                                        <AlertCircle className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-heading font-bold text-red-500 mb-2">
                                        Submission Failed
                                    </h3>
                                    <p className="text-muted">
                                        Something went wrong. Please call us directly at +91 86100 66503.
                                    </p>
                                    <button
                                        onClick={() => setSubmitStatus('idle')}
                                        className="mt-4 text-primary-500 font-semibold"
                                    >
                                        Try Again
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-heading font-bold text-secondary-500 mb-6">
                                        Place Your Medicine Order
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Full Name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                                            />
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="Email Address"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                                                />
                                            </div>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="Phone Number"
                                                    required
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="relative">
                                            <textarea
                                                name="message"
                                                placeholder="List the medicines you need or describe your prescription"
                                                rows={4}
                                                required
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-primary-500 text-white font-bold py-4 rounded-xl hover:bg-primary-600 transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-primary-500/30"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Sending Request...
                                                </>
                                            ) : (
                                                'Send Order Request'
                                            )}
                                        </button>
                                    </div>
                                </>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
