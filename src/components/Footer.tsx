import Link from 'next/link'
import { company, navigation } from '@/content/site'
import Wordmark from './Wordmark'

const links = [
    ...navigation,
    { name: 'AI solutions', href: '/services/ai-solutions' },
    { name: 'Software development', href: '/services/software-development' },
    { name: 'Contact', href: '/#contact' },
    { name: 'Privacy policy', href: '/privacy-policy' },
]

export default function Footer() {
    return (
        <footer className="on-dark bg-night text-night-muted">
            <div className="container-site py-12">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                    <Link href="/" aria-label="KusuConsult home" className="self-start">
                        <Wordmark />
                    </Link>
                    <ul className="flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
                        {links.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="block py-2 transition-colors hover:text-white">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="mt-10 border-t border-night-line pt-6 text-sm">
                    &copy; {new Date().getFullYear()} {company.name}. Registered in Nigeria, {company.registration}.
                </p>
            </div>
        </footer>
    )
}
