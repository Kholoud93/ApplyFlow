import { Search, ArrowUpDown } from "lucide-react";
import type { JobStatus } from "@/data/jobs-store";

export type SortDir = "newest" | "oldest";
export type StatusFilter = "All" | JobStatus;

type Props = {
  search: string;
  onSearch: (v: string) => void;
  status: StatusFilter;
  onStatus: (v: StatusFilter) => void;
  sort: SortDir;
  onSort: (v: SortDir) => void;
};

const STATUSES: StatusFilter[] = ["All", "Applied", "Interview", "Accepted", "Rejected"];

export function Filters({ search, onSearch, status, onStatus, sort, onSort }: Props) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative flex-1 lg:max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by company or role…"
          className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => onStatus(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                status === s
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          onClick={() => onSort(sort === "newest" ? "oldest" : "newest")}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
        >
          <ArrowUpDown className="h-4 w-4" />
          {sort === "newest" ? "Newest first" : "Oldest first"}
        </button>
      </div>
    </div>
  );
}
