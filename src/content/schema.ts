import { company, faqs, sectors, services } from './site'
import type { ServicePage } from './servicePages'

const organizationId = `${company.url}/#organization`

// Only facts stated on the site belong here. Do not add ratings or reviews that visitors cannot see.
const organization = {
    '@type': 'ProfessionalService',
    '@id': organizationId,
    name: company.name,
    alternateName: 'Kusu Consult',
    url: company.url,
    logo: `${company.url}/images/mark.png`,
    image: `${company.url}/opengraph-image.png`,
    description: company.summary,
    foundingDate: company.founded,
    email: company.email,
    telephone: company.phone.href.replace('tel:', ''),
    identifier: { '@type': 'PropertyValue', name: 'Company registration number', value: company.registration },
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'No. 23, Nenrot Plaza, Domkat Bali Road',
        addressLocality: 'Jos',
        addressRegion: 'Plateau State',
        addressCountry: 'NG',
    },
    areaServed: [
        { '@type': 'City', name: 'Jos' },
        { '@type': 'State', name: 'Plateau State' },
        { '@type': 'Country', name: 'Nigeria' },
    ],
    knowsAbout: [...services.map((service) => service.title), ...sectors],
    knowsLanguage: ['en', 'ha', 'pcm'],
}

const faqPage = (questions: { question: string; answer: string }[], url: string) => ({
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: questions.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
})

export const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        organization,
        {
            '@type': 'WebSite',
            '@id': `${company.url}/#website`,
            url: company.url,
            name: company.name,
            inLanguage: 'en-NG',
            publisher: { '@id': organizationId },
        },
        faqPage(faqs, `${company.url}/`),
    ],
}

export function serviceSchema(page: ServicePage) {
    const url = `${company.url}/services/${page.slug}`
    return {
        '@context': 'https://schema.org',
        '@graph': [
            organization,
            {
                '@type': 'Service',
                '@id': `${url}#service`,
                name: page.name,
                url,
                description: page.description,
                provider: { '@id': organizationId },
                areaServed: organization.areaServed,
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: company.url },
                    { '@type': 'ListItem', position: 2, name: page.name, item: url },
                ],
            },
            faqPage(page.questions, url),
        ],
    }
}
