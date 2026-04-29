"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Job } from "@/data/jobs-store";
import { ReminderBadge } from "@/components/ReminderBadge";
import { StatusBadge } from "./status-badge";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function JobTable({ jobs }: { jobs: Job[] }) {
  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
        <p className="font-display text-lg font-medium">No applications match your filters.</p>
        <p className="mt-1 text-sm text-muted-foreground">Try clearing search or status filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      {/* Desktop table */}
      <div className="hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role</th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {jobs.map((job, i) => (
                <motion.tr
                  key={job.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: Math.min(i * 0.02, 0.2), duration: 0.25 }}
                  className="group border-b border-border last:border-0 transition-colors hover:bg-muted/40"
                >
                  <td className="px-5 py-4">
                    <Link href={`/jobs/${job.id}`} className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-accent/40 font-display text-sm font-semibold text-primary">
                        {job.company.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-foreground group-hover:text-primary">{job.company}</span>
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-sm text-foreground/80">{job.role}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <StatusBadge status={job.status} />
                      <ReminderBadge followUpDate={job.followUpDate} />
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm tabular-nums text-muted-foreground">{formatDate(job.date)}</td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/jobs/${job.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary"
                    >
                      View <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="divide-y divide-border md:hidden">
        <AnimatePresence initial={false}>
          {jobs.map((job, i) => (
            <motion.div
              key={job.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.2), duration: 0.25 }}
            >
              <Link
                href={`/jobs/${job.id}`}
                className="flex items-start gap-3 p-4 transition-colors hover:bg-muted/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-accent/40 font-display text-base font-semibold text-primary">
                  {job.company.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium truncate">{job.company}</p>
                    <StatusBadge status={job.status} />
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground truncate">{job.role}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <p className="text-xs tabular-nums text-muted-foreground">{formatDate(job.date)}</p>
                    <ReminderBadge followUpDate={job.followUpDate} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
