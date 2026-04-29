"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ReminderBadge } from "@/components/ReminderBadge";
import { StatusBadge } from "@/components/applyflow/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { type Job, type JobStatus, updateJob, useJobs } from "@/data/jobs-store";

const STATUSES: JobStatus[] = ["Applied", "Interview", "Accepted", "Rejected"];

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function KanbanBoard() {
  const jobs = useJobs();
  const [hydrated, setHydrated] = useState(false);
  const [draggedJobId, setDraggedJobId] = useState<string | null>(null);
  const [hoveredColumn, setHoveredColumn] = useState<JobStatus | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const groups = useMemo(() => {
    return STATUSES.reduce(
      (acc, status) => {
        acc[status] = jobs.filter((job) => job.status === status);
        return acc;
      },
      {} as Record<JobStatus, Job[]>,
    );
  }, [jobs]);

  function handleDrop(nextStatus: JobStatus) {
    if (!draggedJobId) return;
    const dragged = jobs.find((job) => job.id === draggedJobId);
    if (dragged && dragged.status !== nextStatus) {
      updateJob(dragged.id, { status: nextStatus });
    }
    setDraggedJobId(null);
    setHoveredColumn(null);
  }

  if (!hydrated) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-4">
            <Skeleton className="mb-4 h-6 w-24" />
            <div className="space-y-3">
              <Skeleton className="h-20 w-full rounded-xl" />
              <Skeleton className="h-20 w-full rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
        <p className="font-display text-lg font-medium">No applications yet.</p>
        <p className="mt-1 text-sm text-muted-foreground">Create a new application to start building your board.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {STATUSES.map((status) => {
        const columnJobs = groups[status];
        const isHovered = hoveredColumn === status;

        return (
          <section
            key={status}
            onDragOver={(e) => {
              e.preventDefault();
              setHoveredColumn(status);
            }}
            onDrop={(e) => {
              e.preventDefault();
              handleDrop(status);
            }}
            onDragLeave={() => setHoveredColumn((current) => (current === status ? null : current))}
            className={`rounded-2xl border bg-card p-4 transition-colors ${
              isHovered ? "border-primary/40" : "border-border"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <StatusBadge status={status} />
              <span className="text-xs font-medium text-muted-foreground">
                {columnJobs.length} item{columnJobs.length === 1 ? "" : "s"}
              </span>
            </div>

            <div className="space-y-3">
              {columnJobs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border bg-card/60 p-5 text-center text-xs text-muted-foreground">
                  Drop a card here
                </div>
              ) : (
                columnJobs.map((job) => (
                  <article
                    key={job.id}
                    draggable
                    onDragStart={() => setDraggedJobId(job.id)}
                    onDragEnd={() => {
                      setDraggedJobId(null);
                      setHoveredColumn(null);
                    }}
                    className="rounded-xl border border-border bg-card p-3 transition-all hover:border-primary/30 hover:shadow-[var(--shadow-elegant)]"
                  >
                    <Link href={`/jobs/${job.id}`} className="block">
                      <p className="truncate text-sm font-semibold text-foreground">{job.company}</p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">{job.role}</p>
                      <p className="mt-2 text-[11px] font-medium text-muted-foreground">Applied: {formatDate(job.date)}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <ReminderBadge followUpDate={job.followUpDate} />
                      </div>
                    </Link>
                  </article>
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
