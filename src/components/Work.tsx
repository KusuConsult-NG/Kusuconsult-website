import { featuredProjects, projects } from '@/content/projects'

function Featured({ project }: { project: (typeof featuredProjects)[keyof typeof featuredProjects] }) {
    return (
        <article id={project.slug} className="flex flex-col rounded-panel border border-line p-6 sm:p-9">
            <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">{project.name}</h3>
            <p className="mt-2 font-medium text-brand-deep">{project.status}</p>
            <p className="mb-8 mt-4 leading-relaxed text-muted">{project.description}</p>
            <dl className="mt-auto divide-y divide-line border-t border-line">
                {project.facts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 last:pb-0">
                        <dt className="text-muted">{fact.label}</dt>
                        <dd className="font-medium">{fact.value}</dd>
                    </div>
                ))}
            </dl>
        </article>
    )
}

export default function Work() {
    return (
        <section id="work" className="section">
            <div className="container-site">
                <div className="max-w-2xl">
                    <h2 className="heading-section">Selected work</h2>
                    <p className="mt-5 text-lg leading-relaxed text-muted">
                        Platforms, ventures and product initiatives across government, healthcare, agriculture and
                        commerce. More samples are available on request.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2">
                    <Featured project={featuredProjects.contactCentre} />
                    <Featured project={featuredProjects.plaschema} />
                </div>

                <ul className="mt-16 divide-y divide-line border-y border-line">
                    {projects.map((project) => (
                        <li
                            key={project.slug}
                            id={project.slug}
                            className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[1fr_2fr] md:items-baseline"
                        >
                            <div>
                                <h3 className="heading-item">{project.name}</h3>
                                <p className="mt-0.5 text-[15px] text-brand-deep">{project.status}</p>
                            </div>
                            <p className="max-w-[64ch] leading-relaxed text-muted">{project.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
