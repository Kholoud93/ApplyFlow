import { Link, useRouterState } from "@tanstack/react-router";
import { Briefcase, Plus } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function PageShell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Briefcase className="h-4.5 w-4.5" strokeWidth={2.25} />
            </div>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold tracking-tight">ApplyFlow</p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Job tracker</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/new"
              className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:shadow-[var(--shadow-glow)]"
            >
              <Plus className="h-4 w-4" /> New application
            </Link>
            <Link
              to="/new"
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
