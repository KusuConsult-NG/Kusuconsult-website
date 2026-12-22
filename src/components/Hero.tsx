import Link from 'next/link'
import LogoMark from './LogoMark'

export default function Hero() {
    return (
        <section className="on-dark bg-night text-white">
            <div className="container-site grid items-center gap-20 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr]">
                <div>
                    <h1 className="text-[2.5rem] font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.75rem]">
                        AI and software solutions, built in Jos for Nigeria.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-night-muted">
                        KusuConsult is an AI, software and IT solutions company in Jos, Plateau State. Since 2017 we
                        have built the systems that public services, businesses and communities run on.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link href="/#contact" className="button bg-brand text-ink hover:bg-brand-light">
                            Start a project
                        </Link>
                        <Link
                            href="/#work"
                            className="button border border-night-muted/60 hover:border-white hover:bg-night-raised"
                        >
                            See our work
                        </Link>
                    </div>
                </div>
                <LogoMark className="hidden w-full max-w-[25rem] justify-self-end lg:block" />
            </div>
        </section>
    )
}
