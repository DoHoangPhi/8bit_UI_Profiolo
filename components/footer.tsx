import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t border-slate-200/80 bg-slate-50 py-10 dark:border-slate-800 dark:bg-slate-950">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-slate-600 dark:text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                <p>© 2026 8bit Studio. Designed for modern developer portfolios.</p>
                <div className="flex items-center gap-4 text-slate-500 transition-colors dark:text-slate-400">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">
                        <Github className="h-5 w-5" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">
                        <Linkedin className="h-5 w-5" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">
                        <Twitter className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
