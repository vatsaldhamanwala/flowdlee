import { Info } from 'lucide-react';

export function ProTipCard({ tip }: { tip: string }) {
  return (
    <div className="border-border bg-card shadow-card flex items-start gap-3 rounded-xl border p-4">
      <Info className="text-primary mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <p className="text-foreground text-sm font-semibold">Pro tip</p>
        <p className="text-muted-foreground mt-1 text-sm">{tip}</p>
      </div>
    </div>
  );
}
