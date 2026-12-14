import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

const services = [
    {
        title: 'Product engineering',
        description:
            'Web platforms, mobile apps and the back-office systems behind them. We build for the network conditions, devices and scale your users actually have.',
        points: ['Web and mobile applications', 'APIs and integrations', 'Cloud infrastructure'],
    },
    {
        title: 'Strategy and consulting',
        description:
            'Before anything is built, we work out what should be. Discovery, technical planning and digital transformation for organisations modernising how they operate.',
        points: ['Discovery and scoping', 'Technical architecture', 'Digital transformation'],
    },
    {
        title: 'AI and blockchain',
        description:
            'Applied AI for contact centres, support and automation, and blockchain systems where shared, verifiable records genuinely matter. Seven years of Web3 work behind it.',
        points: ['AI assistants and automation', 'Smart contracts and DApps', 'Data and machine learning'],
    },
    {
        title: 'Quality and security',
        description:
            'Testing, security review and compliance work that keeps systems handling public and personal data dependable and accountable.',
        points: ['Testing and QA', 'Security reviews', 'Data protection compliance'],
    },
]

export default function Services() {
    return (
        <section id="services" className="scroll-mt-16 py-24 md:py-36">
            <div className="container-site">
                <SectionHeader
                    index="01"
                    label="Services"
                    title={
                        <>
                            From the first workshop
                            <br className="hidden md:block" /> to <em className="italic">long after</em> launch.
                        </>
                    }
                    intro="One team carries a product from scoping through engineering, launch and the years of support that follow."
                />

                <div className="mt-20 grid grid-cols-12 gap-x-6 md:mt-28">
                    <ol className="col-span-12 md:col-span-9 md:col-start-4">
                        {services.map((service, i) => (
                            <li key={service.title} className="border-t border-line last:border-b">
                                <Reveal className="grid grid-cols-12 gap-x-6 gap-y-5 py-10 md:py-12">
                                    <span className="col-span-12 font-mono text-[12px] text-stone md:col-span-1 md:pt-2">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <h3 className="display col-span-12 text-3xl leading-tight md:col-span-5 md:text-[2.5rem]">
                                        {service.title}
                                    </h3>
                                    <div className="col-span-12 md:col-span-6">
                                        <p className="text-[16px] leading-relaxed text-ink/75">{service.description}</p>
                                        <ul className="mt-6 flex flex-wrap gap-2">
                                            {service.points.map((p) => (
                                                <li
                                                    key={p}
                                                    className="rounded-full border border-line px-3 py-1 text-[13px] text-ink/70"
                                                >
                                                    {p}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
