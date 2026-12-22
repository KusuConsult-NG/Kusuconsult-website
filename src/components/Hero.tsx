import Link from 'next/link'

const record = [
    { label: 'Request', value: 'Water supply' },
    { label: 'Language', value: 'Hausa' },
    { label: 'Next step', value: 'Staff callback' },
]

function Line({ who, hausa, english }: { who: string; hausa: string; english: string }) {
    return (
        <div>
            <p className="text-sm text-night-muted">{who}</p>
            <p lang="ha" className="mt-1 text-lg font-medium leading-snug md:text-xl">
                {hausa}
            </p>
            <p className="mt-1 text-[15px] text-night-muted">{english}</p>
        </div>
    )
}

/** Shows what the work does: a spoken request in Hausa becomes a case someone can act on. */
function CallExample() {
    return (
        <figure>
            <div className="overflow-hidden rounded-panel border border-night-line bg-night-raised">
                <div className="space-y-7 p-6 md:p-8">
                    <Line
                        who="Caller"
                        hausa="Ba mu da ruwa a unguwarmu tun jiya."
                        english="We have had no water in our area since yesterday."
                    />
                    <Line
                        who="Assistant"
                        hausa="Mun gode. A wace unguwa kuke?"
                        english="Thank you. Which area are you in?"
                    />
                </div>
                <dl className="grid grid-cols-3 gap-4 bg-brand px-6 py-5 text-ink md:px-8">
                    {record.map((item) => (
                        <div key={item.label}>
                            <dt className="text-sm">{item.label}</dt>
                            <dd className="mt-0.5 font-semibold leading-snug">{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <figcaption className="mt-4 text-sm text-night-muted">
                Example of a call to an AI contact centre, and the case it creates.
            </figcaption>
        </figure>
    )
}

export default function Hero() {
    return (
        <section className="on-dark bg-night text-white">
            <div className="container-site grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
                <div>
                    <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
                        We build the software public services and markets run on.
                    </h1>
                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-night-muted">
                        KusuConsult is a technology consultancy in Jos, Nigeria. Since 2017 we have designed, built
                        and supported digital products for institutions, businesses and communities.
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
                <CallExample />
            </div>
        </section>
    )
}
