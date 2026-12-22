import Link from 'next/link'

const layers = [
    { title: 'People reach you by', items: ['Phone', 'WhatsApp', 'Web', 'Mobile app'] },
    { title: 'We build', items: ['AI assistants', 'Custom software', 'Automation', 'Integrations'], core: true },
    { title: 'Your team gets', items: ['Case records', 'Dashboards', 'Approvals', 'Reports'] },
]

/** How the pieces of a typical system fit together, top to bottom. */
function SystemOverview() {
    return (
        <ol aria-label="How our systems fit together">
            {layers.map((layer) => (
                <li key={layer.title} className="group">
                    <div
                        className={`rounded-panel p-6 md:px-8 ${
                            layer.core ? 'bg-brand text-ink' : 'border border-night-line bg-night-raised'
                        }`}
                    >
                        <p className={`text-[15px] ${layer.core ? '' : 'text-night-muted'}`}>{layer.title}</p>
                        <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-lg font-semibold">
                            {layer.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <span aria-hidden className="mx-auto block h-5 w-px bg-night-muted group-last:hidden" />
                </li>
            ))}
        </ol>
    )
}

export default function Hero() {
    return (
        <section className="on-dark bg-night text-white">
            <div className="container-site grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
                <div>
                    <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
                        AI and software solutions, built in Jos for Nigeria.
                    </h1>
                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-night-muted">
                        KusuConsult is an AI, software and IT solutions company in Jos, Plateau State. Since 2017 we
                        have built the systems that public services, businesses and communities run on.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link href="/#contact" className="button bg-brand text-ink hover:bg-brand-light">
                            Start a project
                        </Link>
                        <Link
                            href="/#work"
                            className="button border border-night-muted/60 hover:border-white hover:bg-night-raised"
                        >
                            See our work
                        </Link>
                    </div>
                </div>
                <SystemOverview />
            </div>
        </section>
    )
}
