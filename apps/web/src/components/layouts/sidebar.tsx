'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Bell, Calendar, Coffee, CreditCard, Leaf, LayoutGrid, Moon, Settings, Target } from 'lucide-react';
import { useTheme } from '@/lib/hooks/use-theme';
import { cn } from '@/lib/utils';
import { useAuth } from '@/providers/auth-provider';
import { Switch } from '@/components/ui/switch';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
  { label: 'Planner', href: '/planner', icon: Calendar },
  { label: 'Focus', href: '/focus', icon: Target },
  { label: 'Breaks', href: '/breaks', icon: Coffee },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
];

const ACCOUNT_ITEMS = [
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Billing', href: '/billing', icon: CreditCard },
];

function NavLink({ href, label, icon: Icon }: { href: string; label: string; icon: typeof LayoutGrid }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
        active ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent/60',
      )}
    >
      <Icon className="size-[18px]" aria-hidden />
      {label}
    </Link>
  );
}

export function Sidebar() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <aside className="bg-sidebar border-sidebar-border flex h-screen w-64 shrink-0 flex-col border-r px-4 py-6">
      <Link href="/dashboard" className="mb-8 flex items-center gap-2.5 px-2">
        <span className="bg-primary text-primary-foreground grid size-9 place-items-center rounded-md">
          <Leaf className="size-5" aria-hidden />
        </span>
        <span className="text-xl font-bold tracking-tight">Flowdlee</span>
      </Link>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </nav>

      <div className="mt-6 flex flex-col gap-1">
        <p className="text-muted-foreground px-3 text-xs font-semibold tracking-wide uppercase">Account</p>
        {ACCOUNT_ITEMS.map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-4">
        <div className="flex items-center justify-between px-3">
          <span className="text-sidebar-foreground flex items-center gap-2 text-sm font-medium">
            <Moon className="size-[18px]" aria-hidden />
            Dark mode
          </span>
          <Switch checked={isDark} onCheckedChange={toggleTheme} aria-label="Toggle dark mode" />
        </div>

        <div className="flex items-center gap-3 px-3">
          <span className="bg-primary-tint text-primary grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold">
            {user?.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="text-sidebar-foreground block truncate text-sm font-semibold">{user?.name}</span>
            <span className="text-muted-foreground block text-xs">Pro plan</span>
          </span>
        </div>
      </div>
    </aside>
  );
}
