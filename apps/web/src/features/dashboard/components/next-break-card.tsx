import { Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_NEXT_BREAK } from '../dashboard.mock-data';

export function NextBreakCard() {
  return (
    <Card>
      <CardHeader className="flex items-center gap-3">
        <span className="bg-surface-cream text-gold-ink grid size-8 shrink-0 place-items-center rounded-full">
          <Eye className="size-4" aria-hidden />
        </span>
        <CardTitle className="text-base font-semibold">Next break</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-4xl font-bold">
          {MOCK_NEXT_BREAK.minutesAway} <span className="text-muted-foreground text-base font-normal">min</span>
        </p>
        <p className="text-muted-foreground mt-2 text-sm">
          {MOCK_NEXT_BREAK.title}. {MOCK_NEXT_BREAK.description}
        </p>
        <button type="button" disabled className="text-muted-foreground mt-3 text-sm font-medium">
          Preview break →
        </button>
      </CardContent>
    </Card>
  );
}
