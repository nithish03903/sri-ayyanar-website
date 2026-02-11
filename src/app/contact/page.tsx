'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, Check } from 'lucide-react'

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (response.ok) {
                setIsSubmitted(true)
                setTimeout(() => {
                    setIsSubmitted(false)
                    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
                }, 3000)
            }
        } catch (error) {
            console.error('Error:', error)
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    return (
        <>
            {/* Hero */}
            <section className="pt-28 pb-16 md:pt-32 md:pb-20 bg-surface">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto text-center">
                        <span className="badge-primary mb-4">Contact Us</span>
                        <h1 className="text-display-sm md:text-display font-heading font-bold text-secondary-500 mb-6">
                            Get In <span className="text-primary-500">Touch</span>
                        </h1>
                        <p className="text-body-lg text-muted">
                            Have questions? We&apos;re here to help. Reach out to us through any of the channels below.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="py-12">
                <div className="container-custom">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <a href="tel:+918610066503" className="card-hover text-center group">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                <Phone className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 mb-1">Phone</h3>
                            <p className="text-primary-500 font-medium">+91 86100 66503</p>
                        </a>
                        <a href="mailto:nithish03903@gmail.com" className="card-hover text-center group">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 mb-1">Email</h3>
                            <p className="text-primary-500 font-medium">nithish03903@gmail.com</p>
                        </a>
                        <div className="card-hover text-center">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 mb-1">Address</h3>
                            <p className="text-muted text-sm">1A, Thillai Nagar, Rathinapuri, Coimbatore - 641027</p>
                        </div>
                        <div className="card-hover text-center">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center">
                                <Clock className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 mb-1">Hours</h3>
                            <p className="text-muted text-sm">Mon-Sat: 8AM - 10PM<br />Sun: 9AM - 6PM</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Form & Map */}
            <section className="section">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-soft">
                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-headline-sm font-heading font-bold text-secondary-500 mb-2">
                                        Message Sent!
                                    </h3>
                                    <p className="text-muted">We&apos;ll get back to you soon.</p>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-headline-sm font-heading font-bold text-secondary-500 mb-6">
                                        Send Us a Message
                                    </h2>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="input"
                                            />
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Email Address"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="input"
                                            />
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="Phone (Optional)"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="input"
                                            />
                                            <select
                                                name="subject"
                                                required
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="input"
                                            >
                                                <option value="">Select Subject</option>
                                                <option value="general">General Inquiry</option>
                                                <option value="order">Order Inquiry</option>
                                                <option value="pharmacy">Pharmacy Services</option>
                                                <option value="feedback">Feedback</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <textarea
                                            name="message"
                                            placeholder="Your Message"
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="input resize-none"
                                        />
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="btn-primary w-full justify-center"
                                        >
                                            {isSubmitting ? 'Sending...' : (
                                                <>
                                                    Send Message
                                                    <Send className="w-4 h-4" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>

                        {/* Map */}
                        <div className="rounded-3xl overflow-hidden shadow-soft h-[400px] lg:h-auto">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2649773906095!2d76.9619755!3d11.0167125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba858dbe0c6e0d7%3A0x8a9b5c7c8b8b8b8b!2sThillai%20Nagar%2C%20Rathinapuri%2C%20Coimbatore%2C%20Tamil%20Nadu%20641027!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: '400px' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Sri Ayyanar Pharmacy - Thillai Nagar, Rathinapuri, Coimbatore"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
