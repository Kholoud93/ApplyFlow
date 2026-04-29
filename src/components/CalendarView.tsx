"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReminderBadge } from "@/components/ReminderBadge";
import { StatusBadge } from "@/components/applyflow/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useJobs } from "@/data/jobs-store";

function toIsoDateUtc(date: Date) {
  const year = date.getUTCFullYear();
  const month = `${date.getUTCMonth() + 1}`.padStart(2, "0");
  const day = `${date.getUTCDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getMonthGrid(monthDate: Date) {
  const year = monthDate.getUTCFullYear();
  const month = monthDate.getUTCMonth();

  const first = new Date(Date.UTC(year, month, 1));
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const startOffset = first.getUTCDay();

  const cells: { iso: string; day: number; inMonth: boolean }[] = [];

  for (let i = 0; i < startOffset; i += 1) {
    const d = new Date(Date.UTC(year, month, 1 - (startOffset - i)));
    cells.push({ iso: toIsoDateUtc(d), day: d.getUTCDate(), inMonth: false });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const d = new Date(Date.UTC(year, month, day));
    cells.push({ iso: toIsoDateUtc(d), day, inMonth: true });
  }

  let nextMonthDay = 1;
  while (cells.length % 7 !== 0) {
    const d = new Date(Date.UTC(year, month + 1, nextMonthDay));
    cells.push({ iso: toIsoDateUtc(d), day: d.getUTCDate(), inMonth: false });
    nextMonthDay += 1;
  }

  return cells;
}

export function CalendarView() {
  const jobs = useJobs();
  const [monthDate, setMonthDate] = useState(() => {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  });
  const [selectedDate, setSelectedDate] = useState(() => toIsoDateUtc(new Date()));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const jobsByDate = useMemo(() => {
    const map = new Map<string, typeof jobs>();
    jobs.forEach((job) => {
      const list = map.get(job.date) ?? [];
      list.push(job);
      map.set(job.date, list);
    });
    return map;
  }, [jobs]);

  const selectedJobs = jobsByDate.get(selectedDate) ?? [];
  const monthCells = useMemo(() => getMonthGrid(monthDate), [monthDate]);

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full rounded-2xl" />
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
        <p className="font-display text-lg font-medium">No applications yet.</p>
        <p className="mt-1 text-sm text-muted-foreground">Add your first application to populate the calendar.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
        <button
          onClick={() =>
            setMonthDate(
              (prev) => new Date(Date.UTC(prev.getUTCFullYear(), prev.getUTCMonth() - 1, 1)),
            )
          }
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <h2 className="font-display text-lg font-semibold">
          {monthDate.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}
        </h2>
        <button
          onClick={() =>
            setMonthDate(
              (prev) => new Date(Date.UTC(prev.getUTCFullYear(), prev.getUTCMonth() + 1, 1)),
            )
          }
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {monthCells.map((cell) => {
          const dayJobs = jobsByDate.get(cell.iso) ?? [];
          const selected = selectedDate === cell.iso;

          return (
            <button
              key={cell.iso}
              onClick={() => setSelectedDate(cell.iso)}
              className={`min-h-24 rounded-xl border p-2 text-left transition-all ${
                selected
                  ? "border-primary/40 bg-primary/10"
                  : "border-border bg-card hover:border-primary/30 hover:bg-muted/40"
              } ${cell.inMonth ? "" : "opacity-50"}`}
            >
              <p className="text-xs font-semibold">{cell.day}</p>
              <div className="mt-1 space-y-1">
                {dayJobs.slice(0, 2).map((job) => (
                  <p key={job.id} className="truncate rounded-md bg-muted/60 px-1.5 py-0.5 text-[11px] text-foreground/90">
                    {job.company}
                  </p>
                ))}
                {dayJobs.length > 2 && (
                  <p className="text-[11px] text-muted-foreground">+{dayJobs.length - 2} more</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold">
            {new Date(`${selectedDate}T00:00:00Z`).toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            })}
          </h3>
          <span className="text-xs font-medium text-muted-foreground">
            {selectedJobs.length} job{selectedJobs.length === 1 ? "" : "s"}
          </span>
        </div>

        {selectedJobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card/60 p-6 text-center">
            <p className="text-sm font-medium">No applications for this day.</p>
            <p className="mt-1 text-xs text-muted-foreground">Select another date to see matching jobs.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {selectedJobs.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="block rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary/30 hover:bg-muted/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{job.company}</p>
                    <p className="truncate text-xs text-muted-foreground">{job.role}</p>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <ReminderBadge followUpDate={job.followUpDate} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
