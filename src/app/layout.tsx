import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk } from 'next/font/google'
import './globals.css'

import { company } from '@/content/site'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

const title = 'AI and Software Solutions Company in Jos, Plateau State, Nigeria | KusuConsult'
const description =
    'KusuConsult builds AI assistants, custom software and digital systems for government and business in Jos, Plateau State and across Nigeria. Free first consultation.'

export const metadata: Metadata = {
    metadataBase: new URL(company.url),
    title: { default: title, template: '%s | KusuConsult' },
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
