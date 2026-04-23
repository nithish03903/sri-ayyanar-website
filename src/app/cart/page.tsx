'use client'

import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react'

export default function CartPage() {
    const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart()
    const { isLoggedIn, openLoginModal } = useAuth()
    const router = useRouter()

    const discount = cartTotal >= 500 ? cartTotal * 0.2 : 0
    const finalTotal = cartTotal - discount
    const amountNeededForDiscount = 500 - cartTotal

    if (cartItems.length === 0) {
        return (
            <div className="pt-32 pb-20 container-custom min-h-[60vh] flex flex-col items-center justify-center">
                <div className="w-24 h-24 bg-primary-50 dark:bg-primary-900/30 rounded-full flex items-center justify-center mb-6 text-primary-500 shadow-soft dark:shadow-none transition-colors">
                    <ShoppingBag className="w-12 h-12" />
                </div>
                <h1 className="text-3xl font-heading font-bold text-secondary-500 dark:text-white mb-4 transition-colors">Your Cart is Empty</h1>
                <p className="text-muted dark:text-gray-400 mb-8 text-center max-w-md transition-colors">Looks like you haven't added any medicines to your cart yet.</p>
                <Link href="/medicines" className="btn-primary">
                    Browse Medicines
                </Link>
            </div>
        )
    }

    return (
        <div className="pt-32 pb-20 bg-surface dark:bg-slate-950 min-h-screen transition-colors duration-300">
            <div className="container-custom">
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary-500 dark:text-white mb-8 transition-colors">Shopping Cart</h1>
                
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft dark:shadow-none flex flex-col sm:flex-row gap-6 items-center border border-gray-100 dark:border-slate-800 transition-colors">
                                <div className="flex-1 w-full text-center sm:text-left">
                                    <h3 className="text-xl font-bold text-secondary-500 dark:text-white mb-1 transition-colors">{item.name}</h3>
                                    <p className="text-sm text-muted dark:text-gray-400 mb-3 transition-colors">{item.type} • {item.dosage}</p>
                                    <div className="text-lg font-bold text-primary-600 dark:text-primary-400 transition-colors">₹{item.mrp}</div>
                                </div>
                                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-4 sm:pt-0 border-gray-100 dark:border-slate-800 transition-colors">
                                    <div className="flex items-center gap-3 bg-surface dark:bg-slate-800 rounded-xl p-1 transition-colors">
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-slate-700 text-secondary-500 dark:text-white hover:text-primary-500 shadow-sm transition-colors"
                                            aria-label="Decrease quantity"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-6 text-center font-semibold text-secondary-500 dark:text-white transition-colors">{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-slate-700 text-secondary-500 dark:text-white hover:text-primary-500 shadow-sm transition-colors"
                                            aria-label="Increase quantity"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <button 
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        aria-label="Remove item"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 sticky top-28 transition-colors">
                            <h2 className="text-xl font-bold text-secondary-500 dark:text-white mb-6 transition-colors">Order Summary</h2>
                            
                            {/* Discount Message */}
                            <div className={`mb-6 p-4 rounded-xl text-sm font-medium border ${cartTotal >= 500 ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30' : 'bg-primary-50 text-primary-700 border-primary-200 dark:bg-primary-900/20 dark:text-primary-400 dark:border-primary-900/30'}`}>
                                {cartTotal >= 500 
                                    ? "🎉 You've unlocked 20% OFF on orders above ₹500!" 
                                    : `Add ₹${amountNeededForDiscount.toFixed(0)} more to unlock 20% OFF!`}
                            </div>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-muted dark:text-gray-400 transition-colors">
                                    <span>Medicines MRP Total</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-green-600 dark:text-green-400 font-medium transition-colors">
                                        <span>Discount (20%)</span>
                                        <span>-₹{discount.toFixed(0)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-muted dark:text-gray-400 transition-colors">
                                    <span>Delivery Fee</span>
                                    <span className="text-xs mt-0.5 text-right">(Calculated at checkout)</span>
                                </div>
                                <div className="pt-4 border-t border-gray-100 dark:border-slate-800 transition-colors">
                                    <div className="flex justify-between items-center">
                                        <span className="text-lg font-bold text-secondary-500 dark:text-white transition-colors">Total</span>
                                        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400 transition-colors">₹{finalTotal.toFixed(0)}</span>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={() => {
                                    if (isLoggedIn) {
                                        router.push('/checkout')
                                    } else {
                                        openLoginModal()
                                    }
                                }}
                                className="btn-primary w-full justify-center py-4 text-lg group mt-6"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
