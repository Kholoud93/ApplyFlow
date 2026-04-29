import type { Metadata } from "next";
import { KanbanBoard } from "@/components/KanbanBoard";
import { PageShell } from "@/components/applyflow/page-shell";

export const metadata: Metadata = {
  title: "Board — ApplyFlow",
  description: "Track applications by status in a simple kanban board.",
};

export default function BoardPage() {
  return (
    <PageShell>
      <section className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Board</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Status board</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Organize every application by stage and drag cards across columns as your process moves forward.
        </p>
      </section>
      <KanbanBoard />
    </PageShell>
  );
}
