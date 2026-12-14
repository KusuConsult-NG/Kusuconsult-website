import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

const steps = [
    {
        title: 'Understand the problem',
        text: 'Your objectives, operational challenges, users, existing processes, constraints and expected outcomes.',
    },
    {
        title: 'Define the solution',
        text: 'A clear scope, workflows, user journeys, requirements and a practical implementation roadmap.',
    },
    {
        title: 'Design and build',
        text: 'Solutions built for usability, maintainability, appropriate security and your operating environment.',
    },
    {
        title: 'Test and prepare',
        text: 'Testing, user acceptance, integration requirements, training and operational readiness before launch.',
    },
    {
        title: 'Support adoption',
        text: 'Launch is only one part. Feedback, operational learning and continuous improvement keep a solution useful.',
    },
]

const principles = [
    { title: 'Practicality', text: 'Build for real-world needs and operating conditions.' },
    { title: 'Accountability', text: 'Clarity on scope, assumptions and delivery status.' },
    { title: 'Security and privacy', text: 'Responsible handling of sensitive information and access.' },
    { title: 'Inclusion', text: 'Account for differences in connectivity, devices and digital literacy.' },
    { title: 'Partnership', text: 'Involve clients and stakeholders throughout the project.' },
]

const sectors = [
    {
        title: 'Public sector and civic institutions',
        text: 'Digital public services, citizen engagement, administrative workflows, digital records and emergency coordination.',
    },
    {
        title: 'Agriculture and commodity trade',
        text: 'Digital marketplaces, market access, producer-focused systems, trade workflows and traceability.',
    },
    {
        title: 'Small and medium-sized enterprises',
        text: 'Process digitisation, customer-facing platforms, operational dashboards, automation and management systems.',
    },
    {
        title: 'Financial technology and Web3',
        text: 'Blockchain applications, decentralised systems, smart-contract use cases and digital transaction workflows.',
    },
    {
        title: 'Education and talent development',
        text: 'Technology training, developer education, workshops, mentorship and digital skills initiatives.',
    },
]

export default function Approach() {
    return (
        <section id="approach" className="scroll-mt-16 py-24 md:py-36">
            <div className="container-site">
                <SectionHeader
                    index="03"
                    label="Approach"
                    title={
                        <>
                            Start with the problem,
                            <br className="hidden md:block" /> <em className="italic">not the stack.</em>
                        </>
                    }
                    intro="Successful delivery begins with understanding the problem. Every project stays focused on practical outcomes, clear requirements and the people who will use the solution."
                />

                {/* Steps */}
                <ol className="mt-16 grid grid-cols-1 gap-x-6 sm:grid-cols-2 md:mt-24 lg:grid-cols-5">
                    {steps.map((step, i) => (
                        <li key={step.title} className="border-t border-ink py-8 lg:pr-4">
                            <Reveal delay={i * 0.06}>
                                <span className="font-mono text-[12px] text-stone">Step {i + 1}</span>
                                <h3 className="display mt-6 text-[1.7rem] leading-tight">{step.title}</h3>
                                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{step.text}</p>
                            </Reveal>
                        </li>
                    ))}
                </ol>

                {/* Principles */}
                <div className="mt-20 grid grid-cols-12 gap-x-6 md:mt-28">
                    <p className="eyebrow col-span-12 mb-8 text-stone md:col-span-3 md:mb-0">Working principles</p>
                    <dl className="col-span-12 md:col-span-9">
                        {principles.map((p) => (
                            <Reveal
                                key={p.title}
                                className="grid grid-cols-1 gap-1 border-t border-line py-5 last:border-b sm:grid-cols-3 sm:gap-6"
                            >
                                <dt className="text-[16px] font-medium">{p.title}</dt>
                                <dd className="text-[15px] leading-relaxed text-ink/70 sm:col-span-2">{p.text}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>

                {/* Sectors */}
                <div className="mt-20 grid grid-cols-12 gap-x-6 md:mt-28">
                    <p className="eyebrow col-span-12 mb-8 text-stone md:col-span-3 md:mb-0">Sectors we serve</p>
                    <div className="col-span-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-line sm:grid-cols-2 md:col-span-9 lg:grid-cols-3">
                        {sectors.map((sector, i) => (
                            <Reveal key={sector.title} delay={(i % 3) * 0.06} className="bg-paper-deep p-7 md:p-8">
                                <span className="font-mono text-[12px] text-stone">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="display mt-8 text-2xl leading-tight">{sector.title}</h3>
                                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{sector.text}</p>
                            </Reveal>
                        ))}
                        <div className="hidden bg-night p-7 text-cream md:p-8 lg:flex lg:flex-col lg:justify-between">
                            <span className="eyebrow text-cream/50">Engagements</span>
                            <p className="display mt-8 text-2xl leading-tight">
                                From early ideas to software, system improvement and capacity building.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
