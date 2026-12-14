import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { projects } from './projectData'

export default function Projects() {
    return (
        <section id="projects" className="scroll-mt-16 bg-ink py-24 text-paper md:py-36">
            <div className="container-site">
                <SectionHeader
                    tone="dark"
                    index="02"
                    label="Selected work"
                    title={
                        <>
                            Selected projects and
                            <br className="hidden md:block" /> <em className="italic text-brand">product experience</em>
                        </>
                    }
                    intro="KusuConsult — software platforms, agricultural technology, business operations systems, civic applications and Web3 products, including founder-led ventures and product initiatives."
                />

                <ol className="mt-20 md:mt-28">
                    {projects.map((project, i) => (
                        <li
                            key={project.slug}
                            id={project.slug}
                            className="group scroll-mt-24 border-t border-paper/15 last:border-b"
                        >
                            <Reveal className="grid grid-cols-12 gap-x-6 gap-y-4 py-8 transition-colors duration-300 md:py-11">
                                <span className="col-span-2 pt-2 font-mono text-[12px] text-paper/40 md:col-span-1">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div className="col-span-10 md:col-span-5">
                                    <h3 className="display text-3xl leading-[1.05] transition-colors duration-300 group-hover:text-brand md:text-[2.75rem]">
                                        {project.name}
                                    </h3>
                                </div>
                                <div className="col-span-10 col-start-3 md:col-span-4 md:col-start-auto">
                                    <p className="text-[15px] font-medium text-paper">{project.category}</p>
                                    <p className="mt-2 text-[15px] leading-relaxed text-paper/60">{project.description}</p>
                                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-paper/45">
                                        {project.highlights.map((h) => (
                                            <li key={h} className="before:mr-2 before:text-brand before:content-['—']">
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="col-span-10 col-start-3 flex flex-wrap gap-2 md:col-span-2 md:col-start-auto md:flex-col md:items-end">
                                    <span className="eyebrow inline-block rounded-full border border-paper/20 px-3 py-1 text-paper/70">
                                        {project.sector}
                                    </span>
                                    <span className="text-[13px] text-paper/45">{project.status}</span>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>

                <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                    <p className="max-w-md text-paper/60">
                        Our wider experience also spans business portals, onboarding systems, cooperative tools,
                        export-readiness workflows and internal dashboards. Further projects and work samples are
                        available on request.
                    </p>
                    <Link
                        href="/#contact"
                        className="group inline-flex items-center gap-3 rounded-full bg-paper py-3.5 pl-6 pr-5 font-medium text-ink transition-colors hover:bg-brand"
                    >
                        Talk to us about your project
                        <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                        />
                    </Link>
                </Reveal>
            </div>
        </section>
    )
}
