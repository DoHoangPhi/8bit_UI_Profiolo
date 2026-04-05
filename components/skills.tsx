import { skillCategories } from '@/lib/data';
import { Badge } from './ui/badge';

export function SkillsSection() {
    return (
        <section id="skills" className="py-24">
            <div className="mb-12">
                <p className="text-sm uppercase tracking-[0.28em] text-violet-700 dark:text-violet-300">Skills</p>
                <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Technologies and tools I use daily.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
                {skillCategories.map(category => (
                    <div key={category.label} className="glass-panel rounded-3xl border border-slate-200/80 p-8 shadow-soft dark:border-slate-700/80">
                        <h3 className="mb-6 text-xl font-semibold text-slate-950 dark:text-white">{category.label}</h3>
                        <div className="flex flex-wrap gap-3">
                            {category.skills.map(skill => (
                                <Badge key={skill}>{skill}</Badge>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
