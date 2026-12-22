import { projects } from '@/content/projects'
import ProjectArt from './ProjectArt'

const [lead, ...others] = projects

export default function Work() {
    return (
        <section id="work" className="section">
            <div className="container-site">
                <h2 className="heading-section max-w-4xl">
                    Selected work, from a state contact centre to a farmers&rsquo; marketplace.
                </h2>

                <article
                    id={lead.slug}
                    className={`mt-12 grid items-center overflow-hidden rounded-panel text-ink md:grid-cols-[1.5fr_1fr] ${lead.panel}`}
                >
                    <div className="p-7 sm:p-10">
                        <h3 className="text-[1.75rem] font-medium leading-[1.1] tracking-[-0.025em] md:text-4xl">
                            {lead.name}
                        </h3>
                        <p className="mt-2 font-medium">{lead.status}</p>
                        <p className="mt-4 max-w-[54ch] leading-relaxed md:text-lg">{lead.description}</p>
                    </div>
                    <ProjectArt
                        slug={lead.slug}
                        className="order-first h-44 w-full pt-5 md:order-none md:h-72 md:py-5 md:pr-6"
                        fit="meet"
                    />
                </article>

                <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
                    {others.map((project) => (
                        <article
                            key={project.slug}
                            id={project.slug}
                            className="grid grid-cols-[5.5rem_1fr] items-start gap-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
                        >
                            <div className={`overflow-hidden rounded-control ${project.panel}`}>
                                <ProjectArt slug={project.slug} className="aspect-[4/3] w-full" />
                            </div>
                            <div>
                                <h3 className="text-xl font-medium leading-tight tracking-[-0.02em]">{project.name}</h3>
                                <p className="mt-1 text-[15px] text-brand-deep">{project.status}</p>
                                <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
