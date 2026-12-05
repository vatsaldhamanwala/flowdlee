import { Sparkles } from 'lucide-react';

export function SuggestionBox({ title = 'Suggestion', description }: { title?: string; description: string }) {
  return (
    <div className="border-ai-border bg-ai-surface flex items-start gap-3 rounded-xl border p-4">
      <Sparkles className="text-ai mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <p className="text-ai-ink text-sm font-semibold">{title}</p>
        <p className="text-ai-ink/80 mt-1 text-sm">{description}</p>
      </div>
    </div>
  );
}
