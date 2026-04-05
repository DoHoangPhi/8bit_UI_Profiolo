'use client';

import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Sheet } from './ui/sheet';
import { navLinks } from '@/lib/data';
import { Button } from './ui/button';

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
                <a href="#home" className="text-lg font-semibold tracking-[0.12em] text-slate-950 dark:text-white">
                    8bit Studio
                </a>
                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map(link => (
                        <a key={link.href} href={link.href} className="text-sm text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                            {link.label}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-3 md:hidden">
                    <Sheet
                        open={open}
                        onOpenChange={setOpen}
                        trigger={
                            <Button variant="ghost" size="sm" type="button" className="rounded-full p-2">
                                <Menu className="h-5 w-5" />
                            </Button>
                        }
                    >
                        {navLinks.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="block rounded-2xl border border-slate-800/20 bg-slate-900/90 px-4 py-3 text-base text-slate-100 transition hover:bg-slate-800"
                                onClick={() => setOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
