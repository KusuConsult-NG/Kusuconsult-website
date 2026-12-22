export const company = {
    name: 'KusuConsult',
    url: 'https://www.kusuconsult.com',
    founded: '2017',
    summary:
        'KusuConsult is an AI, software and IT solutions company in Jos, Plateau State, Nigeria. Since 2017 it has designed, built and supported digital products for government institutions, businesses and communities.',
    registration: 'RC 1864177',
    email: 'admin@kusuconsult.com',
    phone: { label: '+234 703 617 1049', href: 'tel:+2347036171049' },
    address: ['No. 23, Nenrot Plaza, Domkat Bali Road,', 'Jos, Plateau State, Nigeria'],
}

export const navigation = [
    { name: 'Work', href: '/#work' },
    { name: 'Services', href: '/#services' },
    { name: 'Approach', href: '/#approach' },
    { name: 'About', href: '/#about' },
]

export const services: { title: string; text: string; href?: string }[] = [
    {
        title: 'Custom software',
        href: '/services/software-development',
        text: 'Web platforms, mobile apps, dashboards and payment-enabled systems, built around how your organisation works.',
    },
    {
        title: 'Digital transformation',
        text: 'Onboarding, records, approvals and reporting moved from paper and spreadsheets into one structured process.',
    },
    {
        title: 'AI and data',
        href: '/services/ai-solutions',
        text: 'Voice and chat assistants, workflow automation and analytics, used where they add measurable value.',
    },
    {
        title: 'Public-sector and civic technology',
        text: 'Citizen-facing services and inter-agency workflows with accountability and data protection designed in.',
    },
    {
        title: 'Blockchain and Web3',
        text: 'Decentralised applications and smart contracts for practical needs in trade, finance and agriculture, backed by nine years of Web3 work.',
    },
    {
        title: 'Product and project management',
        text: 'Scoping, technical documentation, roadmaps and quality assurance that get an idea ready to deliver.',
    },
    {
        title: 'Training and developer education',
        text: 'Workshops, speaking and mentoring that give people the confidence to use and build technology.',
    },
]

export const steps = [
    { title: 'Understand', text: 'We learn your objectives, users, existing processes and constraints.' },
    { title: 'Define', text: 'You get a clear scope, user journeys and an implementation roadmap.' },
    { title: 'Build', text: 'We design and develop for usability, security and your operating environment.' },
    { title: 'Test', text: 'Your team tries it, gets trained and signs it off before launch.' },
    { title: 'Support', text: 'We use feedback after launch to keep the solution useful.' },
]

export const sectors = [
    'Public sector and civic institutions',
    'Agriculture and commodity trade',
    'Small and medium-sized enterprises',
    'Financial technology and Web3',
    'Education and talent development',
]

// Merges the company profile's core values and working principles, which overlap.
export const values = [
    { title: 'Practicality', text: 'Build for real needs and real operating conditions.' },
    { title: 'Integrity', text: 'Be clear about scope, assumptions and delivery status.' },
    { title: 'Security and privacy', text: 'Handle sensitive information and access responsibly.' },
    { title: 'Inclusion', text: 'Allow for differences in connectivity, devices and digital literacy.' },
    { title: 'Collaboration', text: 'Involve clients and stakeholders throughout.' },
]

export const programmes = [
    {
        title: 'Women in Tech & Blockchain',
        text: 'Meetups led by women in the field, bringing more women into blockchain with mentors who have done it.',
    },
    {
        title: 'Blockchain Development Academy',
        text: 'Three-month bootcamps for new and experienced engineers, focused on growing the number of women developers.',
    },
]

export const faqs = [
    {
        question: 'What does KusuConsult do?',
        answer: 'KusuConsult is a technology company in Jos, Plateau State, Nigeria. It builds AI assistants, custom software, mobile apps and Web3 applications, and helps organisations move manual processes onto digital systems.',
    },
    {
        question: 'Which AI solutions does KusuConsult build?',
        answer: 'Voice and WhatsApp assistants, workflow automation, decision support and analytics. Its AI platforms include the Plateau State Citizen Contact Centre and the PLASCHEMA Helpline.',
    },
    {
        question: 'Can your AI assistants work in Nigerian languages?',
        answer: 'Yes. The Plateau State Citizen Contact Centre is designed for English, Hausa and Nigerian Pidgin, by telephone and WhatsApp.',
    },
    {
        question: 'Who does KusuConsult work with?',
        answer: 'Government and civic institutions, agriculture and commodity businesses, small and medium-sized enterprises, financial technology and Web3 teams, and education organisations.',
    },
    {
        question: 'How do I start a project?',
        answer: 'Send a message through the contact form, email admin@kusuconsult.com or call +234 703 617 1049. The first consultation is free. The office is at Nenrot Plaza, Domkat Bali Road, Jos.',
    },
]
