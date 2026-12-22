import type { ReactNode } from 'react'
import { featuredProjects, projects } from '@/content/projects'

const cases = [
    { request: 'Water supply', source: 'Phone, Hausa', status: 'Callback due' },
    { request: 'Road repair', source: 'WhatsApp, English', status: 'Assigned' },
    { request: 'Waste collection', source: 'Phone, Pidgin', status: 'Closed' },
]

function CaseList() {
    return (
        <div className="w-full rounded-control border border-line bg-page">
            <p className="border-b border-line px-5 py-3.5 text-sm font-semibold">Citizen requests</p>
            <ul className="divide-y divide-line">
                {cases.map((item) => (
                    <li key={item.request} className="flex items-center justify-between gap-4 px-5 py-3">
                        <span>
                            <span className="block text-[15px] font-medium">{item.request}</span>
                            <span className="block text-sm text-muted">{item.source}</span>
                        </span>
                        <span className="shrink-0 text-sm font-medium text-brand-deep">{item.status}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function Chat() {
    return (
        <div className="flex w-full flex-col gap-3 text-[15px] leading-snug">
            <p lang="pcm" className="max-w-[80%] self-end rounded-panel rounded-br-sm bg-ink px-4 py-3 text-white">
                Abeg, which hospital I fit use for my plan?
            </p>
            <p
                lang="pcm"
                className="max-w-[80%] self-start rounded-panel rounded-bl-sm border border-line bg-page px-4 py-3"
            >
                I go check am for you. Which local government you dey?
            </p>
            <p lang="pcm" className="max-w-[80%] self-end rounded-panel rounded-br-sm bg-ink px-4 py-3 text-white">
                Jos North
            </p>
        </div>
    )
}

function Featured({
    project,
    children,
}: {
    project: (typeof featuredProjects)[keyof typeof featuredProjects]
    children: ReactNode
}) {
    return (
        <article id={project.slug} className="flex flex-col">
            <figure className="flex flex-col rounded-panel bg-mist p-6 sm:px-10 md:h-[352px]">
                <div className="flex flex-1 items-center">{children}</div>
                <figcaption className="mt-5 text-sm text-muted">Illustration with example data</figcaption>
            </figure>
            <h3 className="mt-7 text-2xl font-semibold leading-tight tracking-[-0.02em]">{project.name}</h3>
            <p className="mt-2 font-medium text-brand-deep">{project.status}</p>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">{project.description}</p>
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

                <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
                    <Featured project={featuredProjects.contactCentre}>
                        <CaseList />
                    </Featured>
                    <Featured project={featuredProjects.plaschema}>
                        <Chat />
                    </Featured>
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
