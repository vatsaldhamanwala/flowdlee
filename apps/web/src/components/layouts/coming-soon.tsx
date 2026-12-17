import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export function ComingSoon({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="max-w-sm items-center text-center">
        <CardContent className="flex flex-col items-center gap-3">
          <span className="bg-primary-tint text-primary grid size-12 place-items-center rounded-full">
            <Icon className="size-6" aria-hidden />
          </span>
          <Badge variant="warning">Coming soon</Badge>
          <h1 className="text-xl font-semibold">{title}</h1>
          <p className="text-muted-foreground text-sm">{description}</p>
        </CardContent>
      </Card>
    </div>
  );
}
