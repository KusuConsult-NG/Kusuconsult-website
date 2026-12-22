export type ServicePage = {
    slug: string
    name: string
    metaTitle: string
    description: string
    heading: string
    intro: string
    offerings: { title: string; text: string }[]
    examples: { name: string; text: string }[]
    questions: { question: string; answer: string }[]
}

export const servicePages: ServicePage[] = [
    {
        slug: 'ai-solutions',
        name: 'AI solutions',
        metaTitle: 'AI Solutions Company in Jos, Plateau State, Nigeria',
        description:
            'KusuConsult builds AI voice and WhatsApp assistants, workflow automation and analytics for government and business in Jos, Plateau State and across Nigeria.',
        heading: 'AI solutions in Jos, Plateau State',
        intro: 'KusuConsult builds practical AI for Nigerian institutions and businesses: assistants that answer calls and WhatsApp messages, automation that removes repetitive work, and analytics that support better decisions.',
        offerings: [
            {
                title: 'Voice and WhatsApp assistants',
                text: 'Assistants that answer questions, register complaints and arrange callbacks, in English, Hausa and Nigerian Pidgin.',
            },
            {
                title: 'Knowledge assistants',
                text: 'Answers drawn from content your organisation has approved, so people get consistent information.',
            },
            {
                title: 'Workflow automation',
                text: 'AI that sorts requests, routes them to the right person and prepares routine work for review.',
            },
            {
                title: 'Analytics and decision support',
                text: 'Reports and dashboards that show what people ask for and where work is getting stuck.',
            },
            {
                title: 'AI in existing products',
                text: 'AI features added to the software you already use, without replacing it.',
            },
            {
                title: 'AI strategy',
                text: 'An honest view of where AI is worth using, weighed against reliability, privacy and cost.',
            },
        ],
        examples: [
            {
                name: 'Plateau State Citizen Contact Centre',
                text: 'An AI platform that gives citizens government information and support by telephone and WhatsApp in three languages, with complaint registration, callbacks and staff case management.',
            },
            {
                name: 'PLASCHEMA Helpline',
                text: 'An AI voice and WhatsApp assistant for the Plateau State Contributory Healthcare Management Agency, supporting enrollees across all 17 local government areas.',
            },
        ],
        questions: [
            {
                question: 'Is there an AI company in Jos, Plateau State?',
                answer: 'Yes. KusuConsult is based at Nenrot Plaza, Domkat Bali Road, Jos, and builds AI assistants, automation and analytics for government and business.',
            },
            {
                question: 'Can an AI assistant hand over to a person?',
                answer: 'Yes. An assistant can register a request, arrange a callback and pass the details to your staff through case management.',
            },
            {
                question: 'How do you handle sensitive information?',
                answer: 'We design for data protection and access control from the start, and limit assistants to approved information. Our privacy policy explains how we handle personal data.',
            },
        ],
    },
    {
        slug: 'software-development',
        name: 'Software development',
        metaTitle: 'Software Development Company in Jos, Plateau State, Nigeria',
        description:
            'KusuConsult designs and builds web platforms, mobile apps, dashboards and payment systems for organisations in Jos, Plateau State and across Nigeria.',
        heading: 'Software development in Jos, Plateau State',
        intro: 'KusuConsult designs, builds and supports custom software for Nigerian businesses and public institutions, from registration portals and mobile apps to marketplaces and management systems.',
        offerings: [
            {
                title: 'Web platforms and portals',
                text: 'Registration, onboarding and self-service portals that replace paper forms and scattered spreadsheets.',
            },
            {
                title: 'Mobile apps',
                text: 'Apps designed for the devices and connections your users really have.',
            },
            {
                title: 'Dashboards and management systems',
                text: 'One place to track operations, approvals and records, with access based on each person’s role.',
            },
            {
                title: 'Payments',
                text: 'Payment-enabled workflows connected to the payment provider you choose.',
            },
            {
                title: 'APIs and integrations',
                text: 'Connections between your existing systems, so staff enter information once.',
            },
            {
                title: 'Web3 applications',
                text: 'Decentralised applications and smart contracts, backed by nine years of Web3 work.',
            },
        ],
        examples: [
            {
                name: 'Gonana',
                text: 'An agricultural marketplace that connects farmers with buyers through produce listings, farmer profiles and logistics coordination.',
            },
            {
                name: 'Easy Sales Export',
                text: 'A platform for digital commerce, export services, learning, marketplace activity and cooperative operations.',
            },
            {
                name: 'Gatekipa',
                text: 'Access management and administration for communities, with role-based permissions and payment integration.',
            },
        ],
        questions: [
            {
                question: 'Do you only work with organisations in Jos?',
                answer: 'No. Our office is in Jos, Plateau State, and we work with organisations across Nigeria.',
            },
            {
                question: 'What happens before development starts?',
                answer: 'We learn your objectives, users and constraints, then agree a clear scope, user journeys and an implementation roadmap.',
            },
            {
                question: 'Do you provide support after launch?',
                answer: 'Yes. We train your team before launch and use feedback afterwards to keep improving the system.',
            },
        ],
    },
]
