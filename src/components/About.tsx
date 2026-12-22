import { programmes, sectors, values } from '@/content/site'
import LogoPattern from './LogoPattern'

export default function About() {
    return (
        <section id="about">
            <LogoPattern className="block h-40 w-full" />
            <div className="section container-site">
                <h2 className="max-w-5xl text-3xl font-medium leading-[1.18] tracking-[-0.025em] md:text-[2.75rem]">
                    We build dependable technology that helps businesses, institutions and communities solve problems,
                    work better and take up new opportunities.
                </h2>

                <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.4fr]">
                    <div>
                        <h3 className="heading-item">Who we work with</h3>
                        <ul className="mt-4 space-y-2 text-lg text-muted">
                            {sectors.map((sector) => (
                                <li key={sector}>{sector}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="heading-item">How we behave</h3>
                        <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                            {values.map((value) => (
                                <div key={value.title}>
                                    <dt className="font-medium">{value.title}</dt>
                                    <dd className="mt-0.5 text-muted">{value.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <div className="mt-20 grid gap-6 md:grid-cols-2">
                    {programmes.map((programme, i) => (
                        <div
                            key={programme.title}
                            className={`rounded-panel p-8 text-white sm:p-10 ${i === 0 ? 'bg-[#0E4A52]' : 'bg-brand-deep'}`}
                        >
                            <h3 className="text-2xl font-medium leading-tight tracking-[-0.02em] md:text-3xl">
                                {programme.title}
                            </h3>
                            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed">{programme.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
