'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { CheckCircle2, ArrowLeft, CreditCard, Banknote } from 'lucide-react'

export default function CheckoutPage() {
    const { cartItems, cartTotal, clearCart } = useCart()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'gpay'>('cod')

    const [finalOrder, setFinalOrder] = useState<{items: any[], total: number, details: any} | null>(null)
    const [orderDate, setOrderDate] = useState<string>('')

    // Bill download logic
    const handleDownloadBill = async () => {
        try {
            if (typeof window !== 'undefined') {
                const element = document.getElementById('printable-bill')
                if (element) {
                    const html2canvas = (await import('html2canvas')).default
                    const { jsPDF } = await import('jspdf')

                    const canvas = await html2canvas(element, { 
                        scale: 2,
                        useCORS: true,
                        logging: false,
                        backgroundColor: '#ffffff'
                    })
                    const imgData = canvas.toDataURL('image/jpeg', 1.0)
                    
                    const pdf = new jsPDF({
                        orientation: 'portrait',
                        unit: 'px',
                        format: 'a4'
                    })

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
                                        <p className="text-sm text-muted">Bill ID: #{Math.floor(Math.random() * 900000 + 100000)}</p>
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
                                            {paymentMethod === 'gpay' ? 'Paid via GPay' : 'Cash on Delivery'}
                                        </div>
                                        <p className="text-sm text-muted">Status: {paymentMethod === 'gpay' ? 'Payment Verified' : 'Pay at Delivery'}</p>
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
                                        <span className="text-muted font-medium">Subtotal</span>
                                        <span className="font-medium text-secondary-500 text-right w-24">₹{finalOrder.total}</span>
                                    </div>
                                    <div className="flex justify-end gap-12 mb-6">
                                        <span className="text-muted font-medium">Delivery Charges</span>
                                        <span className="font-medium text-green-500 text-right w-24">FREE</span>
                                    </div>
                                    <div className="flex justify-end gap-12 items-center">
                                        <span className="text-lg font-bold text-secondary-500">Total Amount Payable</span>
                                        <span className="text-2xl font-bold text-primary-600 text-right w-24">₹{finalOrder.total}</span>
                                    </div>
                                </div>

                                <div className="mt-12 text-center border-t border-gray-100 pt-8">
                                    <p className="text-xs text-muted">This is a computer-generated invoice and doesn't require a signature.</p>
                                    <p className="text-xs text-muted mt-1">Thank you for your business!</p>
                                </div>
                            </div>

                            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                                <button 
                                    onClick={handleDownloadBill}
                                    className="btn-primary"
                                >
                                    Download Bill as PDF
                                </button>
                                <button 
                                    onClick={() => {
                                        window.location.href = '/'
                                    }} 
                                    className="px-8 py-4 rounded-full font-bold transition-all shadow-sm border-2 border-gray-100 dark:border-slate-700 text-secondary-500 dark:text-white hover:border-primary-500 hover:text-primary-500 bg-white dark:bg-slate-800"
                                >
                                    Exit to Home
                                </button>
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
                <Link href="/medicines" className="btn-primary mt-4">
                    Browse Medicines
                </Link>
            </div>
        )
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)
        
        try {
            const form = e.currentTarget
            const formData = new FormData(form)
            const deliveryDetails = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                address: formData.get('address'),
            }

            const response = await fetch('/api/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    items: cartItems,
                    total: cartTotal,
                    paymentMethod,
                    deliveryDetails
                })
            })

            if (!response.ok) {
                throw new Error('Failed to submit order.')
            }

            // Cache for the success bill copy
            setFinalOrder({
                items: [...cartItems],
                total: cartTotal,
                details: deliveryDetails
            })
            setOrderDate(new Date().toLocaleString())

            setIsSubmitting(false)
            setIsSuccess(true)
            clearCart()
        } catch (error) {
            console.error("Checkout Error:", error)
            alert("Payment or Checkout failed. Please try again.")
            setIsSubmitting(false)
        }
    }

    return (
        <div className="pt-32 pb-20 bg-surface dark:bg-slate-950 min-h-screen transition-colors duration-300">
            <div className="container-custom">
                <Link href="/cart" className="inline-flex items-center gap-2 text-muted dark:text-gray-400 hover:text-primary-500 transition-colors mb-8 font-medium">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Cart
                </Link>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={(e) => void handleSubmit(e)} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 transition-colors">
                            <h2 className="text-2xl font-bold text-secondary-500 dark:text-white mb-6 transition-colors">Delivery Details</h2>
                            
                            <div className="grid md:grid-cols-2 gap-6 mb-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-secondary-500 dark:text-white transition-colors">Full Name</label>
                                    <input name="name" required type="text" className="w-full px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border-transparent dark:text-white focus:bg-white dark:focus:bg-slate-700 focus:border-primary-500 transition-all outline-none" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-secondary-500 dark:text-white transition-colors">Phone Number</label>
                                    <input name="phone" required type="tel" className="w-full px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border-transparent dark:text-white focus:bg-white dark:focus:bg-slate-700 focus:border-primary-500 transition-all outline-none" placeholder="+91 XXXXX XXXXX" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-secondary-500 dark:text-white transition-colors">Delivery Address</label>
                                    <textarea name="address" required rows={3} className="w-full px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 border-transparent dark:text-white focus:bg-white dark:focus:bg-slate-700 focus:border-primary-500 transition-all outline-none resize-none" placeholder="Enter your full address in Coimbatore"></textarea>
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-secondary-500 dark:text-white mb-6 transition-colors">Payment Method</h2>
                            <div className="grid sm:grid-cols-2 gap-4 mb-8">
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod('cod')}
                                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${paymentMethod === 'cod' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10' : 'border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700'}`}
                                >
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${paymentMethod === 'cod' ? 'bg-primary-500 text-white' : 'bg-surface dark:bg-slate-800 text-muted dark:text-gray-400'}`}>
                                        <Banknote className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-secondary-500 dark:text-white transition-colors">Cash on Delivery</div>
                                        <div className="text-xs text-muted dark:text-gray-400 transition-colors">Pay when you receive</div>
                                    </div>
                                </button>
                                
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod('gpay')}
                                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${paymentMethod === 'gpay' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10' : 'border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700'}`}
                                >
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${paymentMethod === 'gpay' ? 'bg-primary-500 text-white' : 'bg-surface dark:bg-slate-800 text-muted dark:text-gray-400'}`}>
                                        <CreditCard className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-secondary-500 dark:text-white transition-colors">GPay</div>
                                        <div className="text-xs text-muted dark:text-gray-400 transition-colors">Scan QR on delivery</div>
                                    </div>
                                </button>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full btn-primary justify-center py-4 text-lg hover:shadow-glow ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? 'Processing...' : `Place Order • ₹${cartTotal}`}
                            </button>
                        </form>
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
                                    <span>Subtotal</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                <div className="flex justify-between text-muted dark:text-gray-400 text-sm transition-colors">
                                    <span>Delivery Fee</span>
                                    <span className="text-green-500 dark:text-green-400 font-medium transition-colors">Free</span>
                                </div>
                                <div className="pt-3 flex justify-between items-center border-t border-gray-100 dark:border-slate-800 mb-6 transition-colors">
                                    <span className="font-bold text-secondary-500 dark:text-white transition-colors">Total to Pay</span>
                                    <span className="text-xl font-bold text-primary-600 dark:text-primary-400 transition-colors">₹{cartTotal}</span>
                                </div>

                                {/* Dynamic GPay QR Section */}
                                {paymentMethod === 'gpay' && (
                                    <div className="bg-primary-50 dark:bg-primary-900/10 rounded-2xl p-4 text-center border border-primary-100 dark:border-primary-900/30 animate-in fade-in slide-in-from-bottom-2 duration-300 transition-colors">
                                        <p className="text-sm text-secondary-500 dark:text-white font-medium mb-3 transition-colors">Pay securely via GPay</p>
                                        <div className="bg-white p-3 rounded-xl inline-block shadow-sm relative">
                                            <Image 
                                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=nithishsullan309-1@oksbi&pn=Sri%20Ayyanar%20Medical%20Store%26am=${cartTotal}%26cu=INR`} 
                                                alt="GPay QR Code" 
                                                width={128}
                                                height={128}
                                                className="mx-auto"
                                            />
                                        </div>
                                        <p className="text-xs text-muted mt-3 font-medium">Scan to pay exactly ₹{cartTotal}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
