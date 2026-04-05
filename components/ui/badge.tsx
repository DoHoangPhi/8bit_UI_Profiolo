import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'secondary';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] shadow-sm',
                variant === 'default'
                    ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    : 'bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-200',
                className
            )}
            {...props}
        />
    );
}
