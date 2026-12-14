import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen pt-20">
      <Hero />
      <Services />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}
