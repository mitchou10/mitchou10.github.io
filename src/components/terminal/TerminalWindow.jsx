import { Card } from '@/components/ui/card';
import { prefersMacTitleBar } from '@/lib/browser';
import { cn } from '@/lib/utils';

// Evaluated once: the browser does not change during a visit.
const MAC_BAR = prefersMacTitleBar();

const TRAFFIC_LIGHTS = [
  'bg-[#ff5f57] ring-[#e0443e]',
  'bg-[#febc2e] ring-[#dea123]',
  'bg-[#28c840] ring-[#1aab29]',
];

function MacTitleBar({ title }) {
  return (
    <div className="relative flex h-7 items-center border-b border-black/60 bg-gradient-to-b from-[#3d3d3f] to-[#2f2f31] px-3">
      <div className="flex gap-2" aria-hidden="true">
        {TRAFFIC_LIGHTS.map((color) => (
          <span key={color} className={cn('h-3 w-3 rounded-full ring-1 ring-inset', color)} />
        ))}
      </div>
      <span className="pointer-events-none absolute inset-x-0 truncate px-20 text-center font-sans text-[13px] font-medium text-[#b6b6b8]">
        {title}
      </span>
    </div>
  );
}

function DefaultTitleBar({ title }) {
  return (
    <div className="flex items-center gap-2 border-b bg-secondary/60 px-4 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" aria-hidden="true" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" aria-hidden="true" />
      <span className="h-2.5 w-2.5 rounded-full bg-primary/70" aria-hidden="true" />
      <span className="ml-2 truncate font-mono text-xs text-muted-foreground">{title}</span>
    </div>
  );
}

export default function TerminalWindow({ id, title, className, children }) {
  const TitleBar = MAC_BAR ? MacTitleBar : DefaultTitleBar;
  return (
    <Card id={id} className={cn('scroll-mt-20 overflow-hidden bg-card/80 backdrop-blur-sm', className)}>
      <TitleBar title={title} />
      <div className="space-y-4 p-4 sm:p-6">{children}</div>
    </Card>
  );
}
