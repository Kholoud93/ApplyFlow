import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, XCircle } from "lucide-react";
import type { Job } from "@/data/jobs-store";

export function StatsCards({ jobs }: { jobs: Job[] }) {
  const total = jobs.length;
  const interviews = jobs.filter((j) => j.status === "Interview").length;
  const accepted = jobs.filter((j) => j.status === "Accepted").length;
  const rejected = jobs.filter((j) => j.status === "Rejected").length;

  const items = [
    { label: "Total Applications", value: total, icon: Briefcase, tint: "text-foreground", bg: "bg-secondary" },
    { label: "Interviews", value: interviews, icon: Calendar, tint: "text-warning-foreground dark:text-warning", bg: "bg-warning/15" },
    { label: "Accepted", value: accepted, icon: CheckCircle2, tint: "text-success", bg: "bg-success/10" },
    { label: "Rejected", value: rejected, icon: XCircle, tint: "text-destructive", bg: "bg-destructive/10" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map((it, i) => (
        <motion.div
          key={it.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" }}
          className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-[var(--shadow-elegant)]"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {it.label}
              </p>
              <p className="mt-2 font-display text-3xl font-semibold tabular-nums sm:text-4xl">
                {it.value}
              </p>
            </div>
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${it.bg} ${it.tint}`}>
              <it.icon className="h-5 w-5" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
