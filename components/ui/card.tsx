import * as React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    accent?: boolean;
}

export function Card({ className, accent, ...props }: CardProps) {
    return (
        <div
            className={cn(
                'glass-panel rounded-3xl border border-slate-200/80 shadow-soft transition-transform duration-300 hover:-translate-y-1 dark:border-slate-700/60',
                accent && 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-lg',
                className
            )}
            {...props}
        />
    );
}
