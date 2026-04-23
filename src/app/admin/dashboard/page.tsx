'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
    ShieldCheck, LogOut, Package, ChevronDown, ChevronUp,
    RefreshCw, IndianRupee, User, Phone, MapPin, Calendar,
    CheckCircle2, Clock, XCircle, AlertCircle
} from 'lucide-react'

interface OrderItem {
    id: number
    medicine_name: string
    type: string
    dosage: string
    quantity: number
    price: number
}

interface Order {
    id: number
    customer_name: string
    customer_phone: string
    customer_email: string
    customer_address: string
    total: number
    payment_method: string
    payment_status: string
    created_at: string
    items?: OrderItem[]
}

function PaymentBadge({ status, method }: { status: string; method: string }) {
    if (status === 'paid') return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs font-semibold">
            <CheckCircle2 className="w-3 h-3" /> Paid
        </span>
    )
    if (method === 'cod') return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 text-xs font-semibold">
            <Clock className="w-3 h-3" /> COD
        </span>
    )
    return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 text-xs font-semibold">
            <AlertCircle className="w-3 h-3" /> Pending
        </span>
    )
}

function formatDate(dateStr: string) {
    try {
        return new Date(dateStr).toLocaleString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit', hour12: true
        })
    } catch {
        return dateStr
    }
}

export default function AdminDashboard() {
    const [orders, setOrders] = useState<Order[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [expandedOrder, setExpandedOrder] = useState<number | null>(null)
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const router = useRouter()

    const fetchOrders = useCallback(async () => {
        setIsLoading(true)
        try {
            const res = await fetch('/api/admin/orders')
            if (res.status === 401) {
                router.replace('/admin')
                return
            }
            const data = await res.json()
            setOrders(data.orders ?? [])
        } catch {
            console.error('Failed to load orders')
        } finally {
            setIsLoading(false)
        }
    }, [router])

    useEffect(() => { fetchOrders() }, [fetchOrders])

    const handleLogout = async () => {
        setIsLoggingOut(true)
        await fetch('/api/admin/logout', { method: 'POST' })
        router.replace('/admin')
    }

    const totalRevenue = orders
        .filter(o => o.payment_status === 'paid' || o.payment_method === 'cod')
        .reduce((sum, o) => sum + o.total, 0)
    const paidCount = orders.filter(o => o.payment_status === 'paid').length
    const codCount = orders.filter(o => o.payment_method === 'cod').length

    return (
        <div className="min-h-screen bg-surface dark:bg-slate-950 transition-colors">
            {/* Header */}
            <header className="bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 shadow-soft sticky top-0 z-10 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-secondary-500 flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-secondary-500 dark:text-white text-lg leading-tight">Admin Panel</h1>
                            <p className="text-xs text-muted dark:text-gray-400">Sri Ayyanar Medical Store</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={fetchOrders}
                            className="p-2 rounded-lg hover:bg-surface dark:hover:bg-slate-800 text-muted hover:text-primary-500 transition-colors"
                            aria-label="Refresh orders"
                        >
                            <RefreshCw className="w-4 h-4" />
                        </button>
                        <button
                            id="admin-logout-btn"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface dark:bg-slate-800 text-secondary-500 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 font-medium text-sm transition-all"
                        >
                            <LogOut className="w-4 h-4" />
                            {isLoggingOut ? 'Logging out...' : 'Logout'}
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Orders', value: orders.length, icon: Package, color: 'text-primary-500 bg-primary-50 dark:bg-primary-900/20' },
                        { label: 'Online Paid', value: paidCount, icon: CheckCircle2, color: 'text-green-500 bg-green-50 dark:bg-green-900/20' },
                        { label: 'Cash on Delivery', value: codCount, icon: Clock, color: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' },
                        { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: IndianRupee, color: 'text-secondary-500 bg-secondary-50 dark:bg-slate-800' },
                    ].map(stat => (
                        <div key={stat.label} className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 transition-colors">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <div className="text-2xl font-bold text-secondary-500 dark:text-white">{stat.value}</div>
                            <div className="text-xs text-muted dark:text-gray-400 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Orders Table */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 overflow-hidden transition-colors">
                    <div className="px-6 py-5 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-secondary-500 dark:text-white">All Orders</h2>
                        <span className="text-sm text-muted dark:text-gray-400">{orders.length} total</span>
                    </div>

                    {isLoading ? (
                        <div className="p-12 text-center">
                            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                            <p className="text-muted dark:text-gray-400">Loading orders...</p>
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="p-12 text-center">
                            <Package className="w-12 h-12 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
                            <p className="text-muted dark:text-gray-400 text-lg">No orders yet</p>
                            <p className="text-sm text-muted dark:text-gray-500 mt-1">Orders will appear here once customers start placing them</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-surface dark:bg-slate-800/50 text-muted dark:text-gray-400 text-xs font-semibold uppercase tracking-wider border-b border-gray-100 dark:border-slate-800">
                                        <th className="px-6 py-3">#</th>
                                        <th className="px-6 py-3">Customer</th>
                                        <th className="px-6 py-3">Amount</th>
                                        <th className="px-6 py-3">Payment</th>
                                        <th className="px-6 py-3">Date & Time</th>
                                        <th className="px-6 py-3 text-center">Details</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50 dark:divide-slate-800">
                                    {orders.map(order => (
                                        <>
                                            <tr
                                                key={order.id}
                                                className="hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors cursor-pointer"
                                                onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                                            >
                                                <td className="px-6 py-4 text-sm font-mono text-muted dark:text-gray-400">#{order.id}</td>
                                                <td className="px-6 py-4">
                                                    <div className="font-semibold text-secondary-500 dark:text-white text-sm">{order.customer_name}</div>
                                                    <div className="text-xs text-muted dark:text-gray-400">{order.customer_phone}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="font-bold text-primary-600 dark:text-primary-400">₹{order.total.toLocaleString('en-IN')}</span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <PaymentBadge status={order.payment_status} method={order.payment_method} />
                                                </td>
                                                <td className="px-6 py-4 text-sm text-muted dark:text-gray-400 whitespace-nowrap">
                                                    {formatDate(order.created_at)}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button className="p-1.5 rounded-lg hover:bg-surface dark:hover:bg-slate-700 text-muted transition-colors">
                                                        {expandedOrder === order.id
                                                            ? <ChevronUp className="w-4 h-4" />
                                                            : <ChevronDown className="w-4 h-4" />
                                                        }
                                                    </button>
                                                </td>
                                            </tr>

                                            {/* Expanded detail row */}
                                            {expandedOrder === order.id && (
                                                <tr key={`${order.id}-detail`} className="bg-surface dark:bg-slate-800/30">
                                                    <td colSpan={6} className="px-6 py-5">
                                                        <div className="grid md:grid-cols-2 gap-6">
                                                            {/* Customer info */}
                                                            <div className="space-y-3">
                                                                <h4 className="font-semibold text-secondary-500 dark:text-white text-sm mb-2">Customer Details</h4>
                                                                <div className="flex items-start gap-2 text-sm">
                                                                    <User className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                                                                    <span className="text-secondary-500 dark:text-gray-300">{order.customer_name}</span>
                                                                </div>
                                                                <div className="flex items-start gap-2 text-sm">
                                                                    <Phone className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                                                                    <span className="text-secondary-500 dark:text-gray-300">{order.customer_phone}</span>
                                                                </div>
                                                                {order.customer_email && (
                                                                    <div className="flex items-start gap-2 text-sm">
                                                                        <Calendar className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                                                                        <span className="text-secondary-500 dark:text-gray-300">{order.customer_email}</span>
                                                                    </div>
                                                                )}
                                                                <div className="flex items-start gap-2 text-sm">
                                                                    <MapPin className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                                                                    <span className="text-secondary-500 dark:text-gray-300 whitespace-pre-line">{order.customer_address}</span>
                                                                </div>
                                                            </div>

                                                            {/* Order items */}
                                                            <div>
                                                                <h4 className="font-semibold text-secondary-500 dark:text-white text-sm mb-2">Order Items</h4>
                                                                <div className="space-y-2">
                                                                    {order.items?.map(item => (
                                                                        <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-slate-700 last:border-0">
                                                                            <div>
                                                                                <div className="text-sm font-medium text-secondary-500 dark:text-white">{item.medicine_name}</div>
                                                                                <div className="text-xs text-muted dark:text-gray-400">{item.type} • {item.dosage} × {item.quantity}</div>
                                                                            </div>
                                                                            <div className="font-semibold text-sm text-primary-600 dark:text-primary-400">
                                                                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                    <div className="flex justify-between pt-2 font-bold text-secondary-500 dark:text-white text-sm">
                                                                        <span>Total</span>
                                                                        <span className="text-primary-600 dark:text-primary-400">₹{order.total.toLocaleString('en-IN')}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
