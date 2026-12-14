import Link from 'next/link'
import { Wordmark } from './Navbar'

const navigate = [
    { name: 'Services', href: '/#services' },
    { name: 'Work', href: '/#projects' },
    { name: 'Studio', href: '/#about' },
    { name: 'Contact', href: '/#contact' },
    { name: 'Privacy policy', href: '/privacy-policy' },
]

const services = ['Product engineering', 'Strategy and consulting', 'AI and blockchain', 'Quality and security']

export default function Footer() {
    return (
        <footer className="bg-ink text-paper">
            <div className="container-site pb-10 pt-20 md:pt-28">
                <div className="border-b border-paper/15 pb-16 md:pb-24">
                    <p className="eyebrow text-paper/50">New project?</p>
                    <a
                        href="mailto:admin@kusuconsult.com"
                        className="display mt-6 inline-block whitespace-nowrap text-[1.85rem] leading-none transition-colors hover:text-brand sm:text-5xl md:text-7xl lg:text-[6.5rem]"
                    >
                        admin@kusuconsult.com
                    </a>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12">
                    <div className="col-span-2 md:col-span-5">
                        <Wordmark tone="light" />
                        <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-paper/55">
                            A software studio in Jos, Nigeria, building platforms for public services, markets and
                            communities since 2017.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <p className="eyebrow text-paper/45">Navigate</p>
                        <ul className="mt-5 space-y-3 text-[15px]">
                            {navigate.map((l) => (
                                <li key={l.name}>
                                    <Link href={l.href} className="link-underline text-paper/80 hover:text-paper">
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <p className="eyebrow text-paper/45">Services</p>
                        <ul className="mt-5 space-y-3 text-[15px] text-paper/80">
                            {services.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-2 md:col-span-3">
                        <p className="eyebrow text-paper/45">Contact</p>
                        <ul className="mt-5 space-y-3 text-[15px] text-paper/80">
                            <li>
                                <a href="tel:+2347036171049" className="link-underline hover:text-paper">
                                    +234 703 617 1049
                                </a>
                            </li>
                            <li>
                                <a href="mailto:admin@kusuconsult.com" className="link-underline hover:text-paper">
                                    admin@kusuconsult.com
                                </a>
                            </li>
                            <li className="leading-relaxed text-paper/60">
                                No. 23, Nenrot Plaza, Domkat Bali Road,
                                <br /> Jos, Plateau State, Nigeria
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="eyebrow flex flex-col justify-between gap-3 border-t border-paper/15 pt-8 text-paper/45 sm:flex-row">
                    <span>&copy; {new Date().getFullYear()} KusuConsult. All rights reserved.</span>
                    <span>Jos — Nigeria</span>
                </div>
            </div>
        </footer>
    )
}
