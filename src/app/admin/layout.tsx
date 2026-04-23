import type { ReactNode } from 'react'

export const metadata = {
    title: 'Admin Panel — Sri Ayyanar Medical Store',
    robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-surface dark:bg-slate-950 transition-colors">
            {children}
        </div>
    )
}
