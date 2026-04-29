"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, CalendarDays, KanbanSquare, LayoutDashboard, Plus } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function PageShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/calendar", label: "Calendar", icon: CalendarDays },
    { href: "/board", label: "Board", icon: KanbanSquare },
  ];

  function isActive(href: string) {
    if (href === "/") return path === "/" || path === "/jobs";
    return path === href;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Briefcase className="h-4.5 w-4.5" strokeWidth={2.25} />
            </div>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold tracking-tight">ApplyFlow</p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Job tracker</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors ${
                    isActive(item.href)
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/new"
              className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:shadow-[var(--shadow-glow)]"
            >
              <Plus className="h-4 w-4" /> New application
            </Link>
            <Link
              href="/new"
              aria-label="Add application"
              className="sm:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
            >
              <Plus className="h-4 w-4" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main key={path} className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>
    </div>
  );
}
