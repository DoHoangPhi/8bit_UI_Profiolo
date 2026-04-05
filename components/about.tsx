import { Badge } from './ui/badge';

export function AboutSection() {
    return (
        <section id="about" className="py-24">
            <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl space-y-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-violet-700 dark:text-violet-300">About Me</p>
                    <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Building thoughtful products with clarity and performance.</h2>
                    <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                        I combine product-led thinking with polished frontend craftsmanship to deliver web experiences that feel fast, intuitive, and professional. My work spans startups, design systems, marketing sites, and internal tools.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Badge>4+ years</Badge>
                        <Badge>UI / UX Design</Badge>
                        <Badge>Performance</Badge>
                    </div>
                </div>
                <div className="glass-panel rounded-3xl border border-slate-200/80 p-8 shadow-soft dark:border-slate-700/80">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Experience</p>
                    <div className="mt-8 space-y-5 text-slate-700 dark:text-slate-200">
                        <div>
                            <h3 className="text-lg font-semibold">Developer & Product Partner</h3>
                            <p className="text-sm leading-7">Helping founders ship polished web platforms with fast iteration cycles and strong UX direction.</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Design Systems</h3>
                            <p className="text-sm leading-7">Building reusable component libraries and UI foundations for modern teams.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
