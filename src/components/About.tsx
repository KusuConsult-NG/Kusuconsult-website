import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

const values = [
    { title: 'Innovation', text: 'Applying technology creatively to solve real problems.' },
    { title: 'Integrity', text: 'Building trust through transparency, accountability and professionalism.' },
    { title: 'Practicality', text: 'Prioritising solutions that meet genuine user and organisational needs.' },
    { title: 'Collaboration', text: 'Working with clients, institutions and partners to achieve shared objectives.' },
    {
        title: 'Continuous improvement',
        text: 'Learning, adapting and adopting emerging technologies responsibly.',
    },
]

const founderRoles = [
    'Founder, KusuConsult',
    'Web3 and AI strategist',
    'Project manager',
    'Technology ecosystem architect',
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
        <section id="about" className="scroll-mt-16 bg-paper-deep py-24 md:py-36">
            <div className="container-site">
                <SectionHeader
                    index="04"
                    label="Studio"
                    title={
                        <>
                            Practical technology.
                            <br className="hidden md:block" /> <em className="italic">Meaningful impact.</em>
                        </>
                    }
                />

                <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-24">
                    <Reveal className="col-span-12 md:col-span-5 md:col-start-4">
                        <p className="text-xl leading-relaxed text-ink md:text-2xl md:leading-[1.45]">
                            KusuConsult helps organisations turn operational challenges into practical, reliable digital
                            solutions, and supports the move from ideas and manual processes to systems that work.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1} className="col-span-12 space-y-5 md:col-span-4">
                        <p className="text-[16px] leading-relaxed text-ink/70">
                            Our work spans software development, business process digitisation, web and mobile
                            applications, artificial intelligence, blockchain and Web3, project management and technology
                            capacity building.
                        </p>
                        <p className="text-[16px] leading-relaxed text-ink/70">
                            We combine technical expertise, product thinking and a working understanding of the
                            challenges facing businesses, public institutions and emerging technology ecosystems.
                        </p>
                    </Reveal>
                </div>

                {/* Vision and mission */}
                <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-28">
                    {[
                        {
                            label: 'Vision',
                            text: 'To become a trusted technology partner for organisations using digital innovation to improve business performance, public service delivery and social and economic development.',
                        },
                        {
                            label: 'Mission',
                            text: 'To design and deliver practical, accessible and dependable technology that helps businesses, institutions and communities solve problems, operate more efficiently and embrace new opportunities.',
                        },
                    ].map((item, i) => (
                        <Reveal
                            key={item.label}
                            delay={i * 0.08}
                            className={`col-span-12 rounded-[4px] bg-paper p-8 md:col-span-6 md:p-10 ${i === 0 ? '' : ''}`}
                        >
                            <p className="eyebrow text-stone">Our {item.label.toLowerCase()}</p>
                            <p className="display mt-8 text-[1.6rem] leading-snug md:text-[1.9rem]">{item.text}</p>
                        </Reveal>
                    ))}
                </div>

                {/* Values */}
                <div className="mt-20 grid grid-cols-12 gap-x-6 md:mt-28">
                    <p className="eyebrow col-span-12 mb-8 text-stone md:col-span-3 md:mb-0">Core values</p>
                    <dl className="col-span-12 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 md:col-span-9">
                        {values.map((v, i) => (
                            <Reveal key={v.title} delay={(i % 3) * 0.06} className="border-t border-line py-7 pr-4">
                                <dt className="display text-[1.6rem] leading-tight">{v.title}</dt>
                                <dd className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink/70">{v.text}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>

                {/* Founder */}
                <div id="founder" className="mt-20 grid scroll-mt-24 grid-cols-12 gap-x-6 gap-y-8 md:mt-28">
                    <p className="eyebrow col-span-12 text-stone md:col-span-3">Founder and leadership</p>
                    <Reveal className="col-span-12 rounded-[4px] bg-ink p-8 text-paper md:col-span-9 md:p-12">
                        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
                            <div className="lg:col-span-2">
                                <h3 className="display text-4xl leading-none md:text-5xl">Stephen Sunday</h3>
                                <ul className="mt-6 space-y-1.5 text-[14px] text-paper/60">
                                    {founderRoles.map((r) => (
                                        <li key={r}>{r}</li>
                                    ))}
                                </ul>
                                <div className="mt-8 border-t border-paper/15 pt-6">
                                    <p className="eyebrow text-paper/45">Chairman</p>
                                    <p className="mt-2 text-[15px] leading-snug">
                                        Plateau State Association of Technology Companies (PLATEC)
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-5 text-[16px] leading-relaxed text-paper/75 lg:col-span-3">
                                <p>
                                    Stephen Sunday is a technology entrepreneur, software professional and ecosystem
                                    builder working at the intersection of software development, blockchain, artificial
                                    intelligence, agriculture and civic infrastructure. He also founded Gonana, an
                                    agricultural commodity marketplace.
                                </p>
                                <p>
                                    As Chairman of PLATEC, he works to strengthen collaboration among technology
                                    companies and build partnerships between industry, government, educational
                                    institutions and development organisations in Plateau State.
                                </p>
                                <p>
                                    A speaker and educator, his engagements include Nigeria Fintech Week and the Global
                                    Innovation &amp; Leadership Summit 2022, alongside blockchain and DeFi education,
                                    developer meetups and community training.
                                </p>
                                <blockquote className="display border-l-2 border-brand pl-5 text-xl italic leading-snug text-paper">
                                    Technology should go beyond innovation for its own sake. It should address genuine
                                    challenges, improve how people work and create opportunities for businesses and
                                    communities.
                                </blockquote>
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* Community */}
                <div className="mt-20 grid grid-cols-12 gap-x-6 md:mt-28">
                    <p className="eyebrow col-span-12 mb-8 text-stone md:col-span-3 md:mb-0">In the community</p>
                    <div className="col-span-12 grid grid-cols-1 gap-6 md:col-span-9 lg:grid-cols-2">
                        {initiatives.map((item, i) => (
                            <Reveal
                                key={item.title}
                                delay={i * 0.08}
                                className="flex flex-col justify-between rounded-[4px] bg-paper p-8 md:min-h-[240px] md:p-10"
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
