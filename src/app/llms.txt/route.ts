import { featuredProjects, projects } from '@/content/projects'
import { servicePages } from '@/content/servicePages'
import { company, faqs, services } from '@/content/site'

export const dynamic = 'force-static'

/** Plain-text summary of the company for AI assistants (llmstxt.org). */
export function GET() {
    const work = [...Object.values(featuredProjects), ...projects]
    const body = [
        `# ${company.name}`,
        `> ${company.summary}`,
        `## Contact\n- Address: ${company.address.join(' ')}\n- Email: ${company.email}\n- Phone: ${company.phone.label}\n- Registration: ${company.registration}`,
        `## Services\n${services.map((s) => `- ${s.title}: ${s.text}`).join('\n')}`,
        `## Work\n${work.map((p) => `- ${p.name} (${p.status}): ${p.description}`).join('\n')}`,
        `## Questions\n${faqs.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}`,
        `## Pages\n- [Home](${company.url})\n${servicePages
            .map((p) => `- [${p.name}](${company.url}/services/${p.slug}): ${p.description}`)
            .join('\n')}`,
    ].join('\n\n')

    return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
