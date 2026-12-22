import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { serviceSchema } from '@/content/schema'
import { servicePages } from '@/content/servicePages'

type Props = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
    return servicePages.map(({ slug }) => ({ slug }))
}

const findPage = (slug: string) => servicePages.find((page) => page.slug === slug)

export function generateMetadata({ params }: Props): Metadata {
    const page = findPage(params.slug)
    if (!page) return {}
    const url = `/services/${page.slug}`
    return {
        title: page.metaTitle,
        description: page.description,
        alternates: { canonical: url },
        openGraph: {
            title: page.metaTitle,
            description: page.description,
            url,
            siteName: 'KusuConsult',
            type: 'website',
            images: '/opengraph-image.png',
        },
        twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.description },
    }
}

export default function ServicePage({ params }: Props) {
    const page = findPage(params.slug)
    if (!page) notFound()

    return (
        <main id="main">
            <JsonLd data={serviceSchema(page)} />

            <section className="on-dark bg-night text-white">
                <div className="container-site py-16 md:py-24">
                    <nav aria-label="Breadcrumb" className="text-[15px] text-night-muted">
                        <Link href="/" className="underline underline-offset-4 hover:text-white">
                            Home
                        </Link>
                        <span aria-hidden className="mx-2">
                            /
                        </span>
                        <span aria-current="page">{page.name}</span>
                    </nav>
                    <h1 className="mt-6 max-w-3xl text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
                        {page.heading}
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-night-muted">{page.intro}</p>
                    <Link href="/#contact" className="button mt-9 bg-brand text-ink hover:bg-brand-light">
                        Book a free consultation
                    </Link>
                </div>
            </section>

            <section className="section">
                <div className="container-site">
                    <h2 className="heading-section">What we build</h2>
                    <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {page.offerings.map((offering) => (
                            <div key={offering.title}>
                                <dt className="heading-item">{offering.title}</dt>
                                <dd className="mt-2 leading-relaxed text-muted">{offering.text}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section className="section bg-mist">
                <div className="container-site grid gap-x-8 gap-y-10 lg:grid-cols-[1fr_2fr]">
                    <h2 className="heading-section">From our work</h2>
                    <ul className="divide-y divide-line border-y border-line">
                        {page.examples.map((example) => (
                            <li key={example.name} className="py-6">
                                <h3 className="heading-item">{example.name}</h3>
                                <p className="mt-2 max-w-[68ch] leading-relaxed text-muted">{example.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="section">
                <div className="container-site grid gap-x-8 gap-y-10 lg:grid-cols-[1fr_2fr]">
                    <h2 className="heading-section">Common questions</h2>
                    <div>
                        <dl className="divide-y divide-line border-y border-line">
                            {page.questions.map((faq) => (
                                <div key={faq.question} className="py-6">
                                    <dt className="heading-item">{faq.question}</dt>
                                    <dd className="mt-2 max-w-[68ch] leading-relaxed text-muted">{faq.answer}</dd>
                                </div>
                            ))}
                        </dl>
                        <Link href="/#contact" className="button mt-10 bg-ink text-white hover:bg-brand-deep">
                            Tell us what you&rsquo;re planning
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
