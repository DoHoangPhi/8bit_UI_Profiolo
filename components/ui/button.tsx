import * as React from 'react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'default' | 'outline' | 'ghost';
export type ButtonSize = 'default' | 'sm' | 'lg';

interface ButtonProps<T extends React.ElementType = 'button'> {
    as?: T;
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
}

type PolymorphicButtonProps<T extends React.ElementType> = ButtonProps<T> & Omit<React.ComponentPropsWithoutRef<T>, keyof ButtonProps>;

const variantStyles: Record<ButtonVariant, string> = {
    default:
        'bg-slate-950 text-white hover:bg-slate-900 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200',
    outline:
        'border border-slate-200 bg-transparent text-slate-950 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900',
    ghost: 'bg-transparent text-slate-950 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-900'
};

const sizeStyles: Record<ButtonSize, string> = {
    default: 'h-11 px-6 py-3 text-sm',
    sm: 'h-9 px-4 text-sm',
    lg: 'h-12 px-8 text-base'
};

export const Button = React.forwardRef(<T extends React.ElementType = 'button'>(
    { as, className, variant = 'default', size = 'default', ...props }: PolymorphicButtonProps<T>,
    ref: React.ForwardedRef<Element>
) => {
    const Component = as || 'button';
    return (
        <Component
            ref={ref as any}
            className={cn(
                'inline-flex items-center justify-center rounded-full font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
            {...props}
        />
    );
});

Button.displayName = 'Button';
