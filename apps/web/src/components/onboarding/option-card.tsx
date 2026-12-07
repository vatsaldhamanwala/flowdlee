'use client';

import { cn } from '@/lib/utils';
import { Check, type LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface OptionCardProps {
  label: string;
  description?: string;
  icon: LucideIcon;
  badge?: string;
  selected: boolean;
  onSelect: () => void;
  role?: 'radio' | 'checkbox';
}

export function OptionCard({ label, description, icon: Icon, badge, selected, onSelect, role = 'radio' }: OptionCardProps) {
  return (
    <motion.button
      type="button"
      role={role}
      aria-checked={selected}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={cn(
        'flex w-full items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors',
        selected ? 'border-primary bg-primary-tint border-2' : 'border-border bg-card hover:border-primary/40',
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
            selected ? 'bg-primary text-primary-foreground' : 'bg-primary-tint text-primary',
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span>
          <span className="flex items-center gap-2">
            <span className="text-foreground text-sm font-semibold">{label}</span>
            {badge ? <span className="bg-ai-surface text-ai rounded-full px-2 py-0.5 text-xs font-medium">{badge}</span> : null}
          </span>
          {description ? <span className="text-muted-foreground mt-1 block text-sm">{description}</span> : null}
        </span>
      </div>
      <span
        className={cn(
          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
          selected ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/40 bg-transparent',
        )}
      >
        {selected ? <Check className="h-3 w-3" /> : null}
      </span>
    </motion.button>
  );
}
