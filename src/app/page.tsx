import Hero from '@/components/Hero'
import Work from '@/components/Work'
import Services from '@/components/Services'
import Approach from '@/components/Approach'
import About from '@/components/About'
import Contact from '@/components/Contact'

export default function Home() {
    return (
        <main id="main">
            <Hero />
            <Work />
            <Services />
            <Approach />
            <About />
            <Contact />
        </main>
    )
}
