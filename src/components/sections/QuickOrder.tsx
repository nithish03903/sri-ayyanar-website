'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Phone, Mail, Activity, User, Check, AlertCircle, Copy, CheckCheck, Banknote, Smartphone } from 'lucide-react'

const GPAY_VPA = 'nithishsullan309-1@oksbi'

export default function QuickOrder() {
    const [isVisible, setIsVisible] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
        paymentMethod: 'cash' as 'cash' | 'gpay',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
    const [copied, setCopied] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setIsVisible(true)
                })
            },
            { threshold: 0.1 }
        )
        if (sectionRef.current) observer.observe(sectionRef.current)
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
                setFormData({ name: '', email: '', phone: '', message: '', paymentMethod: 'cash' })
            } else {
                setSubmitStatus('error')
            }
        } catch {
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
            setTimeout(() => setSubmitStatus('idle'), 6000)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const copyVPA = async () => {
        await navigator.clipboard.writeText(GPAY_VPA)
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
    }

    return (
        <section
            ref={sectionRef}
            className="section bg-gradient-to-br from-primary-600 via-primary-500 to-teal-600 relative overflow-hidden"
            id="quick-order"
        >
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/30 rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                    {/* Left – Content */}
                    <div className={`text-white transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur text-sm font-semibold mb-5">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            Quick Order
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                            Order Medicines<br /><span className="opacity-75">in Seconds</span>
                        </h2>
                        <p className="text-lg opacity-90 mb-8 max-w-lg leading-relaxed">
                            Need medicines urgently? Fill out this form and our pharmacist will contact you for confirmation and delivery.
                        </p>

                        {/* Contact info */}
                        <div className="space-y-4">
                            <a href="tel:+918610066503" className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center group-hover:bg-white group-hover:text-primary-500 transition-all">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm opacity-80">Call for Direct Order</p>
                                    <p className="font-bold text-xl">+91 86100 66503</p>
                                </div>
                            </a>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                                    <Activity className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm opacity-80">Fast Home Delivery</p>
                                    <p className="font-semibold">Free delivery on orders above ₹500 in Coimbatore</p>
                                </div>
                            </div>

                            {/* Payment modes available */}
                            <div className="mt-6 flex flex-wrap gap-3">
                                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 backdrop-blur border border-white/20">
                                    <Banknote className="w-4 h-4" />
                                    <span className="text-sm font-medium">Cash on Delivery</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 backdrop-blur border border-white/20">
                                    <Smartphone className="w-4 h-4" />
                                    <span className="text-sm font-medium">GPay / UPI</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right – Form */}
                    <div className={`transition-all duration-700 delay-200 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                        <form
                            onSubmit={handleSubmit}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl shadow-primary-900/10 transition-colors"
                        >
                            {submitStatus === 'success' ? (
                                <div className="text-center py-10">
                                    <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 text-green-500 flex items-center justify-center mx-auto mb-5 transition-colors">
                                        <Check className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-heading font-bold text-secondary-500 dark:text-white mb-2 transition-colors">
                                        Order Received! 🎉
                                    </h3>
                                    <p className="text-muted dark:text-gray-400 mb-1 transition-colors">
                                        Our pharmacist will call you shortly to confirm.
                                    </p>
                                    <p className="text-secondary-500 dark:text-white font-semibold mb-6 transition-colors">+91 86100 66503</p>
                                    
                                    <a 
                                        href="https://wa.me/918610066503?text=Hi%20Sri%20Ayyanar%20Medical%20Store,%20I%20just%20placed%20an%20order%20on%20your%20website." 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-xl transition-all shadow-md shadow-[#25D366]/30"
                                    >
                                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                                        Chat on WhatsApp
                                    </a>
                                </div>
                            ) : submitStatus === 'error' ? (
                                <div className="text-center py-10">
                                    <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/20 text-red-500 flex items-center justify-center mx-auto mb-5 transition-colors">
                                        <AlertCircle className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-heading font-bold text-red-500 mb-2">
                                        Submission Failed
                                    </h3>
                                    <p className="text-muted dark:text-gray-400 mb-4 transition-colors">
                                        Please call us directly at <span className="font-semibold text-secondary-500 dark:text-white transition-colors">+91 86100 66503</span>
                                    </p>
                                    <button
                                        onClick={() => setSubmitStatus('idle')}
                                        className="text-primary-500 font-semibold hover:underline"
                                    >
                                        Try Again
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-heading font-bold text-secondary-500 dark:text-white mb-6 transition-colors">
                                        Place Your Medicine Order
                                    </h3>

                                    <div className="space-y-4">
                                        {/* Name */}
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted dark:text-gray-500 transition-colors" />
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Full Name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-secondary-500 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                                            />
                                        </div>

                                        {/* Email + Phone */}
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted dark:text-gray-500 transition-colors" />
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="Email Address"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-secondary-500 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                                                />
                                            </div>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted dark:text-gray-500 transition-colors" />
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="Phone Number"
                                                    required
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-secondary-500 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        {/* Medicines textarea */}
                                        <textarea
                                            name="message"
                                            placeholder="List the medicines you need or describe your prescription..."
                                            rows={3}
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-secondary-500 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                                        />

                                        {/* Payment Method Selector */}
                                        <div>
                                            <p className="text-sm font-semibold text-secondary-500 dark:text-white mb-3 transition-colors">Payment Method</p>
                                            <div className="grid grid-cols-2 gap-3">
                                                <label
                                                    className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'cash'
                                                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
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
                                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${formData.paymentMethod === 'cash' ? 'border-primary-500 bg-primary-500' : 'border-gray-300 dark:border-slate-700'}`}>
                                                        {formData.paymentMethod === 'cash' && <div className="w-2 h-2 rounded-full bg-white" />}
                                                    </div>
                                                    <Banknote className={`w-5 h-5 transition-colors ${formData.paymentMethod === 'cash' ? 'text-primary-500' : 'text-gray-400 dark:text-gray-500'}`} />
                                                    <span className={`text-sm font-medium transition-colors ${formData.paymentMethod === 'cash' ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-500 dark:text-gray-400'}`}>Cash</span>
                                                </label>

                                                <label
                                                    className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'gpay'
                                                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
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
                                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${formData.paymentMethod === 'gpay' ? 'border-green-500 bg-green-500' : 'border-gray-300 dark:border-slate-700'}`}>
                                                        {formData.paymentMethod === 'gpay' && <div className="w-2 h-2 rounded-full bg-white transition-colors" />}
                                                    </div>
                                                    <Smartphone className={`w-5 h-5 transition-colors ${formData.paymentMethod === 'gpay' ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-500'}`} />
                                                    <span className={`text-sm font-medium transition-colors ${formData.paymentMethod === 'gpay' ? 'text-green-700 dark:text-green-300' : 'text-secondary-500 dark:text-gray-400'}`}>GPay</span>
                                                </label>
                                            </div>
                                        </div>

                                        {/* Payment Info Panel */}
                                        {formData.paymentMethod === 'cash' ? (
                                            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 transition-colors">
                                                <Banknote className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0 transition-colors" />
                                                <div>
                                                    <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 transition-colors">Cash on Delivery</p>
                                                    <p className="text-xs text-amber-700 dark:text-amber-400/80 mt-0.5 transition-colors">Pay in cash when our delivery person arrives at your door. No advance payment required.</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 transition-colors">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <Smartphone className="w-5 h-5 text-green-600 dark:text-green-400 transition-colors" />
                                                    <p className="text-sm font-semibold text-green-800 dark:text-green-300 transition-colors">GPay / UPI Payment</p>
                                                </div>
                                                <p className="text-xs text-green-700 dark:text-green-400/80 mb-3 transition-colors">Scan the QR code or copy the UPI ID to pay via any UPI app (GPay, PhonePe, Paytm, etc.)</p>

                                                {/* QR Code using Google Charts API */}
                                                <div className="flex items-center gap-4">
                                                    <div className="w-20 h-20 rounded-lg overflow-hidden border-2 border-green-300 dark:border-green-900/50 bg-white flex-shrink-0 p-1 transition-colors relative">
                                                        <Image
                                                            src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=upi://pay?pa=${GPAY_VPA}&pn=SriAyyanarMedical`}
                                                            alt="GPay QR Code"
                                                            width={76}
                                                            height={76}
                                                            className="rounded transition-all"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-xs text-green-700 dark:text-green-400 mb-1 font-medium transition-colors">UPI / GPay ID:</p>
                                                        <div className="flex items-center gap-2">
                                                            <code className="text-sm font-mono font-bold text-green-700 dark:text-green-300 break-all transition-colors">{GPAY_VPA}</code>
                                                            <button
                                                                type="button"
                                                                onClick={copyVPA}
                                                                className="flex-shrink-0 p-1.5 rounded-lg bg-green-100 hover:bg-green-200 transition-colors text-green-700"
                                                                title="Copy UPI ID"
                                                            >
                                                                {copied ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                                            </button>
                                                        </div>
                                                        {copied && <p className="text-xs text-green-600 mt-1 font-medium">✓ Copied to clipboard!</p>}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-primary-500 text-white font-bold py-4 rounded-xl hover:bg-primary-600 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-primary-500/30"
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
