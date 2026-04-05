'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface SheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    trigger: React.ReactNode;
    children: React.ReactNode;
}

export function Sheet({ open, onOpenChange, trigger, children }: SheetProps) {
    return (
        <div className="relative">
            <div onClick={() => onOpenChange(true)}>{trigger}</div>
            {open ? (
                <div className="fixed inset-0 z-50 flex items-start justify-end bg-slate-950/60 p-4 backdrop-blur-sm">
                    <div className="min-h-full w-full max-w-xs rounded-3xl border border-slate-800/80 bg-slate-950 p-6 shadow-2xl dark:border-slate-700">
                        <button
                            type="button"
                            onClick={() => onOpenChange(false)}
                            className="mb-8 inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 transition hover:border-slate-500 hover:text-white"
                        >
                            Close
                        </button>
                        <div className="space-y-6 text-slate-100">{children}</div>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
