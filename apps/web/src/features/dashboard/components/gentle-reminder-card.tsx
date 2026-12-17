import { Droplet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GENTLE_REMINDER } from '../dashboard.mock-data';

export function GentleReminderCard() {
  return (
    <Card variant="cream">
      <CardHeader className="flex items-center gap-2">
        <Droplet className="text-gold-ink size-4" aria-hidden />
        <CardTitle className="text-base font-semibold">A gentle reminder</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm">{GENTLE_REMINDER.message}</p>
      </CardContent>
    </Card>
  );
}
