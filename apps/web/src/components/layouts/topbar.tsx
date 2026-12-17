'use client';

import { useRef, useState } from 'react';
import { Bell, Search } from 'lucide-react';
import { useDismiss } from '@/lib/hooks/use-dismiss';
import { useAuth } from '@/providers/auth-provider';
import { Input } from '@/components/ui/input';

export function Topbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useDismiss(menuOpen, () => setMenuOpen(false), menuRef);

  const initials = user?.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="flex items-center gap-4 border-b px-6 py-4">
      <div className="relative max-w-md flex-1">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" aria-hidden />
        {/* not wired yet -> no search endpoint exists */}
        <Input placeholder="Search tasks, notes, breaks" disabled className="h-11 pl-11" />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button
          type="button"
          className="text-muted-foreground hover:bg-primary-tint hover:text-foreground relative grid size-11 shrink-0 place-items-center rounded-lg transition-colors"
          aria-label="Notifications"
        >
          <Bell className="size-5" aria-hidden />
          <span className="bg-primary absolute top-2.5 right-2.5 size-2 rounded-full" aria-hidden />
        </button>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="bg-primary-tint text-primary grid size-11 shrink-0 place-items-center rounded-full text-sm font-semibold"
          >
            {initials}
          </button>

          {menuOpen ? (
            <div
              role="menu"
              className="bg-card border-border absolute top-full right-0 z-20 mt-2 w-48 rounded-xl border p-2 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
            >
              <div className="px-2 py-1.5">
                <p className="truncate text-sm font-semibold">{user?.name}</p>
                <p className="text-muted-foreground truncate text-xs">{user?.email}</p>
              </div>
              <button
                type="button"
                onClick={() => logout()}
                className="hover:bg-primary-tint text-foreground w-full rounded-lg px-2 py-1.5 text-left text-sm transition-colors"
              >
                Log out
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
