import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useJobs } from "@/data/jobs-store";
import { PageShell } from "@/components/applyflow/page-shell";
import { StatsCards } from "@/components/applyflow/stats-cards";
import { Filters, type SortDir, type StatusFilter } from "@/components/applyflow/filters";
import { JobTable } from "@/components/applyflow/job-table";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Dashboard — ApplyFlow" },
      { name: "description", content: "Track every job application, interview, and offer in one focused dashboard." },
    ],
  }),
});

function Index() {
  const jobs = useJobs();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("All");
  const [sort, setSort] = useState<SortDir>("newest");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = jobs.filter((j) => {
      const matchesQ = !q || j.company.toLowerCase().includes(q) || j.role.toLowerCase().includes(q);
      const matchesS = status === "All" || j.status === status;
      return matchesQ && matchesS;
    });
    list = [...list].sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sort === "newest" ? db - da : da - db;
    });
    return list;
  }, [jobs, search, status, sort]);

  return (
    <PageShell>
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
          Your job hunt, organized.
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
          Track applications, interviews, and outcomes — all in one calm, focused workspace.
        </p>
      </motion.section>

      <section className="mb-8">
        <StatsCards jobs={jobs} />
      </section>

      <section className="space-y-4">
        <Filters
          search={search} onSearch={setSearch}
          status={status} onStatus={setStatus}
          sort={sort} onSort={setSort}
        />
        <JobTable jobs={filtered} />
      </section>
    </PageShell>
  );
}
