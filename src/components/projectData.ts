export type Project = {
    slug: string
    name: string
    category: string
    sector: string
    status: string
    description: string
    highlights: string[]
}

// Content follows the KusuConsult company profile. The profile notes that selected work includes
// founder-led ventures and product initiatives, and not all items are direct client contracts.
export const projects: Project[] = [
    {
        slug: 'gonana',
        name: 'Gonana',
        category: 'Agricultural commodity marketplace',
        sector: 'Agriculture',
        status: 'Founder-led venture',
        description:
            'An agritech venture that improves market access for agricultural producers and connects farmers with buyers, reducing the disadvantages smallholders face when dealing with intermediaries.',
        highlights: ['Farmer profiles', 'Commodity listings', 'Buyer discovery', 'Logistics coordination'],
    },
    {
        slug: 'plateaueye',
        name: 'PlateauEYE',
        category: 'Citizen reporting application',
        sector: 'Civic',
        status: 'Civic technology concept',
        description:
            'Built around “see something, say something”: a simple, accessible channel for citizens to report incidents and concerns so the right responders receive structured information.',
        highlights: ['Incident reporting', 'Structured information sharing', 'Mobile-first'],
    },
    {
        slug: 'gatekipa',
        name: 'Gatekipa',
        category: 'Access and community operations platform',
        sector: 'Communities',
        status: 'Platform initiative',
        description:
            'Access management, operational workflows and administrative oversight, designed with a zero-auto-debit approach that keeps users in control of every payment.',
        highlights: ['Mobile workflows', 'Role-based permissions', 'Payment-provider integration'],
    },
    {
        slug: 'easy-sales-export',
        name: 'Easy Sales Export',
        category: 'Digital business platform',
        sector: 'Commerce',
        status: 'Multi-module platform',
        description:
            'A connected platform for digital commerce, export-related services, learning, marketplace activity and cooperative operations.',
        highlights: ['Onboarding and registration', 'Role-based access', 'Payment-enabled workflows'],
    },
    {
        slug: 'doer',
        name: 'DOER DApp',
        category: 'Decentralised application',
        sector: 'Web3',
        status: 'Web3 initiative',
        description:
            'Makes decentralised applications safer to use with user-controlled wallet policies: configurable spending permissions, transaction limits and policy expiry.',
        highlights: ['Wallet connectivity', 'Spending controls', 'Task-based interactions'],
    },
    {
        slug: 'plateau-contact-centre',
        name: 'Plateau State Citizen Contact Centre',
        category: 'AI-powered public service platform',
        sector: 'Government',
        status: 'AI platform',
        description:
            'Improves access to government information and citizen support by telephone and WhatsApp, in English, Hausa and Nigerian Pidgin, with complaint registration, callbacks and staff case management.',
        highlights: ['Conversational AI', 'Speech recognition and voice', 'Knowledge retrieval', 'Telephony'],
    },
    {
        slug: 'plaschema-helpline',
        name: 'PLASCHEMA Helpline',
        category: 'AI-powered healthcare support platform',
        sector: 'Healthcare',
        status: 'AI platform',
        description:
            'An AI voice and WhatsApp assistant for the Plateau State Contributory Healthcare Management Agency, supporting enrollees across all 17 local government areas with enrolment, plans, facilities, ID cards, complaints and appointments.',
        highlights: ['Multilingual assistance', 'Approved knowledge base', 'Privacy-conscious handling'],
    },
]
