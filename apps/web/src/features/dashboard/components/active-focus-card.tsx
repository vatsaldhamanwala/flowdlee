import { Target } from 'lucide-react';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_ACTIVE_FOCUS } from '../dashboard.mock-data';

export function ActiveFocusCard() {
  return (
    <Card className="bg-primary text-primary-foreground border-primary">
      <CardHeader>
        <CardTitle className="text-primary-foreground text-base font-semibold">Active focus</CardTitle>
        <CardAction>
          <Target className="size-5 opacity-80" aria-hidden />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-4xl font-bold">{MOCK_ACTIVE_FOCUS.remainingLabel}</p>
        <p className="mt-2 text-sm opacity-90">{MOCK_ACTIVE_FOCUS.taskTitle} · remaining in this session</p>
        <div className="bg-primary-foreground/20 mt-4 h-1.5 w-full overflow-hidden rounded-full">
          <div className="bg-primary-foreground h-full rounded-full" style={{ width: `${MOCK_ACTIVE_FOCUS.progressPercent}%` }} />
        </div>
      </CardContent>
    </Card>
  );
}
