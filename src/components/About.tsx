import { programmes, sectors, values } from '@/content/site'

export default function About() {
    return (
        <section id="about" className="section border-t border-line">
            <div className="container-site">
                <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
                    <h2 className="heading-section">Practical technology, meaningful impact</h2>
                    <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-muted">
                        <p>
                            Our mission is to deliver dependable technology that helps businesses, institutions and
                            communities solve problems, work more efficiently and take up new opportunities.
                        </p>
                        <p>
                            We aim to be a trusted partner for organisations using digital innovation to improve
                            business performance, public services and social and economic development.
                        </p>
                    </div>
                </div>

                <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <h3 className="heading-item border-b border-ink pb-4">Sectors we serve</h3>
                        <ul className="mt-5 space-y-3 text-muted">
                            {sectors.map((sector) => (
                                <li key={sector}>{sector}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="heading-item border-b border-ink pb-4">What we value</h3>
                        <dl className="mt-5 space-y-4">
                            {values.map((value) => (
                                <div key={value.title}>
                                    <dt className="font-medium">{value.title}</dt>
                                    <dd className="text-muted">{value.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div>
                        <h3 className="heading-item border-b border-ink pb-4">In the community</h3>
                        <dl className="mt-5 space-y-4">
                            {programmes.map((programme) => (
                                <div key={programme.title}>
                                    <dt className="font-medium">{programme.title}</dt>
                                    <dd className="text-muted">{programme.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    )
}
