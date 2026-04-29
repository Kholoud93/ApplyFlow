import { useState } from "react";
import type { Job, JobStatus } from "@/data/jobs-store";

const STATUSES: JobStatus[] = ["Applied", "Interview", "Accepted", "Rejected"];

type Props = {
  initial?: Partial<Job>;
  submitLabel?: string;
  onSubmit: (data: Omit<Job, "id">) => void;
  onCancel?: () => void;
};

export function JobForm({ initial, submitLabel = "Add application", onSubmit, onCancel }: Props) {
  const today = new Date().toISOString().slice(0, 10);
  const [company, setCompany] = useState(initial?.company ?? "");
  const [role, setRole] = useState(initial?.role ?? "");
  const [status, setStatus] = useState<JobStatus>((initial?.status as JobStatus) ?? "Applied");
  const [date, setDate] = useState(initial?.date ?? today);
  const [followUpDate, setFollowUpDate] = useState(initial?.followUpDate ?? "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [link, setLink] = useState(initial?.link ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!company.trim()) errs.company = "Required";
    if (!role.trim()) errs.role = "Required";
    if (!date) errs.date = "Required";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    onSubmit({
      company: company.trim(),
      role: role.trim(),
      status,
      date,
      followUpDate: followUpDate || undefined,
      location: location.trim() || undefined,
      link: link.trim() || undefined,
      notes: notes.trim() || undefined,
    });
  }

  const inputCls = "h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20";
  const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Company *</label>
          <input className={inputCls} value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Acme Inc." />
          {errors.company && <p className="mt-1 text-xs text-destructive">{errors.company}</p>}
        </div>
        <div>
          <label className={labelCls}>Role *</label>
          <input className={inputCls} value={role} onChange={(e) => setRole(e.target.value)} placeholder="Senior Engineer" />
          {errors.role && <p className="mt-1 text-xs text-destructive">{errors.role}</p>}
        </div>
        <div>
          <label className={labelCls}>Status *</label>
          <select className={inputCls} value={status} onChange={(e) => setStatus(e.target.value as JobStatus)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Date applied *</label>
          <input type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
          {errors.date && <p className="mt-1 text-xs text-destructive">{errors.date}</p>}
        </div>
        <div>
          <label className={labelCls}>Follow-up date</label>
          <input type="date" className={inputCls} value={followUpDate} onChange={(e) => setFollowUpDate(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Location</label>
          <input className={inputCls} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Remote" />
        </div>
        <div>
          <label className={labelCls}>Job link</label>
          <input className={inputCls} value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…" />
        </div>
      </div>

      <div>
        <label className={labelCls}>Notes</label>
        <textarea
          className="min-h-[100px] w-full rounded-xl border border-border bg-card p-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Recruiter contact, interview prep, salary expectations…"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="inline-flex h-11 items-center rounded-xl border border-border bg-card px-5 text-sm font-medium hover:border-primary/50">
            Cancel
          </button>
        )}
        <button type="submit" className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 hover:shadow-[var(--shadow-glow)]">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
