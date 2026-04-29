import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ExternalLink, MapPin, Pencil, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { deleteJob, updateJob, useJobs } from "@/data/jobs-store";
import { PageShell } from "@/components/applyflow/page-shell";
import { StatusBadge } from "@/components/applyflow/status-badge";
import { JobForm } from "@/components/applyflow/job-form";

export const Route = createFileRoute("/jobs/$id")({
  component: JobDetailPage,
  head: () => ({
    meta: [
      { title: "Application — ApplyFlow" },
      { name: "description", content: "Application details." },
    ],
  }),
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <PageShell>
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <h2 className="font-display text-xl font-semibold">Something went wrong</h2>
          <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="mt-4 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground"
          >Try again</button>
        </div>
      </PageShell>
    );
  },
  notFoundComponent: () => (
    <PageShell>
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <h2 className="font-display text-xl font-semibold">Application not found</h2>
        <Link to="/" className="mt-4 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground">Back to dashboard</Link>
      </div>
    </PageShell>
  ),
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

function JobDetailPage() {
  const { id } = Route.useParams();
  const jobs = useJobs();
  const job = jobs.find((j) => j.id === id);
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!job) {
    return (
      <PageShell>
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <h2 className="font-display text-xl font-semibold">Application not found</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">It may have been deleted.</p>
          <Link to="/" className="mt-4 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground">Back to dashboard</Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/50 font-display text-2xl font-semibold text-primary">
              {job.company.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{job.company}</h1>
              <p className="mt-1 text-base text-muted-foreground">{job.role}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={job.status} />
                {job.location && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {job.location}
                  </span>
                )}
              </div>
            </div>
          </div>

          {!editing && (
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:border-primary/50"
              >
                <Pencil className="h-4 w-4" /> Edit
              </button>
              <button
                onClick={() => setConfirmDelete(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 text-sm font-medium text-destructive hover:bg-destructive/15"
              >
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Detail label="Date applied" value={formatDate(job.date)} />
          <Detail label="Status" value={job.status} />
          {job.link && (
            <a href={job.link} target="_blank" rel="noreferrer" className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30 sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Job link</p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                {job.link} <ExternalLink className="h-3.5 w-3.5" />
              </p>
            </a>
          )}
          {job.notes && (
            <div className="rounded-2xl border border-border bg-card p-5 sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-foreground/90">{job.notes}</p>
            </div>
          )}
        </div>

        <AnimatePresence>
          {editing && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="mb-5 font-display text-xl font-semibold">Edit application</h2>
              <JobForm
                initial={job}
                submitLabel="Save changes"
                onSubmit={(data) => {
                  updateJob(job.id, data);
                  setEditing(false);
                }}
                onCancel={() => setEditing(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {confirmDelete && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm"
              onClick={() => setConfirmDelete(false)}
            >
              <motion.div
                initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl"
              >
                <h3 className="font-display text-lg font-semibold">Delete this application?</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">This action cannot be undone.</p>
                <div className="mt-5 flex justify-end gap-2">
                  <button onClick={() => setConfirmDelete(false)} className="h-10 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:border-primary/50">Cancel</button>
                  <button
                    onClick={() => { deleteJob(job.id); navigate({ to: "/" }); }}
                    className="h-10 rounded-xl bg-destructive px-4 text-sm font-semibold text-destructive-foreground hover:opacity-90"
                  >Delete</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </PageShell>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1.5 text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
