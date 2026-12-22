import { steps } from '@/content/site'

export default function Approach() {
    return (
        <section id="approach" className="section">
            <div className="container-site">
                <div className="max-w-2xl">
                    <h2 className="heading-section">
                        Start with the problem, <br className="hidden sm:block" />
                        not the stack
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-muted">
                        Every project follows the same five steps, so you always know what has been agreed and what
                        comes next.
                    </p>
                </div>

                <ol className="mt-14 lg:grid lg:grid-cols-5">
                    {steps.map((step, i) => (
                        <li
                            key={step.title}
                            className="group relative flex gap-5 pb-9 last:pb-0 lg:block lg:pb-0 lg:pr-7"
                        >
                            {/* Connector: vertical on small screens, horizontal on large ones */}
                            <span
                                aria-hidden
                                className="absolute bottom-0 left-[17px] top-9 w-px bg-line group-last:hidden lg:bottom-auto lg:left-9 lg:right-0 lg:top-[18px] lg:h-px lg:w-auto"
                            />
                            <span
                                aria-hidden
                                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-white"
                            >
                                {i + 1}
                            </span>
                            <div className="pt-1 lg:pt-6">
                                <h3 className="heading-item">{step.title}</h3>
                                <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
