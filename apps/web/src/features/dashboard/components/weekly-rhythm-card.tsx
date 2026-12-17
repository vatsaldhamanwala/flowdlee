import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getMockWeeklyRhythm } from '../dashboard.mock-data';

export function WeeklyRhythmCard() {
  const days = getMockWeeklyRhythm(new Date());
  const maxMinutes = Math.max(...days.map((day) => day.minutes), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Weekly rhythm</CardTitle>
        <CardAction>
          <Link href="/analytics" className="text-primary inline-flex items-center gap-1 text-sm font-medium">
            Analytics <ArrowRight className="size-3.5" />
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3">
          {days.map((day) => (
            <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
              {/* fixed-height track -> gives the bar's percentage height something to be a percentage of */}
              <div className="flex h-36 w-full items-end">
                <div
                  className={cn('w-full rounded-md', day.minutes > 0 ? (day.isToday ? 'bg-primary' : 'bg-mint') : 'bg-muted h-2')}
                  style={day.minutes > 0 ? { height: `${Math.max(8, (day.minutes / maxMinutes) * 100)}%` } : undefined}
                />
              </div>
              <span className="text-muted-foreground text-xs">{day.label}</span>
            </div>
          ))}
        </div>
        <p className="text-muted-foreground mt-4 text-xs">Today is highlighted. Days that have not started yet stay empty.</p>
      </CardContent>
    </Card>
  );
}
