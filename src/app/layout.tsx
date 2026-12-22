import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk } from 'next/font/google'
import './globals.css'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

const title = 'KusuConsult | Software for public services, markets and communities'
const description =
    'KusuConsult is a technology consultancy in Jos, Nigeria. Since 2017 we have designed and built software for government, agriculture, healthcare, commerce and Web3.'

export const metadata: Metadata = {
    metadataBase: new URL('https://www.kusuconsult.com'),
    title,
    description,
    openGraph: { title, description, siteName: 'KusuConsult', type: 'website', locale: 'en_NG' },
    twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = {
    themeColor: '#0D161D',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={sans.variable}>
            <body>
                <a
                    href="#main"
                    className="sr-only z-[60] rounded-control bg-brand px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
                >
                    Skip to content
                </a>
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    )
}
