'use client'

import { motion } from 'framer-motion'
import {
    Wheat,
    Eye,
    KeyRound,
    ShoppingBag,
    Boxes,
    Headset,
    HeartPulse,
    type LucideIcon,
} from 'lucide-react'

type Project = {
    name: string
    category: string
    description: string
    icon: LucideIcon
    color: string
}

const projects: Project[] = [
    {
        name: 'Gonana',
        category: 'Agricultural Commodity Marketplace',
        description:
            'A digital marketplace connecting farmers, aggregators and buyers to trade agricultural commodities with transparency and reach.',
        icon: Wheat,
        color: 'from-emerald-500 to-green-600',
    },
    {
        name: 'PlateauEYE',
        category: 'Citizen Reporting Application',
        description:
            'A citizen reporting app that lets residents submit incidents and concerns directly to the responsible authorities.',
        icon: Eye,
        color: 'from-sky-500 to-blue-600',
    },
    {
        name: 'Gatekipa',
        category: 'Access and Community Operations Platform',
        description:
            'A platform for managing visitor access, security and day-to-day operations across estates and communities.',
        icon: KeyRound,
        color: 'from-amber-500 to-orange-600',
    },
    {
        name: 'Easy Sales Export',
        category: 'Digital Business Platform',
        description:
            'A digital business platform that helps businesses sell, manage orders and reach export markets.',
        icon: ShoppingBag,
        color: 'from-fuchsia-500 to-pink-600',
    },
    {
        name: 'DOER DApp',
        category: 'Decentralised Application',
        description:
            'A decentralised application built on blockchain technology for transparent, trustless digital interactions.',
        icon: Boxes,
        color: 'from-violet-500 to-purple-600',
    },
    {
        name: 'Plateau State Citizen Contact Centre',
        category: 'AI-Powered Public Service Platform',
        description:
            'An AI-powered contact centre that gives citizens a single point of access to government information and public services.',
        icon: Headset,
        color: 'from-indigo-500 to-blue-700',
    },
    {
        name: 'PLASCHEMA Helpline',
        category: 'AI-Powered Healthcare Support Platform',
        description:
            'An AI-powered helpline supporting health insurance enrollees with enquiries, guidance and access to care.',
        icon: HeartPulse,
        color: 'from-rose-500 to-red-600',
    },
]

export default function Projects() {
    return (
        <section id="projects" className="py-24 px-6 bg-slate-900 text-slate-100 relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-0 pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-0 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/35 text-xs font-bold uppercase tracking-wider text-indigo-300"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2 animate-pulse" />
                        Our Portfolio
                    </motion.div>

                    <motion.h3
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white"
                    >
                        Selected Projects and Product Experience
                    </motion.h3>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg text-slate-300 leading-relaxed font-medium"
                    >
                        KusuConsult
                    </motion.p>
                </div>

                {/* Project grid */}
                <div className="flex flex-wrap justify-center gap-6">
                    {projects.map((project, index) => {
                        const Icon = project.icon
                        return (
                            <motion.div
                                key={project.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group relative w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div
                                        className={`w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white shadow-lg`}
                                    >
                                        <Icon size={22} />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-xs font-bold text-slate-500">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <h4 className="text-lg font-bold text-white leading-snug">{project.name}</h4>
                                        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300 mt-1">
                                            {project.category}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-400 leading-relaxed mt-4">{project.description}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
