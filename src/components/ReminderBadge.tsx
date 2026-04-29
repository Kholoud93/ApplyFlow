import { BellRing } from "lucide-react";
import { cn } from "@/lib/utils";

function parseIsoDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, (month ?? 1) - 1, day ?? 1);
}

export function getReminderMeta(followUpDate?: string) {
  if (!followUpDate) return null;

  const today = new Date();
  const nowUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const targetUtc = parseIsoDate(followUpDate);
  const diffDays = Math.round((targetUtc - nowUtc) / 86_400_000);

  if (diffDays < 0) return { label: "Overdue", tone: "overdue" as const, diffDays };
  if (diffDays === 0) return { label: "Due today", tone: "urgent" as const, diffDays };
  if (diffDays <= 3) return { label: `In ${diffDays} day${diffDays === 1 ? "" : "s"}`, tone: "upcoming" as const, diffDays };
  return { label: "Scheduled", tone: "normal" as const, diffDays };
}

export function ReminderBadge({ followUpDate, className }: { followUpDate?: string; className?: string }) {
  const meta = getReminderMeta(followUpDate);
  if (!meta) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        meta.tone === "overdue" && "border-destructive/30 bg-destructive/10 text-destructive",
        meta.tone === "urgent" && "border-warning/40 bg-warning/15 text-warning-foreground dark:text-warning",
        meta.tone === "upcoming" && "border-primary/25 bg-primary/10 text-primary",
        meta.tone === "normal" && "border-border bg-card text-muted-foreground",
        className,
      )}
      title={followUpDate ? `Follow-up: ${followUpDate}` : undefined}
    >
      <BellRing className="h-3 w-3" />
      {meta.label}
    </span>
  );
}
