import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

const values = [
    {
        title: 'Excellence',
        text: 'Careful work at every layer, from system architecture to the support call after launch.',
    },
    {
        title: 'Innovation',
        text: 'New technology where it earns its place, never as decoration.',
    },
    {
        title: 'Integrity',
        text: 'Clear scopes, honest timelines and straight answers, especially when the news is inconvenient.',
    },
    {
        title: 'Collaboration',
        text: 'We work inside your team, not at arm’s length from it.',
    },
]

const initiatives = [
    {
        title: 'Women in Tech & Blockchain',
        text: 'Meetups led by women working in the field, created to bring more women into blockchain and give them mentors who have done it.',
    },
    {
        title: 'Blockchain Development Academy',
        text: 'Intensive three-month bootcamps for new and experienced engineers, with a deliberate focus on growing the number of women developers.',
    },
]

export default function About() {
    return (
        <section id="about" className="scroll-mt-16 py-24 md:py-36">
            <div className="container-site">
                <SectionHeader
                    index="03"
                    label="Studio"
                    title={
                        <>
                            Building from Jos
                            <br className="hidden md:block" /> <em className="italic">since 2017.</em>
                        </>
                    }
                />

                <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-24">
                    <Reveal className="col-span-12 md:col-span-5 md:col-start-4">
                        <p className="text-xl leading-relaxed text-ink md:text-2xl md:leading-[1.45]">
                            KusuConsult is a software development and blockchain consultancy. We take on problems where
                            the stakes are public: how citizens reach their government, how patients get help, how
                            farmers find buyers.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1} className="col-span-12 md:col-span-4">
                        <p className="text-[16px] leading-relaxed text-ink/70">
                            Our team brings more than a decade of combined engineering experience and over seven years in
                            the blockchain ecosystem. We use AI, Web3 and cloud technology where they make a measurable
                            difference, and keep systems simple everywhere else.
                        </p>
                    </Reveal>
                </div>

                {/* Values */}
                <div className="mt-24 grid grid-cols-12 gap-x-6 md:mt-32">
                    <p className="eyebrow col-span-12 mb-8 text-stone md:col-span-3 md:mb-0">How we work</p>
                    <dl className="col-span-12 grid grid-cols-1 gap-x-6 sm:grid-cols-2 md:col-span-9">
                        {values.map((v, i) => (
                            <Reveal key={v.title} delay={(i % 2) * 0.08} className="border-t border-line py-8 pr-4">
                                <dt className="display text-[1.75rem] leading-tight">{v.title}</dt>
                                <dd className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink/70">{v.text}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>

                {/* Community */}
                <div className="mt-20 grid grid-cols-12 gap-x-6 md:mt-28">
                    <p className="eyebrow col-span-12 mb-8 text-stone md:col-span-3 md:mb-0">In the community</p>
                    <div className="col-span-12 grid grid-cols-1 gap-6 md:col-span-9 lg:grid-cols-2">
                        {initiatives.map((item, i) => (
                            <Reveal
                                key={item.title}
                                delay={i * 0.08}
                                className="flex flex-col justify-between rounded-[4px] bg-paper-deep p-8 md:min-h-[260px] md:p-10"
                            >
                                <span className="font-mono text-[12px] text-stone">{String(i + 1).padStart(2, '0')}</span>
                                <div className="mt-10">
                                    <h3 className="display text-3xl leading-tight">{item.title}</h3>
                                    <p className="mt-4 text-[15px] leading-relaxed text-ink/70">{item.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
