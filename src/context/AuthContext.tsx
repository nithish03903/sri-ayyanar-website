'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { useSession, signOut } from 'next-auth/react'
import LoginModal from '@/components/ui/LoginModal'

interface AuthContextType {
    isLoggedIn: boolean
    user: {
        id?: string
        name?: string | null
        email?: string | null
        image?: string | null
        phone?: string | null
        address?: string | null
    } | null
    logout: () => void
    openLoginModal: () => void
    closeLoginModal: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const { data: session, status } = useSession()
    const [isModalOpen, setIsModalOpen] = useState(false)

    const isLoggedIn = status === 'authenticated' && !!session?.user

    const logout = useCallback(async () => {
        await signOut({ redirect: false })
    }, [])

    const openLoginModal = useCallback(() => setIsModalOpen(true), [])
    const closeLoginModal = useCallback(() => setIsModalOpen(false), [])

    return (
        <AuthContext.Provider
            value={{
                isLoggedIn,
                user: session?.user ?? null,
                logout,
                openLoginModal,
                closeLoginModal,
            }}
        >
            {children}
            <LoginModal isOpen={isModalOpen} onClose={closeLoginModal} />
        </AuthContext.Provider>
    )
}

export function useAuth(): AuthContextType {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
