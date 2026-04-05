'use client';

import { Mail, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export function ContactSection() {
    return (
        <section id="contact" className="py-24">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                <div className="space-y-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-violet-700 dark:text-violet-300">Contact</p>
                    <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Let's build something great together.</h2>
                    <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                        Whether you have a project idea or need help launching a new product, I'm available for contract work and full-time opportunities.
                    </p>
                    <div className="flex items-center gap-3 rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-soft dark:border-slate-700/80 dark:bg-slate-900/70">
                        <Mail className="h-5 w-5 text-violet-500" />
                        <span className="text-sm text-slate-700 dark:text-slate-200">hello@8bitstudio.dev</span>
                    </div>
                </div>
                <form className="space-y-6 rounded-[2rem] border border-slate-200/80 bg-white/90 p-8 shadow-soft dark:border-slate-700/80 dark:bg-slate-950/90">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input placeholder="Name" />
                        <Input placeholder="Email" type="email" />
                    </div>
                    <Input placeholder="Subject" />
                    <Textarea placeholder="Tell me about your project" />
                    <Button size="lg" type="submit">
                        <Send className="mr-2 h-4 w-4" /> Send message
                    </Button>
                </form>
            </div>
        </section>
    );
}
