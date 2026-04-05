import { AboutSection } from '@/components/about';
import { ContactSection } from '@/components/contact';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero';
import { Navbar } from '@/components/navbar';
import { ProjectsSection } from '@/components/projects';
import { SkillsSection } from '@/components/skills';

export default function HomePage() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <div className="mx-auto max-w-6xl px-6 pb-24 pt-24 lg:px-8">
                <HeroSection />
                <AboutSection />
                <ProjectsSection />
                <SkillsSection />
                <ContactSection />
            </div>
            <Footer />
        </main>
    );
}
