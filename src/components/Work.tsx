import { projects, type Project } from '@/content/projects'
import ProjectArt from './ProjectArt'

const [lead, ...others] = projects
const pair = others.slice(0, 2)
const rest = others.slice(2)

function Tile({ project, large = false }: { project: Project; large?: boolean }) {
    return (
        <article id={project.slug}>
            <div className={`overflow-hidden rounded-panel ${project.panel}`}>
                <ProjectArt slug={project.slug} className={`w-full ${large ? 'aspect-[14/9]' : 'aspect-[20/13]'}`} />
            </div>
            <h3
                className={`mt-6 font-medium leading-tight tracking-[-0.02em] ${large ? 'text-2xl md:text-3xl' : 'text-xl'}`}
            >
                {project.name}
            </h3>
            <p className="mt-1 text-[15px] text-brand-deep">{project.status}</p>
            <p className={`mt-3 max-w-[52ch] leading-relaxed text-muted ${large ? 'md:text-lg' : ''}`}>
                {project.description}
            </p>
        </article>
    )
}

export default function Work() {
    return (
        <section id="work" className="section">
            <div className="container-site">
                <h2 className="heading-section max-w-4xl">
                    Selected work, from a state contact centre to a farmers&rsquo; marketplace.
                </h2>

                <article
                    id={lead.slug}
                    className={`mt-14 grid overflow-hidden rounded-panel text-ink lg:grid-cols-[1fr_1.35fr] ${lead.panel}`}
                >
                    <div className="flex flex-col justify-end p-7 sm:p-10 lg:p-12">
                        <h3 className="text-3xl font-medium leading-[1.08] tracking-[-0.025em] md:text-[2.75rem]">
                            {lead.name}
                        </h3>
                        <p className="mt-3 font-medium">{lead.status}</p>
                        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">{lead.description}</p>
                    </div>
                    <ProjectArt
                        slug={lead.slug}
                        className="order-first aspect-[18/13] w-full lg:order-none lg:h-full lg:min-h-[33rem]"
                    />
                </article>

                <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2">
                    {pair.map((project) => (
                        <Tile key={project.slug} project={project} large />
                    ))}
                </div>
                <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {rest.map((project) => (
                        <Tile key={project.slug} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}
