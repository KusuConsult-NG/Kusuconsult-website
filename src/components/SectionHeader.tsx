import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function SectionHeader({
    index,
    label,
    title,
    intro,
    tone = 'light',
}: {
    index: string
    label: string
    title: ReactNode
    intro?: ReactNode
    tone?: 'light' | 'dark'
}) {
    const muted = tone === 'dark' ? 'text-cream/55' : 'text-stone'
    const rule = tone === 'dark' ? 'border-cream/15' : 'border-line'
    return (
        <div className={`grid grid-cols-12 gap-x-6 gap-y-8 border-t pt-6 ${rule}`}>
            <div className={`col-span-12 md:col-span-3 eyebrow ${muted}`}>
                <span className={tone === 'dark' ? 'text-cream' : 'text-ink'}>{index}</span>
                <span className="mx-2">/</span>
                {label}
            </div>
            <Reveal className="col-span-12 md:col-span-9">
                <h2 className="display text-[2.5rem] leading-[1.02] md:text-6xl lg:text-[5.25rem]">{title}</h2>
                {intro && <p className={`mt-8 max-w-xl text-lg leading-relaxed ${muted}`}>{intro}</p>}
            </Reveal>
        </div>
    )
}
