import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function TerminalWindow({ id, title, className, children }) {
  return (
    <Card id={id} className={cn('scroll-mt-20 overflow-hidden bg-card/80 backdrop-blur-sm', className)}>
      <div className="flex items-center gap-2 border-b bg-secondary/60 px-4 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary/70" aria-hidden="true" />
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">{title}</span>
      </div>
      <div className="space-y-4 p-4 sm:p-6">{children}</div>
    </Card>
  );
}
