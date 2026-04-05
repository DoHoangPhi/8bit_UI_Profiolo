import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: '8bit Portfolio',
    description: 'Modern developer portfolio built with Next.js and Tailwind CSS.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
                {children}
            </body>
        </html>
    );
}
