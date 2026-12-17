'use client';

import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useWorkHours } from '@/features/user-preferences/use-work-hours';
import { cn } from '@/lib/utils';
import { PLANNER_MOCK_RHYTHM, PLANNER_MOCK_STATS } from '../planner.mock-data';

export function DailyRhythmCard({ taskCount }: { taskCount: number }) {
  const workHours = useWorkHours();

  return (
    <Card size="sm" className="self-start">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Daily rhythm</CardTitle>
        {workHours ? (
          <CardAction className="self-center">
            <span className="text-muted-foreground text-xs">{workHours}</span>
          </CardAction>
        ) : null}
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {PLANNER_MOCK_RHYTHM.map((block) => (
          <div key={block.time} className="flex gap-3">
            <span className="text-muted-foreground w-10 shrink-0 text-xs">{block.time}</span>
            <div
              className={cn(
                'flex-1 rounded-lg border px-3 py-2',
                block.type === 'break' ? 'bg-surface-cream border-transparent' : block.active ? 'border-primary bg-primary-tint' : 'border-border',
              )}
            >
              <p className="text-sm font-medium">
                {block.title}
                {block.active ? ' · now' : ''}
              </p>
              <p className="text-muted-foreground text-xs">{block.subtitle}</p>
            </div>
          </div>
        ))}
      </CardContent>

      <CardFooter className="bg-card grid grid-cols-3 gap-2">
        <div>
          <p className="text-muted-foreground text-xs">Focus</p>
          <p className="text-sm font-semibold">{PLANNER_MOCK_STATS.focus}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-xs">Breaks</p>
          <p className="text-sm font-semibold">{PLANNER_MOCK_STATS.breaks}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-xs">Tasks</p>
          <p className="text-sm font-semibold">{taskCount}</p>
        </div>
      </CardFooter>
    </Card>
  );
}
