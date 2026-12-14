import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

const services = [
    {
        title: 'Custom software development',
        description:
            'Software that helps organisations manage operations, improve productivity and deliver better services, built around real-world requirements.',
        points: [
            'Business applications and web platforms',
            'Mobile apps',
            'Dashboards and management systems',
            'Registration platforms',
            'APIs and integrations',
            'Payment-enabled systems',
        ],
    },
    {
        title: 'Digital transformation and automation',
        description:
            'Moving organisations from manual or fragmented operations to structured digital processes, so less time goes on avoidable admin and decisions rest on better information.',
        points: ['Onboarding and recordkeeping', 'Approvals and payments', 'Reporting', 'Internal administration'],
    },
    {
        title: 'Artificial intelligence and data',
        description:
            'Practical AI where it provides measurable value, weighed against reliability, user needs, privacy and operational requirements.',
        points: ['AI strategy', 'Workflow automation', 'Decision support', 'Analytics', 'AI in existing products'],
    },
    {
        title: 'Blockchain and Web3',
        description:
            'Translating complex blockchain concepts into applications that answer practical needs in business, agriculture, financial technology and digital services. Seven years of Web3 work behind it.',
        points: ['Decentralised applications', 'Smart-contract use cases', 'Web3 product strategy', 'Developer education'],
    },
    {
        title: 'Public-sector and civic technology',
        description:
            'Digital services that improve public administration, citizen engagement and institutional delivery, designed with usability, accountability, data protection and access control in mind.',
        points: ['Citizen-facing apps', 'Incident reporting', 'Information management', 'Inter-agency workflows'],
    },
    {
        title: 'Product development and project management',
        description: 'Turning ideas into structured, actionable technology projects that are ready to deliver.',
        points: ['Requirements and scoping', 'Technical documentation', 'Roadmaps', 'QA and deployment readiness'],
    },
    {
        title: 'Training, speaking and ecosystem development',
        description:
            'Technology creates more value when people have the knowledge and confidence to use it, so we invest in skills, workshops, developer education and the wider ecosystem.',
        points: ['Training and workshops', 'Speaking engagements', 'Developer education', 'Ecosystem collaboration'],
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
                    intro="Technology consulting, software development and digital transformation, shaped around the needs of each organisation we work with."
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
