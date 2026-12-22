import { services } from '@/content/site'

export default function Services() {
    return (
        <section id="services" className="section bg-mist">
            <div className="container-site grid gap-x-8 gap-y-12 lg:grid-cols-[1fr_2fr]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h2 className="heading-section">What we do</h2>
                    <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">
                        One team from the first workshop to long after launch.
                    </p>
                </div>
                <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                    {services.map((service) => (
                        <div key={service.title} className="max-w-[60ch] sm:first:col-span-2">
                            <dt className="heading-item">{service.title}</dt>
                            <dd className="mt-2 leading-relaxed text-muted">{service.text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
