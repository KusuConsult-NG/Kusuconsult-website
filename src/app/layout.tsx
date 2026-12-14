import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Newsreader, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const serif = Newsreader({
    subsets: ['latin'],
    variable: '--font-serif',
    style: ['normal', 'italic'],
    display: 'swap',
})
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
    title: 'KusuConsult — Software for public services, markets and communities',
    description:
        'KusuConsult is a software studio in Jos, Nigeria. Since 2017 we have designed and built platforms for government, agriculture, healthcare, commerce and Web3.',
    icons: {
        icon: '/icon.jpeg',
    },
}

export const viewport: Viewport = {
    themeColor: '#2B2A27',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
            <body className="overflow-x-hidden">
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    )
}
