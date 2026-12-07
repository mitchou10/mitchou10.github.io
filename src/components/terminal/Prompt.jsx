import { PROFILE } from '@/content/shared';

export default function Prompt({ cmd, path = '~', cursor = false }) {
  return (
    <p className="font-mono text-sm">
      <span className="text-primary">{PROFILE.handle}@portfolio</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-sky-400">{path}</span>
      <span className="text-muted-foreground">$ </span>
      <span className="text-foreground">{cmd}</span>
      {cursor && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-cursor bg-primary" aria-hidden="true" />}
    </p>
  );
}
