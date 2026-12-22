import Hero from '@/components/Hero'
import Work from '@/components/Work'
import Services from '@/components/Services'
import Approach from '@/components/Approach'
import JsonLd from '@/components/JsonLd'
import { homeSchema } from '@/content/schema'
import About from '@/components/About'
import Faq from '@/components/Faq'
import Contact from '@/components/Contact'

export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
    return (
        <main id="main">
            <JsonLd data={homeSchema} />
            <Hero />
            <Work />
            <Services />
            <Approach />
            <About />
            <Faq />
            <Contact />
        </main>
    )
}
