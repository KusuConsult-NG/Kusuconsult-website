import Link from 'next/link'
import { Wordmark } from './Navbar'

const navigate = [
    { name: 'Services', href: '/#services' },
    { name: 'Work', href: '/#projects' },
    { name: 'Approach', href: '/#approach' },
    { name: 'Studio', href: '/#about' },
    { name: 'Contact', href: '/#contact' },
    { name: 'Privacy policy', href: '/privacy-policy' },
]

const services = [
    'Custom software',
    'Digital transformation',
    'AI and data',
    'Blockchain and Web3',
    'Civic technology',
    'Training and ecosystem',
]

export default function Footer() {
    return (
        <footer className="bg-night text-cream">
            <div className="container-site pb-10 pt-8 md:pt-12">
                <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12">
                    <div className="col-span-2 md:col-span-5">
                        <Wordmark tone="light" />
                        <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-cream/55">
                            Practical technology. Thoughtful delivery. Meaningful impact. A technology consultancy in
                            Jos, Nigeria, since 2017.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <p className="eyebrow text-cream/45">Navigate</p>
                        <ul className="mt-5 space-y-3 text-[15px]">
                            {navigate.map((l) => (
                                <li key={l.name}>
                                    <Link href={l.href} className="link-underline text-cream/80 hover:text-cream">
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <p className="eyebrow text-cream/45">Services</p>
                        <ul className="mt-5 space-y-3 text-[15px] text-cream/80">
                            {services.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-2 md:col-span-3">
                        <p className="eyebrow text-cream/45">Contact</p>
                        <ul className="mt-5 space-y-3 text-[15px] text-cream/80">
                            <li>
                                <a href="tel:+2347036171049" className="link-underline hover:text-cream">
                                    +234 703 617 1049
                                </a>
                            </li>
                            <li>
                                <a href="mailto:admin@kusuconsult.com" className="link-underline hover:text-cream">
                                    admin@kusuconsult.com
                                </a>
                            </li>
                            <li className="leading-relaxed text-cream/60">
                                No. 23, Nenrot Plaza, Domkat Bali Road,
                                <br /> Jos, Plateau State, Nigeria
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="eyebrow flex flex-col justify-between gap-3 border-t border-cream/15 pt-8 text-cream/45 sm:flex-row">
                    <span>&copy; {new Date().getFullYear()} KusuConsult. RC 1864177. All rights reserved.</span>
                    <span>Jos — Nigeria</span>
                </div>
            </div>
        </footer>
    )
}
