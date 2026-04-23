'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CheckCircle2, ArrowLeft, CreditCard, Banknote, AlertCircle, RefreshCw, MapPin } from 'lucide-react'

// Haversine formula to calculate distance between two lat/lng points in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;  
    const dLon = (lon2 - lon1) * Math.PI / 180; 
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2)
        ; 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    const d = R * c; // Distance in km
    return d;
}

const ADMIN_LAT = 11.0315;
const ADMIN_LNG = 76.9654;

// Load Razorpay script
const loadRazorpay = () => {
    return new Promise((resolve) => {
        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        script.onload = () => resolve(true)
        script.onerror = () => resolve(false)
        document.body.appendChild(script)
    })
}

export default function CheckoutPage() {
    const { cartItems, cartTotal, clearCart } = useCart()
    const { user, isLoggedIn, openLoginModal } = useAuth()
    const router = useRouter()

    const [step, setStep] = useState<1 | 2>(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'razorpay'>('razorpay')
    const [paymentFailed, setPaymentFailed] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        pincode: '',
        lat: null as number | null,
        lng: null as number | null
    })
    const [errors, setErrors] = useState({ phone: '', address: '', pincode: '', location: '' })
    const [isDetectingLocation, setIsDetectingLocation] = useState(false)

    const [finalOrder, setFinalOrder] = useState<{items: any[], total: number, mrpTotal: number, discount: number, deliveryFee: number, courierFee: number, details: any} | null>(null)
    const [orderDate, setOrderDate] = useState<string>('')

    // Redirect to login if not authenticated
    useEffect(() => {
        if (typeof window !== 'undefined' && !isLoggedIn) {
            router.replace('/cart')
            setTimeout(openLoginModal, 100)
        }
    }, [isLoggedIn, router, openLoginModal])

    // Pre-fill form from user session
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                name: user.name || prev.name,
                phone: user.phone || prev.phone,
                address: user.address || prev.address
            }))
        }
    }, [user])

    // Calculations
    const discount = cartTotal >= 500 ? cartTotal * 0.2 : 0;
    
    // Delivery calculations
    let distance = 0;
    let deliveryFee = 0;
    let courierFee = 0;
    
    if (formData.pincode) {
        if (formData.pincode.startsWith('641')) {
            if (formData.lat && formData.lng) {
                distance = calculateDistance(ADMIN_LAT, ADMIN_LNG, formData.lat, formData.lng);
                distance = distance * 1.2; // 1.2 routing factor to estimate driving distance
                deliveryFee = distance > 5 ? Math.ceil(distance - 5) * 8 : 0;
            }
        } else {
            // Outside Coimbatore
            courierFee = 100;
        }
    }
    
    const finalTotal = cartTotal - discount + deliveryFee + courierFee;

    const handleDetectLocation = () => {
        setIsDetectingLocation(true)
        setErrors(prev => ({ ...prev, location: '' }))
        
        if (!navigator.geolocation) {
            setErrors(prev => ({ ...prev, location: 'Geolocation is not supported by your browser.' }))
            setIsDetectingLocation(false)
            return
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setFormData(prev => ({
                    ...prev,
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                }))
                setIsDetectingLocation(false)
            },
            (error) => {
                setErrors(prev => ({ ...prev, location: 'Unable to retrieve your location. Please allow location access.' }))
                setIsDetectingLocation(false)
            },
            { enableHighAccuracy: true }
        )
    }

    // Validate Step 1
    const handleNextStep = (e: React.FormEvent) => {
        e.preventDefault()
        let isValid = true
        const newErrors = { phone: '', address: '', pincode: '', location: '' }

        // Phone validation (exactly 10 digits)
        const phoneRegex = /^\d{10}$/
        const cleanPhone = formData.phone.replace(/\D/g, '')
        if (!phoneRegex.test(cleanPhone)) {
            newErrors.phone = 'Phone number must be exactly 10 digits.'
            isValid = false
        }

        if (!formData.address.trim()) {
            newErrors.address = 'Address cannot be empty.'
            isValid = false
        }

        if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode)) {
            newErrors.pincode = 'Valid 6-digit pincode is required.'
            isValid = false
        } else if (formData.pincode.startsWith('641')) {
            if (!formData.lat || !formData.lng) {
                newErrors.location = 'Please detect your location for Coimbatore delivery calculation.'
                isValid = false
            }
        }

        setErrors(newErrors)

        if (isValid) {
            setFormData(prev => ({ ...prev, phone: cleanPhone }))
            setStep(2)
        }
    }

    // Process Order (COD or Razorpay verify success)
    const processBackendOrder = async (paymentStatus: string, rzpayOrderId?: string, rzpayPaymentId?: string) => {
        try {
            const response = await fetch('/api/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cartItems,
                    total: finalTotal,
                    mrpTotal: cartTotal,
                    discount,
                    deliveryFee,
                    courierFee,
                    paymentMethod,
                    deliveryDetails: formData,
                    userId: user?.id,
                    razorpayOrderId: rzpayOrderId,
                    razorpayPaymentId: rzpayPaymentId
                })
            })

            if (!response.ok) throw new Error('Failed to submit order.')

            // Success
            setFinalOrder({
                items: [...cartItems],
                total: finalTotal,
                mrpTotal: cartTotal,
                discount,
                deliveryFee,
                courierFee,
                details: formData
            })
            setOrderDate(new Date().toLocaleString())
            setIsSuccess(true)
            clearCart()
        } catch (error) {
            console.error("Order processing error:", error)
            alert("Order processing failed. Please try again or contact support.")
        }
    }

    // Handle Payment Submission
    const handlePaymentSubmit = async () => {
        setPaymentFailed(false)
        setIsSubmitting(true)

        try {
            if (paymentMethod === 'cod') {
                await processBackendOrder('pending')
                setIsSubmitting(false)
                return
            }

            // Razorpay Flow
            const res = await loadRazorpay()
            if (!res) {
                alert('Razorpay failed to load. Are you online?')
                setIsSubmitting(false)
                return
            }

            // 1. Create order on backend
            const orderRes = await fetch('/api/payment/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: finalTotal })
            })
            const orderData = await orderRes.json()

            if (!orderRes.ok) {
                throw new Error(orderData.error || 'Failed to create payment order')
            }

            // 2. Open Razorpay Checkout
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '', // Needs to be public if using env in client
                amount: orderData.amount,
                currency: 'INR',
                name: 'Sri Ayyanar Medical Store',
                description: 'Medicine Purchase',
                order_id: orderData.orderId,
                handler: async function (response: any) {
                    // 3. Verify Payment
                    try {
                        const verifyRes = await fetch('/api/payment/verify', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            })
                        })
                        
                        if (verifyRes.ok) {
                            await processBackendOrder('paid', response.razorpay_order_id, response.razorpay_payment_id)
                        } else {
                            setPaymentFailed(true)
                        }
                    } catch (err) {
                        console.error('Verification error:', err)
                        setPaymentFailed(true)
                    }
                },
                prefill: {
                    name: formData.name,
                    email: user?.email || '',
                    contact: formData.phone
                },
                theme: {
                    color: '#00AFC3'
                },
                modal: {
                    ondismiss: function() {
                        setIsSubmitting(false)
                        setPaymentFailed(true)
                    }
                }
            }

            const rzp1 = new (window as any).Razorpay(options)
            rzp1.on('payment.failed', function (response: any) {
                console.error(response.error)
                setPaymentFailed(true)
                setIsSubmitting(false)
            })
            rzp1.open()

        } catch (error) {
            console.error('Payment error:', error)
            setPaymentFailed(true)
            setIsSubmitting(false)
        }
    }

    // Bill download logic
    const handleDownloadBill = async () => {
        try {
            if (typeof window !== 'undefined') {
                const element = document.getElementById('printable-bill')
                if (element) {
                    const html2canvas = (await import('html2canvas')).default
                    const { jsPDF } = await import('jspdf')

                    const canvas = await html2canvas(element, { scale: 2, useCORS: true, logging: false, backgroundColor: '#ffffff' })
                    const imgData = canvas.toDataURL('image/jpeg', 1.0)
                    
                    const pdf = new jsPDF({ orientation: 'portrait', unit: 'px', format: 'a4' })
                    const pdfWidth = pdf.internal.pageSize.getWidth()
                    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

                    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight)
                    pdf.save(`Sri_Ayyanar_Bill_${new Date().getTime()}.pdf`)
                }
            }
        } catch (error) {
            console.error('Failed to generate PDF:', error)
            alert('Failed to generate PDF bill. Please try again.')
        }
    }

    if (!isLoggedIn) return <div className="min-h-screen pt-32 bg-surface dark:bg-slate-950" />

    if (isSuccess && finalOrder) {
        return (
            <div className="pt-32 pb-20 bg-surface dark:bg-slate-950 min-h-screen transition-colors duration-300">
                <div className="container-custom max-w-4xl mx-auto">
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in duration-500 transition-colors">
                        <div className="p-8 md:p-12 text-center border-b border-gray-50 dark:border-slate-800 bg-gradient-to-b from-green-50/50 dark:from-green-900/10 to-transparent">
                            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-green-200 dark:shadow-green-900/30">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary-500 dark:text-white mb-4 transition-colors">Order Placed Successfully!</h1>
                            <p className="text-muted dark:text-gray-400 text-lg max-w-md mx-auto transition-colors">
                                Thank you for choosing Sri Ayyanar Medical Store. Your order has been received and is being processed.
                            </p>
                        </div>

                        {/* Professional Bill UI */}
                        <div className="p-8 md:p-12">
                            <div id="printable-bill" className="bg-white p-8 border border-gray-200 rounded-2xl shadow-sm text-secondary-500">
                                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12 border-b-2 border-primary-500 pb-8">
                                    <div>
                                        <h2 className="text-2xl font-bold text-primary-600 mb-1">Sri Ayyanar Medical Store</h2>
                                        <p className="text-xs text-muted mb-1">#1A Thillai Nagar, Rathinapuri, Coimbatore - 641027</p>
                                        <p className="text-xs text-muted font-medium">Contact: +91 8610066503</p>
                                    </div>
                                    <div className="text-right">
                                        <h3 className="text-lg font-bold text-secondary-500 mb-1">INVOICE</h3>
                                        <p className="text-sm text-muted">Date: {orderDate}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-8 mb-12">
                                    <div>
                                        <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Customer Details</h4>
                                        <p className="font-bold text-secondary-500 mb-1">{finalOrder.details.name}</p>
                                        <p className="text-sm text-muted mb-1">{finalOrder.details.phone}</p>
                                        <p className="text-sm text-muted italic whitespace-pre-line">{finalOrder.details.address}</p>
                                    </div>
                                    <div className="text-right">
                                        <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Payment Info</h4>
                                        <div className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold mb-2">
                                            {paymentMethod === 'razorpay' ? 'Paid via Online' : 'Cash on Delivery'}
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-12">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-200">
                                                <th className="text-left py-3 text-xs font-bold text-muted uppercase tracking-wider">Item Description</th>
                                                <th className="text-center py-3 text-xs font-bold text-muted uppercase tracking-wider">Qty</th>
                                                <th className="text-right py-3 text-xs font-bold text-muted uppercase tracking-wider">Price</th>
                                                <th className="text-right py-3 text-xs font-bold text-muted uppercase tracking-wider">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {finalOrder.items.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td className="py-4">
                                                        <p className="font-bold text-secondary-500 leading-tight">{item.name}</p>
                                                        <p className="text-xs text-muted mt-1">{item.type} • {item.dosage}</p>
                                                    </td>
                                                    <td className="py-4 text-center text-sm font-medium text-secondary-500">{item.quantity}</td>
                                                    <td className="py-4 text-right text-sm font-medium text-secondary-500">₹{item.mrp}</td>
                                                    <td className="py-4 text-right text-sm font-bold text-secondary-500">₹{item.mrp * item.quantity}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="border-t-2 border-gray-100 pt-6">
                                    <div className="flex justify-end gap-12 mb-2">
                                        <span className="text-muted font-medium">Medicines Total (MRP)</span>
                                        <span className="font-medium text-secondary-500 text-right w-24">₹{finalOrder.mrpTotal}</span>
                                    </div>
                                    {finalOrder.discount > 0 && (
                                        <div className="flex justify-end gap-12 mb-2">
                                            <span className="text-muted font-medium">Discount (20%)</span>
                                            <span className="font-medium text-green-500 text-right w-24">-₹{finalOrder.discount.toFixed(0)}</span>
                                        </div>
                                    )}
                                    {finalOrder.deliveryFee > 0 && (
                                        <div className="flex justify-end gap-12 mb-2">
                                            <span className="text-muted font-medium">Delivery Charges</span>
                                            <span className="font-medium text-secondary-500 text-right w-24">₹{finalOrder.deliveryFee.toFixed(0)}</span>
                                        </div>
                                    )}
                                    {finalOrder.courierFee > 0 && (
                                        <div className="flex justify-end gap-12 mb-2">
                                            <span className="text-muted font-medium">Courier Charges</span>
                                            <span className="font-medium text-secondary-500 text-right w-24">₹{finalOrder.courierFee.toFixed(0)}</span>
                                        </div>
                                    )}
                                    {(finalOrder.deliveryFee === 0 && finalOrder.courierFee === 0) && (
                                        <div className="flex justify-end gap-12 mb-6">
                                            <span className="text-muted font-medium">Delivery Charges</span>
                                            <span className="font-medium text-green-500 text-right w-24">FREE</span>
                                        </div>
                                    )}
                                    <div className="flex justify-end gap-12 items-center mt-4 pt-4 border-t border-gray-100">
                                        <span className="text-lg font-bold text-secondary-500">Total Amount Payable</span>
                                        <span className="text-2xl font-bold text-primary-600 text-right w-24">₹{finalOrder.total.toFixed(0)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                                <button onClick={handleDownloadBill} className="btn-primary">Download Bill as PDF</button>
                                <Link href="/" className="px-8 py-4 rounded-full font-bold transition-all shadow-sm border-2 border-gray-100 dark:border-slate-700 text-secondary-500 dark:text-white hover:border-primary-500 hover:text-primary-500 bg-white dark:bg-slate-800 text-center">
                                    Exit to Home
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (cartItems.length === 0 && !isSuccess) {
        return (
            <div className="pt-32 pb-20 container-custom min-h-[60vh] flex flex-col items-center justify-center text-center">
                <h1 className="text-3xl font-heading font-bold text-secondary-500 dark:text-white mb-4 transition-colors">Your Cart is Empty</h1>
                <Link href="/medicines" className="btn-primary mt-4">Browse Medicines</Link>
            </div>
        )
    }

    return (
        <div className="pt-32 pb-20 bg-surface dark:bg-slate-950 min-h-screen transition-colors duration-300">
            <div className="container-custom">
                <button onClick={() => step === 2 ? setStep(1) : router.push('/cart')} className="inline-flex items-center gap-2 text-muted dark:text-gray-400 hover:text-primary-500 transition-colors mb-8 font-medium">
                    <ArrowLeft className="w-4 h-4" />
                    Back
                </button>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Checkout Steps */}
                    <div className="lg:col-span-2">
                        {/* Step Indicators */}
                        <div className="flex items-center gap-4 mb-8">
                            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary-500' : 'text-muted'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step >= 1 ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-slate-700'}`}>1</div>
                                <span className="font-semibold">Customer Details</span>
                            </div>
                            <div className="h-0.5 w-12 bg-gray-200 dark:bg-slate-700" />
                            <div className={`flex items-center gap-2 ${step === 2 ? 'text-primary-500' : 'text-muted'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step === 2 ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-slate-700'}`}>2</div>
                                <span className="font-semibold">Payment</span>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 transition-colors">
                            {step === 1 ? (
                                <form onSubmit={handleNextStep}>
                                    <h2 className="text-2xl font-bold text-secondary-500 dark:text-white mb-6 transition-colors">Delivery Details</h2>
                                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-medium text-secondary-500 dark:text-white">Full Name</label>
                                            <input 
                                                type="text" 
                                                value={formData.name}
                                                onChange={e => setFormData({...formData, name: e.target.value})}
                                                required 
                                                className="w-full px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border-transparent dark:text-white focus:bg-white dark:focus:bg-slate-700 focus:border-primary-500 transition-all outline-none" 
                                                placeholder="John Doe" 
                                            />
                                        </div>
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-medium text-secondary-500 dark:text-white">Phone Number (10 digits)</label>
                                            <input 
                                                type="tel" 
                                                value={formData.phone}
                                                onChange={e => setFormData({...formData, phone: e.target.value})}
                                                required 
                                                maxLength={10}
                                                className={`w-full px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border-2 dark:text-white focus:bg-white dark:focus:bg-slate-700 transition-all outline-none ${errors.phone ? 'border-red-500 focus:border-red-500' : 'border-transparent focus:border-primary-500'}`} 
                                                placeholder="9876543210" 
                                            />
                                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                        </div>
                                        <div className="space-y-2 md:col-span-1">
                                            <label className="text-sm font-medium text-secondary-500 dark:text-white">Pincode</label>
                                            <input 
                                                type="text" 
                                                value={formData.pincode}
                                                onChange={e => setFormData({...formData, pincode: e.target.value})}
                                                required 
                                                maxLength={6}
                                                className={`w-full px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border-2 dark:text-white focus:bg-white dark:focus:bg-slate-700 transition-all outline-none ${errors.pincode ? 'border-red-500 focus:border-red-500' : 'border-transparent focus:border-primary-500'}`} 
                                                placeholder="641027" 
                                            />
                                            {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                                        </div>
                                        <div className="space-y-2 md:col-span-1 flex flex-col justify-end">
                                            <button 
                                                type="button" 
                                                onClick={handleDetectLocation}
                                                disabled={isDetectingLocation}
                                                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-primary-50 text-primary-600 hover:bg-primary-100 dark:bg-primary-900/20 dark:text-primary-400 dark:hover:bg-primary-900/40 transition-colors font-medium border border-primary-200 dark:border-primary-800"
                                            >
                                                <MapPin className="w-4 h-4" />
                                                {isDetectingLocation ? 'Detecting...' : (formData.lat ? 'Location Detected ✓' : 'Detect Location')}
                                            </button>
                                            {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                                        </div>
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-medium text-secondary-500 dark:text-white">Delivery Address</label>
                                            <textarea 
                                                value={formData.address}
                                                onChange={e => setFormData({...formData, address: e.target.value})}
                                                required 
                                                rows={3} 
                                                className={`w-full px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border-2 dark:text-white focus:bg-white dark:focus:bg-slate-700 transition-all outline-none resize-none ${errors.address ? 'border-red-500 focus:border-red-500' : 'border-transparent focus:border-primary-500'}`} 
                                                placeholder="Enter your full address"
                                            ></textarea>
                                            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                                        </div>
                                    </div>
                                    <button type="submit" className="w-full btn-primary justify-center py-4 text-lg">
                                        Continue to Payment
                                    </button>
                                </form>
                            ) : (
                                <div>
                                    <h2 className="text-2xl font-bold text-secondary-500 dark:text-white mb-6 transition-colors">Select Payment Method</h2>
                                    
                                    {paymentFailed && (
                                        <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start gap-3 text-red-600 dark:text-red-400">
                                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                            <div>
                                                <p className="font-semibold text-sm">Payment failed or cancelled</p>
                                                <p className="text-xs opacity-90 mt-1">Payment failed? Try again or order via WhatsApp</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="grid sm:grid-cols-2 gap-4 mb-8">
                                        <button
                                            type="button"
                                            onClick={() => setPaymentMethod('razorpay')}
                                            className={`flex flex-col items-start gap-3 p-5 rounded-2xl border-2 transition-all text-left ${paymentMethod === 'razorpay' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10' : 'border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${paymentMethod === 'razorpay' ? 'bg-primary-500 text-white' : 'bg-surface dark:bg-slate-800 text-muted dark:text-gray-400'}`}>
                                                <CreditCard className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-secondary-500 dark:text-white transition-colors">Pay Online</div>
                                                <div className="text-xs text-muted dark:text-gray-400 transition-colors mt-1">UPI, Credit/Debit Cards, Net Banking</div>
                                            </div>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setPaymentMethod('cod')}
                                            className={`flex flex-col items-start gap-3 p-5 rounded-2xl border-2 transition-all text-left ${paymentMethod === 'cod' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10' : 'border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${paymentMethod === 'cod' ? 'bg-primary-500 text-white' : 'bg-surface dark:bg-slate-800 text-muted dark:text-gray-400'}`}>
                                                <Banknote className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-secondary-500 dark:text-white transition-colors">Cash on Delivery</div>
                                                <div className="text-xs text-muted dark:text-gray-400 transition-colors mt-1">Pay when you receive the medicines</div>
                                            </div>
                                        </button>
                                    </div>

                                    <button 
                                        onClick={handlePaymentSubmit}
                                        disabled={isSubmitting}
                                        className={`w-full btn-primary justify-center py-4 text-lg hover:shadow-glow ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                    >
                                        {isSubmitting ? (
                                            <><RefreshCw className="w-5 h-5 animate-spin mr-2" /> Processing...</>
                                        ) : (
                                            `Place Order • ₹${cartTotal}`
                                        )}
                                    </button>
                                    
                                    <p className="text-center text-xs text-muted dark:text-gray-500 mt-4">
                                        Secured by <strong>Razorpay</strong>. Your payment details are encrypted.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 sticky top-28 transition-colors">
                            <h2 className="text-xl font-bold text-secondary-500 dark:text-white mb-6 transition-colors">Order Items</h2>
                            <div className="space-y-4 mb-6 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex justify-between items-start gap-4 transition-colors">
                                        <div>
                                            <div className="font-semibold text-sm text-secondary-500 dark:text-white transition-colors">{item.name}</div>
                                            <div className="text-xs text-muted dark:text-gray-400 mt-1 transition-colors">Qty: {item.quantity} × ₹{item.mrp}</div>
                                        </div>
                                        <div className="font-bold text-sm text-secondary-500 dark:text-white transition-colors whitespace-nowrap">₹{item.mrp * item.quantity}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 border-t border-gray-100 space-y-3">
                                <div className="flex justify-between text-muted dark:text-gray-400 text-sm transition-colors">
                                    <span>Medicines MRP Total</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-green-600 dark:text-green-400 font-medium text-sm transition-colors">
                                        <span>Discount (20%)</span>
                                        <span>-₹{discount.toFixed(0)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-muted dark:text-gray-400 text-sm transition-colors">
                                    <span>Delivery Fee</span>
                                    {formData.pincode ? (
                                        <span className="text-secondary-500 dark:text-white font-medium transition-colors">
                                            {deliveryFee > 0 ? `₹${deliveryFee.toFixed(0)}` : 'FREE'}
                                        </span>
                                    ) : (
                                        <span className="text-xs mt-0.5">(Enter pincode)</span>
                                    )}
                                </div>
                                {courierFee > 0 && (
                                    <div className="flex justify-between text-muted dark:text-gray-400 text-sm transition-colors">
                                        <span>Courier Charge</span>
                                        <span className="text-secondary-500 dark:text-white font-medium transition-colors">₹{courierFee.toFixed(0)}</span>
                                    </div>
                                )}
                                <div className="pt-3 flex justify-between items-center border-t border-gray-100 dark:border-slate-800 mb-2 transition-colors">
                                    <span className="font-bold text-secondary-500 dark:text-white transition-colors">Total to Pay</span>
                                    <span className="text-xl font-bold text-primary-600 dark:text-primary-400 transition-colors">₹{finalTotal.toFixed(0)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

