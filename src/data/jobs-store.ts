import { useSyncExternalStore } from "react";

export type JobStatus = "Applied" | "Interview" | "Accepted" | "Rejected";

export type Job = {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  date: string; // ISO yyyy-mm-dd
  notes?: string;
  followUpDate?: string; // ISO yyyy-mm-dd
  location?: string;
  link?: string;
};

const STORAGE_KEY = "applyflow.jobs.v1";

const seed: Job[] = [
  { id: "1", company: "Linear", role: "Senior Frontend Engineer", status: "Interview", date: "2026-04-22", location: "Remote", notes: "Loved the product demo. Round 2 next week.", followUpDate: "2026-04-30" },
  { id: "2", company: "Vercel", role: "Product Engineer", status: "Applied", date: "2026-04-25", location: "Remote", followUpDate: "2026-05-01" },
  { id: "3", company: "Figma", role: "Design Engineer", status: "Accepted", date: "2026-04-10", location: "San Francisco", notes: "Offer signed!" },
  { id: "4", company: "Stripe", role: "Full-Stack Engineer", status: "Rejected", date: "2026-03-30", location: "Dublin", followUpDate: "2026-04-02" },
  { id: "5", company: "Notion", role: "Software Engineer", status: "Interview", date: "2026-04-18", location: "Remote" },
  { id: "6", company: "Anthropic", role: "Frontend Engineer, Claude", status: "Applied", date: "2026-04-27", location: "San Francisco", followUpDate: "2026-04-29" },
];

let state: Job[] = [];
const listeners = new Set<() => void>();

function load(): Job[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as Job[];
  } catch {
    return seed;
  }
}

function persist() {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  listeners.forEach((l) => l());
}

function ensureLoaded() {
  if (state.length === 0 && typeof window !== "undefined") {
    state = load();
  }
}

export function subscribe(cb: () => void) {
  ensureLoaded();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function getJobs(): Job[] {
  ensureLoaded();
  return state;
}

export function getJob(id: string) {
  return getJobs().find((j) => j.id === id);
}

export function addJob(job: Omit<Job, "id">) {
  ensureLoaded();
  const newJob: Job = { ...job, id: crypto.randomUUID() };
  state = [newJob, ...state];
  persist();
  return newJob;
}

export function updateJob(id: string, patch: Partial<Omit<Job, "id">>) {
  ensureLoaded();
  state = state.map((j) => (j.id === id ? { ...j, ...patch } : j));
  persist();
}

export function deleteJob(id: string) {
  ensureLoaded();
  state = state.filter((j) => j.id !== id);
  persist();
}

export function useJobs(): Job[] {
  return useSyncExternalStore(
    subscribe,
    () => {
      ensureLoaded();
      return state;
    },
    () => seed,
  );
}
