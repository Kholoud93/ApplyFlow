import type { Metadata } from "next";
import { CalendarView } from "@/components/CalendarView";
import { PageShell } from "@/components/applyflow/page-shell";

export const metadata: Metadata = {
  title: "Calendar — ApplyFlow",
  description: "Track applications by date and follow-up timeline.",
};

export default function CalendarPage() {
  return (
    <PageShell>
      <section className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Calendar</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Application timeline</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Review applications by day and quickly open details for any entry.
        </p>
      </section>
      <CalendarView />
    </PageShell>
  );
}
