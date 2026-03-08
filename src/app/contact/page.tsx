'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock, Send, Check, Banknote, Smartphone, Copy, CheckCheck } from 'lucide-react'

const GPAY_VPA = 'nithishsullan309-1@oksbi'

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        paymentMethod: 'cash' as 'cash' | 'gpay',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [copied, setCopied] = useState(false)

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
                    setFormData({ name: '', email: '', phone: '', subject: '', message: '', paymentMethod: 'cash' })
                }, 4000)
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

    const copyVPA = async () => {
        await navigator.clipboard.writeText(GPAY_VPA)
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
    }

    return (
        <>
            {/* Hero */}
            <section className="pt-28 pb-16 md:pt-32 md:pb-20 bg-surface dark:bg-slate-950 transition-colors duration-300">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto text-center">
                        <span className="badge-primary mb-4">Contact Us</span>
                        <h1 className="text-display-sm md:text-display font-heading font-bold text-secondary-500 dark:text-white mb-6 transition-colors">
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
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                <Phone className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 dark:text-white mb-1 transition-colors">Phone</h3>
                            <p className="text-primary-500 font-medium">+91 86100 66503</p>
                        </a>
                        <a href="mailto:nithishsullan309@gmail.com" className="card-hover text-center group">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 dark:text-white mb-1 transition-colors">Email</h3>
                            <p className="text-primary-500 font-medium text-sm">nithishsullan309@gmail.com</p>
                        </a>
                        <div className="card-hover text-center">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center transition-colors">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 dark:text-white mb-1 transition-colors">Address</h3>
                            <p className="text-muted text-sm">1A, Thillai Nagar, Rathinapuri, Coimbatore - 641027</p>
                        </div>
                        <div className="card-hover text-center">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center transition-colors">
                                <Clock className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading font-semibold text-secondary-500 dark:text-white mb-1 transition-colors">Hours</h3>
                            <p className="text-muted text-sm">Mon–Sat: 8AM – 10PM<br />Sun: 9AM – 6PM</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Form & Map */}
            <section className="section">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 transition-colors">
                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-5">
                                        <Check className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-headline-sm font-heading font-bold text-secondary-500 dark:text-white mb-2 transition-colors">
                                        Message Sent! 🎉
                                    </h3>
                                    <p className="text-muted">We&apos;ll get back to you very soon.</p>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-headline-sm font-heading font-bold text-secondary-500 dark:text-white mb-6 transition-colors">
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
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="input resize-none"
                                        />

                                        {/* Payment Method */}
                                        <div>
                                            <p className="text-sm font-semibold text-secondary-500 dark:text-white mb-3 transition-colors">Preferred Payment Method</p>
                                            <div className="grid grid-cols-2 gap-3">
                                                <label
                                                    className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'cash'
                                                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
                                                        : 'border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700'
                                                        }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="paymentMethod"
                                                        value="cash"
                                                        checked={formData.paymentMethod === 'cash'}
                                                        onChange={handleChange}
                                                        className="sr-only"
                                                    />
                                                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${formData.paymentMethod === 'cash' ? 'border-primary-500 bg-primary-500' : 'border-gray-300'}`}>
                                                        {formData.paymentMethod === 'cash' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                                    </div>
                                                    <Banknote className={`w-4 h-4 ${formData.paymentMethod === 'cash' ? 'text-primary-500' : 'text-gray-400'}`} />
                                                    <span className={`text-sm font-medium ${formData.paymentMethod === 'cash' ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-500 dark:text-gray-400'}`}>Cash</span>
                                                </label>

                                                <label
                                                    className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'gpay'
                                                        ? 'border-green-500 bg-green-50 dark:bg-green-900/10'
                                                        : 'border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700'
                                                        }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="paymentMethod"
                                                        value="gpay"
                                                        checked={formData.paymentMethod === 'gpay'}
                                                        onChange={handleChange}
                                                        className="sr-only"
                                                    />
                                                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${formData.paymentMethod === 'gpay' ? 'border-green-500 bg-green-500' : 'border-gray-300'}`}>
                                                        {formData.paymentMethod === 'gpay' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                                    </div>
                                                    <Smartphone className={`w-4 h-4 ${formData.paymentMethod === 'gpay' ? 'text-green-600' : 'text-gray-400'}`} />
                                                    <span className={`text-sm font-medium ${formData.paymentMethod === 'gpay' ? 'text-green-700 dark:text-green-400' : 'text-secondary-500 dark:text-gray-400'}`}>GPay</span>
                                                </label>
                                            </div>
                                        </div>

                                        {/* Payment Info Display */}
                                        {formData.paymentMethod === 'cash' ? (
                                            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 transition-colors">
                                                <Banknote className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                                                <div>
                                                    <p className="text-sm font-semibold text-amber-800 dark:text-amber-400 transition-colors">Cash on Delivery</p>
                                                    <p className="text-xs text-amber-700 dark:text-amber-500/80 mt-0.5 transition-colors">Pay in cash when our delivery person arrives. No advance payment required.</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 transition-colors">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <Smartphone className="w-5 h-5 text-green-600" />
                                                    <p className="text-sm font-semibold text-green-800 dark:text-green-400 transition-colors">GPay / UPI Payment</p>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-16 h-16 rounded-lg overflow-hidden border-2 border-green-300 bg-white flex-shrink-0 p-0.5 relative">
                                                        <Image
                                                            src={`https://api.qrserver.com/v1/create-qr-code/?size=64x64&data=upi://pay?pa=${GPAY_VPA}&pn=SriAyyanarMedical`}
                                                            alt="GPay QR Code"
                                                            width={62}
                                                            height={62}
                                                            className="rounded"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-green-700 mb-1 font-medium">UPI / GPay ID:</p>
                                                        <div className="flex items-center gap-2">
                                                            <code className="text-sm font-mono font-bold text-green-700">{GPAY_VPA}</code>
                                                            <button
                                                                type="button"
                                                                onClick={copyVPA}
                                                                className="p-1.5 rounded-lg bg-green-100 hover:bg-green-200 transition-colors text-green-700"
                                                                title="Copy UPI ID"
                                                            >
                                                                {copied ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                                            </button>
                                                        </div>
                                                        {copied && <p className="text-xs text-green-600 mt-1">✓ Copied!</p>}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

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
                                title="Sri Ayyanar Pharmacy – Thillai Nagar, Rathinapuri, Coimbatore"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
