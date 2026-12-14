'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'

const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Work', href: '/#projects' },
    { name: 'Approach', href: '/#approach' },
    { name: 'Studio', href: '/#about' },
    { name: 'Contact', href: '/#contact' },
]

export function Wordmark({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
    return (
        <span className="flex items-center gap-3">
            <span className="relative block h-8 w-8 overflow-hidden rounded-[3px] bg-night ring-1 ring-cream/10">
                <Image src="/images/mark.png" alt="" fill sizes="32px" className="object-cover" priority />
            </span>
            <span
                className={`text-[17px] font-semibold tracking-[-0.02em] ${tone === 'dark' ? 'text-ink' : 'text-cream'}`}
            >
                KusuConsult
            </span>
        </span>
    )
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
    }, [open])

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || open ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent'
            }`}
        >
            <nav className="container-site flex h-[72px] items-center justify-between" aria-label="Main">
                <Link href="/" aria-label="KusuConsult home" onClick={() => setOpen(false)}>
                    <Wordmark />
                </Link>

                <div className="hidden items-center gap-10 md:flex">
                    <ul className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="link-underline text-[15px] text-ink/75 hover:text-ink">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link
                        href="/#contact"
                        className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-paper transition-colors hover:bg-brand-deep"
                    >
                        Start a project
                    </Link>
                </div>

                <button
                    type="button"
                    className="relative -mr-2 flex h-10 w-10 items-center justify-center md:hidden"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    <span
                        className={`absolute h-px w-6 bg-ink transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[4px]'}`}
                    />
                    <span
                        className={`absolute h-px w-6 bg-ink transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[4px]'}`}
                    />
                </button>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-x-0 bottom-0 top-[72px] bg-paper md:hidden"
                    >
                        <ul className="container-site flex flex-col pt-6">
                            {navLinks.map((link, i) => (
                                <li key={link.name} className="border-b border-line">
                                    <Link
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className="flex items-baseline justify-between py-5"
                                    >
                                        <span className="display text-4xl">{link.name}</span>
                                        <span className="eyebrow text-stone">0{i + 1}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="container-site mt-10">
                            <Link
                                href="/#contact"
                                onClick={() => setOpen(false)}
                                className="block rounded-full bg-ink py-4 text-center font-medium text-paper"
                            >
                                Start a project
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
