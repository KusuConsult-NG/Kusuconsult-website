'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { navigation } from '@/content/site'
import Wordmark from './Wordmark'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    useEffect(() => {
        if (!open) return
        const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
        const desktop = window.matchMedia('(min-width: 768px)')
        const onResize = () => desktop.matches && setOpen(false)

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKeyDown)
        desktop.addEventListener('change', onResize)
        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', onKeyDown)
            desktop.removeEventListener('change', onResize)
        }
    }, [open])

    return (
        <header className="on-dark sticky top-0 z-50 border-b border-night-line bg-night text-white">
            <nav className="container-site flex h-[68px] items-center justify-between" aria-label="Main">
                <Link href="/" aria-label="KusuConsult home" onClick={close}>
                    <Wordmark />
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    {navigation.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="py-3 text-[15px] text-night-muted transition-colors hover:text-white"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/#contact"
                        className="rounded-control border border-night-muted/60 px-4 py-2 text-[15px] font-semibold transition-colors hover:border-white hover:bg-white hover:text-ink"
                    >
                        Contact us
                    </Link>
                </div>

                <button
                    type="button"
                    className="-mr-3 flex h-12 w-12 items-center justify-center md:hidden"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? <X aria-hidden /> : <Menu aria-hidden />}
                </button>
            </nav>

            <div
                id="mobile-menu"
                hidden={!open}
                className="fixed inset-x-0 bottom-0 top-[69px] overflow-y-auto bg-night md:hidden"
            >
                <ul className="container-site pt-4">
                    {navigation.map((link) => (
                        <li key={link.name} className="border-b border-night-line">
                            <Link href={link.href} onClick={close} className="block py-5 text-2xl font-semibold">
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="container-site py-8">
                    <Link href="/#contact" onClick={close} className="button w-full bg-brand text-ink">
                        Contact us
                    </Link>
                </div>
            </div>
        </header>
    )
}
