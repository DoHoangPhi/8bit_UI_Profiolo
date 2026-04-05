import { ArrowRight, Github, Globe } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    repo: string;
    demo: string;
}

export function ProjectCard({ title, description, tags, repo, demo }: ProjectCardProps) {
    return (
        <Card className="group overflow-hidden p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Project</p>
                    <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-slate-100">{title}</h3>
                </div>
                <ArrowRight className="h-5 w-5 text-violet-500 transition group-hover:translate-x-1" />
            </div>
            <p className="mb-6 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
            <div className="mb-6 flex flex-wrap gap-2">
                {tags.map(tag => (
                    <Badge key={tag} variant="secondary">
                        {tag}
                    </Badge>
                ))}
            </div>
            <div className="flex flex-wrap gap-3">
                <Button as="a" variant="outline" size="sm" href={demo} target="_blank" rel="noreferrer">
                    <Globe className="mr-2 h-4 w-4" /> Live demo
                </Button>
                <Button as="a" variant="ghost" size="sm" href={repo} target="_blank" rel="noreferrer">
                    <Github className="mr-2 h-4 w-4" /> GitHub
                </Button>
            </div>
        </Card>
    );
}
