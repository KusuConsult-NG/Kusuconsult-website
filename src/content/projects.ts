// Content follows the KusuConsult company profile. The profile notes that selected work includes
// ventures and product initiatives, and not all items are direct client contracts, so each
// project states its status. `panel` is the background of the project's illustration.

export type Project = {
    slug: string
    name: string
    status: string
    description: string
    panel: string
}

export const projects: Project[] = [
    {
        slug: 'plateau-contact-centre',
        name: 'Plateau State Citizen Contact Centre',
        status: 'AI platform for government',
        description:
            'Citizens call or send a WhatsApp message in English, Hausa or Nigerian Pidgin to get government information or register a complaint. Staff follow up through callbacks and case management.',
        panel: 'bg-brand',
    },
    {
        slug: 'plaschema-helpline',
        name: 'PLASCHEMA Helpline',
        status: 'AI platform for healthcare',
        description:
            'A voice and WhatsApp assistant for the Plateau State Contributory Healthcare Management Agency. It helps enrollees in all 17 local government areas with enrolment, plans, facilities, ID cards and appointments, answering from an approved knowledge base.',
        panel: 'bg-[#0E4A52]',
    },
    {
        slug: 'gonana',
        name: 'Gonana',
        status: 'Agritech venture',
        description:
            'A commodity marketplace that connects farmers directly with buyers, with produce listings, farmer profiles and logistics coordination.',
        panel: 'bg-[#E4572E]',
    },
    {
        slug: 'easy-sales-export',
        name: 'Easy Sales Export',
        status: 'Commerce platform',
        description: 'One platform for digital commerce, export services, learning, marketplace activity and cooperative operations.',
        panel: 'bg-[#CDE9F7]',
    },
    {
        slug: 'gatekipa',
        name: 'Gatekipa',
        status: 'Community platform initiative',
        description: 'Access management and administration for communities, with no automatic debits, so users control every payment.',
        panel: 'bg-[#52A5AD]',
    },
    {
        slug: 'plateaueye',
        name: 'PlateauEYE',
        status: 'Civic technology concept',
        description: 'A mobile-first way for citizens to report incidents, so the right responders receive structured information.',
        panel: 'bg-[#0E4A52]',
    },
    {
        slug: 'doer',
        name: 'DOER DApp',
        status: 'Web3 initiative',
        description: 'Safer decentralised applications through wallet policies that users control: spending permissions, transaction limits and expiry.',
        panel: 'bg-ink',
    },
]
