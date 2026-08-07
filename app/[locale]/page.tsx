import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Organizational from "@/components/Organizational";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certification from "@/components/Certification";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import SocialMedia from "@/components/SocialMedia";
import Footer from "@/components/Footer";
import { setRequestLocale } from 'next-intl/server';

export default async function Home({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const resolvedParams = await params;
    setRequestLocale(resolvedParams?.locale);

    return (
        <>
            <Navbar />

            <section id="home">
                <Hero />
            </section>

            <section id="about">
                <About />
            </section>

            <section id="experience">
                <Experience />
            </section>

            <section id="education">
                <Education />
            </section>

            <section id="organizational">
                <Organizational />
            </section>

            <section id="skills">
                <Skills />
            </section>



            <section id="certification">
                <Certification />
            </section>

            <section id="projects">
                <Projects />
            </section>

            <section id="social-media">
                <SocialMedia />
            </section>

            <section id="contact">
                <Contact />
            </section>

            <Footer />
        </>
    );
}
