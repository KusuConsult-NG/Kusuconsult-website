import type { MetadataRoute } from 'next'
import { servicePages } from '@/content/servicePages'
import { company } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = ['', ...servicePages.map((page) => `/services/${page.slug}`), '/privacy-policy']
    return paths.map((path) => ({ url: `${company.url}${path}` }))
}
