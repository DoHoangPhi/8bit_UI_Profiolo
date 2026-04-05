import { projects } from '@/lib/data';
import { ProjectCard } from './project-card';

export function ProjectsSection() {
    return (
        <section id="projects" className="py-24">
            <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-violet-700 dark:text-violet-300">Projects</p>
                    <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Selected work and case studies.</h2>
                </div>
                <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                    A snapshot of recent projects with thoughtful interfaces, system design, and polished user experiences.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
                {projects.map(project => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>
        </section>
    );
}
