import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

export function HeroSection() {
    return (
        <section id="home" className="py-24">
            <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-24">
                <div className="space-y-8">
                    <p className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700 dark:bg-violet-950/30 dark:text-violet-200">
                        <Sparkles className="h-4 w-4" /> Modern developer portfolio
                    </p>
                    <div className="space-y-6">
                        <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
                            Crafting thoughtful digital products with beautiful code.
                        </h1>
                        <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                            I build fast, scalable applications with a design-first mindset. Specializing in modern web experiences with Next.js, Tailwind CSS, and delightful interactions.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <a href="#projects">
                            <Button size="lg">View Projects</Button>
                        </a>
                        <a href="#contact">
                            <Button variant="outline" size="lg">
                                Contact Me
                            </Button>
                        </a>
                    </div>
                </div>
                <div className="relative isolate overflow-hidden rounded-[2rem] border border-slate-200/90 bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 p-10 shadow-soft dark:border-slate-700">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_38%)]" />
                    <div className="relative z-10 flex h-full flex-col justify-between gap-6 text-white">
                        <div>
                            <p className="text-sm uppercase tracking-[0.28em] text-violet-300">Fullstack Developer</p>
                            <h2 className="mt-4 text-3xl font-semibold">I create brand-led products for startups, teams, and founders.</h2>
                        </div>
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                            <p className="text-sm text-slate-200">Featured Work</p>
                            <div className="mt-3 flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-xl font-semibold">Project Launch</p>
                                    <p className="text-sm text-slate-300">Designed a full product landing experience.</p>
                                </div>
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.24em] text-violet-200">
                                    Live
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
