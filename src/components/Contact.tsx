'use client'

import { useRef, useState, type InputHTMLAttributes } from 'react'
import { company } from '@/content/site'
import { sendContactEmail } from '@/app/actions/contact'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

function Field({ label, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
    return (
        <label className="block text-[15px] font-medium">
            {label}
            <input required className="field font-normal" {...input} />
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

    const link = 'font-medium text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand'

    return (
        <section id="contact" className="section bg-mist">
            <div className="container-site grid gap-x-16 gap-y-12 lg:grid-cols-2">
                <div>
                    <h2 className="heading-section">Tell us what you&rsquo;re planning</h2>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
                        Send a few lines about the project and we&rsquo;ll arrange a free consultation.
                    </p>
                    <address className="mt-8 space-y-3 text-lg not-italic text-muted">
                        <p>
                            <a href={`mailto:${company.email}`} className={link}>
                                {company.email}
                            </a>
                        </p>
                        <p>
                            <a href={company.phone.href} className={link}>
                                {company.phone.label}
                            </a>
                        </p>
                        <p className="pt-2 text-base leading-relaxed">
                            {company.address[0]}
                            <br />
                            {company.address[1]}
                        </p>
                    </address>
                </div>

                <form
                    ref={formRef}
                    action={onSubmit}
                    className="space-y-5 rounded-panel border border-line bg-page p-6 sm:p-8"
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Name" name="name" autoComplete="name" />
                        <Field label="Email" name="email" type="email" autoComplete="email" />
                    </div>
                    <Field label="Subject" name="subject" />
                    <label className="block text-[15px] font-medium">
                        Message
                        <textarea
                            name="message"
                            required
                            rows={5}
                            placeholder="What you need, when you need it and your budget if you have one"
                            className="field resize-y font-normal"
                        />
                    </label>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <button
                            type="submit"
                            disabled={status.kind === 'sending'}
                            className="button shrink-0 bg-ink text-white hover:bg-brand-deep disabled:cursor-wait disabled:opacity-60"
                        >
                            {status.kind === 'sending' ? 'Sending…' : 'Send message'}
                        </button>
                        <p aria-live="polite" className="text-[15px] font-medium">
                            {status.kind === 'sent' && 'Thank you. Your message has been sent.'}
                            {status.kind === 'error' && <span className="text-danger">{status.message}</span>}
                        </p>
                    </div>
                </form>
            </div>
        </section>
    )
}
