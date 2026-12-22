import { faqs } from '@/content/site'

export default function Faq() {
    return (
        <section id="faq" className="section border-t border-line">
            <div className="container-site grid gap-x-8 gap-y-10 lg:grid-cols-[1fr_2fr]">
                <h2 className="heading-section">Common questions</h2>
                <dl className="divide-y divide-line border-y border-line">
                    {faqs.map((faq) => (
                        <div key={faq.question} className="py-6">
                            <dt className="heading-item">{faq.question}</dt>
                            <dd className="mt-2 max-w-[68ch] leading-relaxed text-muted">{faq.answer}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
