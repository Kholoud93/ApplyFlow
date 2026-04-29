import type { JobStatus } from "@/data/jobs-store";
import { cn } from "@/lib/utils";

const styles: Record<JobStatus, string> = {
  Applied: "bg-info/10 text-info border-info/20",
  Interview: "bg-warning/15 text-warning-foreground border-warning/30 dark:text-warning",
  Accepted: "bg-success/10 text-success border-success/20",
  Rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

export function StatusBadge({ status, className }: { status: JobStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[status],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
