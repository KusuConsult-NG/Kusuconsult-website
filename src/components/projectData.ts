export type Project = {
    slug: string
    name: string
    category: string
    sector: string
    description: string
}

export const projects: Project[] = [
    {
        slug: 'gonana',
        name: 'Gonana',
        category: 'Agricultural commodity marketplace',
        sector: 'Agriculture',
        description:
            'A marketplace that connects farmers, aggregators and buyers so agricultural commodities can be listed, priced and traded in the open.',
    },
    {
        slug: 'plateaueye',
        name: 'PlateauEYE',
        category: 'Citizen reporting application',
        sector: 'Civic',
        description:
            'A reporting app that lets residents send incidents and concerns straight to the authorities responsible for them.',
    },
    {
        slug: 'gatekipa',
        name: 'Gatekipa',
        category: 'Access and community operations platform',
        sector: 'Communities',
        description:
            'Visitor access, security and day-to-day operations for estates and residential communities, managed from one place.',
    },
    {
        slug: 'easy-sales-export',
        name: 'Easy Sales Export',
        category: 'Digital business platform',
        sector: 'Commerce',
        description: 'A platform that helps businesses sell online, manage orders and reach export markets.',
    },
    {
        slug: 'doer',
        name: 'DOER DApp',
        category: 'Decentralised application',
        sector: 'Web3',
        description: 'A decentralised application built on blockchain infrastructure for transparent, verifiable interactions.',
    },
    {
        slug: 'plateau-contact-centre',
        name: 'Plateau State Citizen Contact Centre',
        category: 'AI-powered public service platform',
        sector: 'Government',
        description:
            'A single point of contact where citizens reach government information and public services, supported by AI-assisted responses.',
    },
    {
        slug: 'plaschema-helpline',
        name: 'PLASCHEMA Helpline',
        category: 'AI-powered healthcare support platform',
        sector: 'Healthcare',
        description:
            'A helpline that supports health insurance enrollees with enquiries, guidance and access to care.',
    },
]
