'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { projects } from './projectData'

const facts = [
    { label: 'Founded', value: '2017, by Stephen Sunday' },
    { label: 'Registered', value: 'RC 1864177' },
    { label: 'Studio', value: 'Jos, Plateau State, Nigeria' },
    { label: 'Sectors', value: 'Public sector, agriculture, SMEs, fintech and Web3, education' },
]

export default function Hero() {
    const reduce = useReducedMotion()
    const rise = (delay: number) => ({
        initial: reduce ? false : { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
    })

    return (
        <section className="relative pt-[72px]">
            <div className="container-site">
                {/* Meta row */}
                <motion.div
                    {...rise(0)}
                    className="eyebrow flex flex-wrap justify-between gap-y-2 border-b border-line py-5 text-stone"
                >
                    <span>Technology consultancy</span>
                    <span className="hidden sm:inline">Jos — Nigeria</span>
                    <span>Est. 2017</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    {...rise(0.08)}
                    className="display pb-10 pt-12 text-[2.35rem] leading-[1.02] sm:text-6xl md:pt-16 lg:text-[5.25rem] xl:text-[6rem]"
                >
                    We build the software
                    <br className="hidden md:block" /> public services
                    <br className="hidden md:block" /> and markets{' '}
                    <em className="italic text-brand-deep">run&nbsp;on.</em>
                </motion.h1>

                <div className="grid grid-cols-12 gap-x-6 gap-y-12 pb-20 md:pb-28">
                    <motion.div {...rise(0.2)} className="col-span-12 lg:col-span-6 lg:col-start-1">
                        <p className="max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl">
                            KusuConsult is a technology development and digital innovation consultancy. We turn
                            complex technology into practical, reliable solutions for businesses, public institutions
                            and communities, from the first conversation to adoption and beyond.
                        </p>
                        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <Link
                                href="/#contact"
                                className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pl-6 pr-5 font-medium text-paper transition-colors hover:bg-brand-deep"
                            >
                                Start a project
                                <ArrowUpRight
                                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    strokeWidth={1.75}
                                />
                            </Link>
                            <Link
                                href="/#projects"
                                className="group inline-flex items-center gap-2 font-medium text-ink"
                            >
                                <span className="link-underline">See selected work</span>
                                <ArrowDown
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                                    strokeWidth={1.75}
                                />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Work index */}
                    <motion.div {...rise(0.3)} className="col-span-12 lg:col-span-5 lg:col-start-8">
                        <div className="rounded-[4px] bg-ink p-6 text-paper md:p-8">
                            <div className="eyebrow flex justify-between text-paper/50">
                                <span>Selected work</span>
                                <span>{String(projects.length).padStart(2, '0')}</span>
                            </div>
                            <ol className="mt-6">
                                {projects.map((p, i) => (
                                    <li key={p.name} className="border-t border-paper/10 first:border-t-0">
                                        <Link
                                            href={`/#${p.slug}`}
                                            className="group flex items-baseline gap-4 py-2.5 text-[15px]"
                                        >
                                            <span className="font-mono text-[11px] text-paper/40">
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span className="flex-1 truncate text-paper/85 transition-colors group-hover:text-paper">
                                                {p.name}
                                            </span>
                                            <span className="hidden text-[13px] text-paper/40 sm:inline">{p.sector}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </motion.div>
                </div>

                {/* Facts */}
                <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
                    {facts.map((f, i) => (
                        <div
                            key={f.label}
                            className={`py-6 pr-6 ${i % 2 === 1 ? 'pl-6 border-l border-line' : ''} ${
                                i === 2 ? 'border-t border-line lg:border-t-0 lg:border-l lg:pl-6' : ''
                            } ${i === 3 ? 'border-t border-line lg:border-t-0' : ''}`}
                        >
                            <dt className="eyebrow text-stone">{f.label}</dt>
                            <dd className="mt-3 text-[15px] leading-snug text-ink">{f.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
