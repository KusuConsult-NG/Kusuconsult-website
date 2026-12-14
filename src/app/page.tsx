import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import Approach from '@/components/Approach'
import About from '@/components/About'
import Contact from '@/components/Contact'

export default function Home() {
    return (
        <main>
            <Hero />
            <Services />
            <Projects />
            <Approach />
            <About />
            <Contact />
        </main>
    )
}
