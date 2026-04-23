'use client'

import { useState, useMemo, useEffect } from 'react'
import { Search, Filter, ShoppingCart, Info, CheckCircle2, AlertCircle, XCircle } from 'lucide-react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import { MedicineRowSkeleton } from '@/components/ui/SkeletonLoader'

// Define the medicine interface
interface Medicine {
    id: string
    name: string
    category: string
    subcategory: string
    type: 'Tablet' | 'Syrup' | 'Capsule' | 'Injection' | 'Cream' | 'Device' | 'Shampoo' | 'Lotion' | 'Oil'
    dosage: string
    mrp: number
    requiresPrescription?: boolean
    manufacturingDate?: string
    expiryDate?: string
    inStock: boolean
    description: string
}

// Comprehensive Medicine Dataset
const medicineData: Medicine[] = [
    // OTC Medicines
    { id: '1', name: 'Paracetamol', category: 'OTC Medicines', subcategory: 'Pain Relief', type: 'Tablet', dosage: '500mg', mrp: 20, inStock: true, description: 'Used for fever and mild to moderate pain relief.' },
    { id: '2', name: 'Dolo 650', category: 'OTC Medicines', subcategory: 'Fever', type: 'Tablet', dosage: '650mg', mrp: 30, inStock: true, description: 'Effective for high fever and body aches.' },
    { id: '3', name: 'Benadryl', category: 'OTC Medicines', subcategory: 'Cold & Cough', type: 'Syrup', dosage: '100ml', mrp: 120, inStock: true, description: 'Cough suppressant and allergy relief.' },
    { id: '4', name: 'Digene', category: 'OTC Medicines', subcategory: 'Digestive Health', type: 'Tablet', dosage: '10mg', mrp: 15, inStock: true, description: 'Antacid for acidity and gas relief.' },
    { id: '5', name: 'Volini Gel', category: 'OTC Medicines', subcategory: 'Pain Relief', type: 'Cream', dosage: '30g', mrp: 95, inStock: true, description: 'Pain relief gel for muscle and joint pain.' },

    // Prescription Drugs
    { id: '6', name: 'Amoxicillin', category: 'Prescription Drugs', subcategory: 'Antibiotics', type: 'Capsule', dosage: '500mg', mrp: 150, inStock: true, description: 'Antibiotic used to treat various bacterial infections.' },
    { id: '7', name: 'Metformin', category: 'Prescription Drugs', subcategory: 'Diabetic Medicines', type: 'Tablet', dosage: '500mg', mrp: 80, inStock: true, description: 'First-line medication for type 2 diabetes.' },
    { id: '8', name: 'Atorvastatin', category: 'Prescription Drugs', subcategory: 'Cardiac Care', type: 'Tablet', dosage: '10mg', mrp: 210, inStock: true, description: 'Used to lower cholesterol and prevent heart disease.' },
    { id: '9', name: 'Alprazolam (Sleeping Dose)', category: 'Prescription Drugs', subcategory: 'Psychiatric (Sleeping Dose)', type: 'Tablet', dosage: '0.25mg', mrp: 65, requiresPrescription: true, inStock: true, description: 'Medication used for anxiety and panic disorders.' },
    { id: '10', name: 'Zolpidem', category: 'Prescription Drugs', subcategory: 'Psychiatric (Sleeping Dose)', type: 'Tablet', dosage: '10mg', mrp: 140, requiresPrescription: true, inStock: true, description: 'Short-term treatment of sleeping problems (insomnia).' },
    { id: 's1', name: 'Clonazepam', category: 'Prescription Drugs', subcategory: 'Psychiatric (Sleeping Dose)', type: 'Tablet', dosage: '0.5mg', mrp: 85, requiresPrescription: true, inStock: true, description: 'Prescription medicine to treat panic disorder and seizures.' },

    // Wellness & Supplements
    { id: '11', name: 'Zincovit', category: 'Wellness & Supplements', subcategory: 'Multivitamins', type: 'Tablet', dosage: 'Strip of 15', mrp: 105, inStock: true, description: 'Multivitamin and multimineral supplement.' },
    { id: '12', name: 'Revital H', category: 'Wellness & Supplements', subcategory: 'Immunity Boosters', type: 'Capsule', dosage: '30 Caps', mrp: 310, inStock: true, description: 'Daily health supplement for energy and focus.' },
    { id: '13', name: 'Shelcal 500', category: 'Wellness & Supplements', subcategory: 'Calcium', type: 'Tablet', dosage: '500mg', mrp: 90, inStock: true, description: 'Calcium and Vitamin D3 supplement for bone health.' },

    // Baby & Mother Care
    { id: '14', name: 'Johnson & Johnson Baby Wipes', category: 'Baby & Mother Care', subcategory: 'Hygiene', type: 'Device', dosage: 'Pack of 20', mrp: 85, inStock: true, description: 'Gentle wipes for baby skin.' },
    { id: '15', name: 'Himalaya Baby Wipes', category: 'Baby & Mother Care', subcategory: 'Hygiene', type: 'Device', dosage: 'Pack of 72', mrp: 280, inStock: true, description: 'Gentle wipes for baby skin.' },
    { id: '16', name: 'Himalaya Baby Wipes', category: 'Baby & Mother Care', subcategory: 'Hygiene', type: 'Device', dosage: 'Pack of 12', mrp: 48, inStock: true, description: 'Gentle wipes for baby skin.' },
    { id: '17', name: 'Himalaya Baby Shampoo', category: 'Baby & Mother Care', subcategory: 'Hygiene', type: 'Shampoo', dosage: '100ml', mrp: 106, inStock: true, description: 'Baby shampoo for hair and skin care.' },
    { id: '18', name: 'Himalaya Baby Lotion', category: 'Baby & Mother Care', subcategory: 'Hygiene', type: 'Lotion', dosage: '100ml', mrp: 115, inStock: true, description: 'Gentle Baby Body Lotion' },
    { id: '19', name: 'Himalaya Hair Oil', category: 'Baby & Mother Care', subcategory: 'Hygiene', type: 'Oil', dosage: '50ml', mrp: 85, inStock: true, description: 'Gentle hair oil for hair and skin care.' },
    // Healthcare Devices
    { id: '20', name: 'Omron BP Monitor', category: 'Healthcare Devices', subcategory: 'BP Monitors', type: 'Device', dosage: 'Digital', mrp: 2450, inStock: true, description: 'Highly accurate automatic blood pressure monitor.' },
    { id: '21', name: 'Dr. Morepen Glucometer', category: 'Healthcare Devices', subcategory: 'Glucometers', type: 'Device', dosage: 'Starter Kit', mrp: 850, inStock: true, description: 'Blood glucose monitoring system.' },
    { id: '22', name: 'Digital Thermometer', category: 'Healthcare Devices', subcategory: 'Thermometers', type: 'Device', dosage: 'C/F', mrp: 150, inStock: true, description: 'Fast and accurate body temperature reading.' },
]

interface MedicineListProps {
    initialCategory?: string
}

export default function MedicineList({ initialCategory }: MedicineListProps) {
    const searchParams = useSearchParams()
    const router = useRouter()
    const urlSearch = searchParams.get('search') || ''
    
    const [searchTerm, setSearchTerm] = useState(urlSearch)
    const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'All')
    const [isLoading, setIsLoading] = useState(true)
    const [prescriptionModal, setPrescriptionModal] = useState<{ isOpen: boolean; medicine: Medicine | null }>({ isOpen: false, medicine: null })
    const [uploadedFile, setUploadedFile] = useState<File | null>(null)
    const { addToCart, cartItems } = useCart()
    const { isLoggedIn, openLoginModal } = useAuth()

    // Sync state with URL if it changes (e.g., from header search)
    useEffect(() => {
        setSearchTerm(urlSearch)
        // Simulate loading on search change
        setIsLoading(true)
        const timer = setTimeout(() => setIsLoading(false), 800)
        return () => clearTimeout(timer)
    }, [urlSearch])

    const handleSearchChange = (value: string) => {
        setSearchTerm(value)
        // Simulate loading on typing (debounce-like)
        setIsLoading(true)
        const params = new URLSearchParams(searchParams.toString())
        if (value) params.set('search', value)
        else params.delete('search')
        router.replace(`/medicines?${params.toString()}`, { scroll: false })
    }

    const categories = ['All', 'OTC Medicines', 'Prescription Drugs', 'Wellness & Supplements', 'Baby & Mother Care', 'Healthcare Devices', 'Personal Care']

    const filteredMedicines = useMemo(() => {
        return medicineData.filter(med => {
            const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                med.subcategory.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory
            return matchesSearch && matchesCategory
        })
    }, [searchTerm, selectedCategory])

    return (
        <div className="w-full">
            {/* Search and Filter Bar */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 p-6 mb-8 transition-colors">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Search Input */}
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                            type="text"
                            placeholder="Search by medicine name or usage..."
                            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-surface dark:bg-slate-800 border-transparent focus:bg-white dark:focus:bg-slate-700 focus:border-primary-500 transition-all outline-none text-secondary-500 dark:text-white"
                            value={searchTerm}
                            onChange={(e) => handleSearchChange(e.target.value)}
                        />
                        {searchTerm && (
                            <button 
                                onClick={() => handleSearchChange('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary-500 transition-colors"
                            >
                                <XCircle className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    {/* Category Filter */}
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <select
                            className="w-full pl-12 pr-10 py-3 rounded-2xl bg-surface dark:bg-slate-800 border-transparent focus:bg-white dark:focus:bg-slate-700 focus:border-primary-500 transition-all outline-none text-secondary-500 dark:text-white appearance-none"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat} className="bg-white dark:bg-slate-900">{cat}</option>
                            ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted dark:text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Medicine Table */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-soft dark:shadow-none border border-gray-100 dark:border-slate-800 overflow-hidden transition-colors">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-surface dark:bg-slate-800/50 text-secondary-500 dark:text-gray-200 font-heading border-b border-gray-100 dark:border-slate-800 transition-colors">
                                <th className="px-6 py-4 font-semibold text-sm">Medicine Name</th>
                                <th className="px-6 py-4 font-semibold text-sm">Category</th>
                                <th className="px-6 py-4 font-semibold text-sm">Type/Dosage</th>
                                <th className="px-6 py-4 font-semibold text-sm">MRP</th>
                                <th className="px-6 py-4 font-semibold text-sm">Status</th>
                                <th className="px-6 py-4 font-semibold text-sm text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <MedicineRowSkeleton key={i} />
                                ))
                             ) : filteredMedicines.length > 0 ? (
                                filteredMedicines.map((med, index) => {
                                    const inCart = cartItems.find(item => item.id === med.id)
                                    return (
                                        <motion.tr 
                                            key={med.id} 
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors group border-b border-gray-50 dark:border-slate-800/50"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-semibold text-secondary-500 dark:text-white transition-colors">{med.name}</span>
                                                    <span className="text-xs text-muted dark:text-gray-400">{med.subcategory}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm text-secondary-500 dark:text-gray-300">{med.category}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-secondary-500 dark:text-gray-300">{med.type}</span>
                                                    <span className="text-xs text-muted dark:text-gray-400">{med.dosage}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-primary-600 dark:text-primary-400">₹{med.mrp}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {med.inStock ? (
                                                    <div className="flex items-center gap-1.5 text-xs font-medium text-green-600">
                                                        <CheckCircle2 className="w-4 h-4" />
                                                        In Stock
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-1.5 text-xs font-medium text-red-500">
                                                        <AlertCircle className="w-4 h-4" />
                                                        Out of Stock
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => {
                                                        if (!med.inStock) return
                                                        if (!isLoggedIn) {
                                                            openLoginModal()
                                                            return
                                                        }
                                                        if (med.requiresPrescription) {
                                                            setPrescriptionModal({ isOpen: true, medicine: med })
                                                        } else {
                                                            addToCart({ id: med.id, name: med.name, mrp: med.mrp, type: med.type, dosage: med.dosage })
                                                        }
                                                    }}
                                                    disabled={!med.inStock || !!inCart}
                                                    className={`inline-flex items-center justify-center gap-2 px-4 py-2 w-28 rounded-xl text-white text-sm font-semibold transition-all shadow-sm ${!med.inStock ? 'bg-gray-300 cursor-not-allowed text-gray-500' : inCart ? 'bg-green-500 hover:bg-green-600' : 'bg-primary-500 hover:bg-primary-600 hover:shadow-glow'}`}
                                                >
                                                    {inCart ? (
                                                        <>
                                                            <CheckCircle2 className="w-4 h-4" />
                                                            Added
                                                        </>
                                                    ) : (
                                                        <>
                                                            <ShoppingCart className="w-4 h-4" />
                                                            {med.requiresPrescription ? 'Upload Rx' : 'Add'}
                                                        </>
                                                    )}
                                                </motion.button>
                                            </td>
                                        </motion.tr>
                                    )
                                })) : (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-muted">
                                        <div className="flex flex-col items-center gap-3">
                                            <AlertCircle className="w-12 h-12 text-gray-300" />
                                            <p className="text-lg">No medicines found matching your search.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination / Load More (Optional) */}
            <div className="mt-8 text-center text-muted text-sm italic">
                * Prices are subject to change. Please contact us for the latest availability.
            </div>

            {/* Prescription Modal */}
            {prescriptionModal.isOpen && prescriptionModal.medicine && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative border border-gray-100 dark:border-slate-800 transition-colors">
                        <h3 className="text-2xl font-bold text-secondary-500 dark:text-white mb-2 transition-colors">Prescription Required</h3>
                        <p className="text-muted dark:text-gray-400 text-sm mb-6 transition-colors">
                            <strong>{prescriptionModal.medicine.name}</strong> requires a valid doctor's prescription. Please upload an image of your prescription to proceed.
                        </p>
                        
                        <div className="border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-2xl p-6 text-center mb-6 bg-surface dark:bg-slate-800/50 transition-colors">
                            <input
                                type="file"
                                accept="image/*,.pdf"
                                id="prescription-upload"
                                className="hidden"
                                onChange={(e) => setUploadedFile(e.target.files?.[0] || null)}
                            />
                            <label
                                htmlFor="prescription-upload"
                                className="cursor-pointer flex flex-col items-center justify-center gap-3"
                            >
                                <div className="w-12 h-12 rounded-full bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary-500 transition-colors">
                                    <Info className="w-6 h-6" />
                                </div>
                                <span className="font-semibold text-primary-500 dark:text-primary-400">
                                    {uploadedFile ? uploadedFile.name : 'Click to Upload Document'}
                                </span>
                                <span className="text-xs text-muted dark:text-gray-400">Supports JPG, PNG, PDF (Max 5MB)</span>
                            </label>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    setPrescriptionModal({ isOpen: false, medicine: null })
                                    setUploadedFile(null)
                                }}
                                className="flex-1 px-4 py-3 rounded-xl bg-surface dark:bg-slate-800 text-secondary-500 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    if (uploadedFile && prescriptionModal.medicine) {
                                        addToCart({ 
                                            id: prescriptionModal.medicine.id, 
                                            name: prescriptionModal.medicine.name, 
                                            mrp: prescriptionModal.medicine.mrp, 
                                            type: prescriptionModal.medicine.type, 
                                            dosage: prescriptionModal.medicine.dosage 
                                        })
                                        setPrescriptionModal({ isOpen: false, medicine: null })
                                        setUploadedFile(null)
                                    }
                                }}
                                disabled={!uploadedFile}
                                className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all ${uploadedFile ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-sm hover:shadow-glow' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
