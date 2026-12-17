import { Badge } from '@/components/ui/badge';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_BREAK_HEALTH } from '../dashboard.mock-data';

const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BreakHealthCard() {
  const offset = CIRCUMFERENCE * (1 - MOCK_BREAK_HEALTH.score / 100);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Break health</CardTitle>
        <CardAction>
          <Badge>{MOCK_BREAK_HEALTH.status}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        {/* the number sits in HTML on top of the ring -> rotating SVG text spins it around the corner, not the centre */}
        <div className="relative grid size-22 shrink-0 place-items-center">
          <svg width="88" height="88" viewBox="0 0 88 88" className="absolute inset-0 -rotate-90">
            <circle cx="44" cy="44" r={RADIUS} fill="none" stroke="var(--color-muted)" strokeWidth="8" />
            <circle
              cx="44"
              cy="44"
              r={RADIUS}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
            />
          </svg>
          <span className="relative text-xl font-bold">{MOCK_BREAK_HEALTH.score}</span>
        </div>
        <div>
          <p className="text-3xl font-bold">
            {MOCK_BREAK_HEALTH.score} <span className="text-muted-foreground text-base font-normal">/ 100</span>
          </p>
          <p className="text-muted-foreground mt-1 text-sm">{MOCK_BREAK_HEALTH.summary}</p>
        </div>
      </CardContent>
    </Card>
  );
}
