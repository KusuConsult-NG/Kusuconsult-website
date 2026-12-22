import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/content/site'

export default function Services() {
    return (
        <section id="services" className="on-dark section bg-night text-white">
            <div className="container-site">
                <h2 className="heading-section max-w-3xl">One team, from the first workshop to long after launch.</h2>
                <ul className="mt-14 border-t border-night-line">
                    {services.map((service) => (
                        <li
                            key={service.title}
                            className="grid gap-x-10 gap-y-2 border-b border-night-line py-7 md:grid-cols-2 md:items-baseline"
                        >
                            <h3 className="text-2xl font-medium leading-tight tracking-[-0.02em] md:text-[2rem]">
                                {service.href ? (
                                    <Link
                                        href={service.href}
                                        className="inline-flex items-center gap-3 text-brand-light transition-colors hover:text-white"
                                    >
                                        {service.title}
                                        <ArrowUpRight aria-hidden className="h-6 w-6 shrink-0" strokeWidth={1.75} />
                                    </Link>
                                ) : (
                                    service.title
                                )}
                            </h3>
                            <p className="max-w-[56ch] leading-relaxed text-night-muted">{service.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
