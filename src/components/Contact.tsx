'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { sendContactEmail } from '@/app/actions/contact'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

const details = [
    { label: 'Email', value: 'admin@kusuconsult.com', href: 'mailto:admin@kusuconsult.com' },
    { label: 'Phone', value: '+234 703 617 1049', href: 'tel:+2347036171049' },
    {
        label: 'Studio',
        value: 'No. 23, Nenrot Plaza, Domkat Bali Road, Jos, Plateau State, Nigeria',
    },
    { label: 'Registered', value: 'RC 1864177' },
]

const fieldClass =
    'peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-2 text-[17px] text-ink placeholder:text-stone/60 transition-colors focus:border-ink focus:outline-none focus:ring-0'

function Field({
    label,
    name,
    type = 'text',
    placeholder,
    autoComplete,
}: {
    label: string
    name: string
    type?: string
    placeholder: string
    autoComplete?: string
}) {
    return (
        <label className="block">
            <span className="eyebrow text-stone">{label}</span>
            <input
                type={type}
                name={name}
                required
                placeholder={placeholder}
                autoComplete={autoComplete}
                className={fieldClass}
            />
        </label>
    )
}

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null)
    const [status, setStatus] = useState<Status>({ kind: 'idle' })

    async function onSubmit(formData: FormData) {
        setStatus({ kind: 'sending' })
        try {
            const res = await sendContactEmail(formData)
            if (res.success) {
                formRef.current?.reset()
                setStatus({ kind: 'sent' })
            } else {
                setStatus({ kind: 'error', message: res.error || 'Your message could not be sent.' })
            }
        } catch {
            setStatus({ kind: 'error', message: 'Something went wrong. Please try again or email us directly.' })
        }
    }

    return (
        <section id="contact" className="scroll-mt-16 py-24 md:py-36">
            <div className="container-site">
                <SectionHeader
                    index="05"
                    label="Get in touch"
                    title={
                        <>
                            Let&rsquo;s start
                            <br className="hidden md:block" /> <em className="italic">your project.</em>
                        </>
                    }
                    intro="We welcome conversations with businesses, government institutions, development organisations, technology companies and educational institutions. Tell us what you’re planning and we’ll arrange a free consultation."
                />

                <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-16 md:mt-24">
                    <Reveal className="col-span-12 md:col-span-3">
                        <dl className="space-y-8">
                            {details.map((d) => (
                                <div key={d.label}>
                                    <dt className="eyebrow text-stone">{d.label}</dt>
                                    <dd className="mt-2 text-[16px] leading-snug">
                                        {d.href ? (
                                            <a href={d.href} className="link-underline">
                                                {d.value}
                                            </a>
                                        ) : (
                                            d.value
                                        )}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>

                    <Reveal delay={0.1} className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
                        <form ref={formRef} action={onSubmit} className="space-y-10">
                            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                                <Field label="Name" name="name" placeholder="Your full name" autoComplete="name" />
                                <Field
                                    label="Email"
                                    name="email"
                                    type="email"
                                    placeholder="you@company.com"
                                    autoComplete="email"
                                />
                            </div>
                            <Field label="Subject" name="subject" placeholder="What is this about?" />
                            <label className="block">
                                <span className="eyebrow text-stone">Message</span>
                                <textarea
                                    name="message"
                                    required
                                    rows={5}
                                    placeholder="A few lines about the project, timeline and budget"
                                    className={`${fieldClass} resize-none`}
                                />
                            </label>

                            <div className="flex flex-col-reverse items-start justify-between gap-6 pt-2 sm:flex-row sm:items-center">
                                <p aria-live="polite" className="min-h-[1.5rem] text-[15px]">
                                    {status.kind === 'sent' && (
                                        <span className="text-ink">Thank you. Your message is on its way to us.</span>
                                    )}
                                    {status.kind === 'error' && <span className="text-[#F08A6C]">{status.message}</span>}
                                </p>
                                <button
                                    type="submit"
                                    disabled={status.kind === 'sending'}
                                    className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-ink py-4 pl-7 pr-6 font-medium text-paper transition-colors hover:bg-brand-deep disabled:cursor-wait disabled:opacity-60"
                                >
                                    {status.kind === 'sending' ? 'Sending…' : 'Send message'}
                                    <ArrowUpRight
                                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        strokeWidth={1.75}
                                    />
                                </button>
                            </div>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
