import type { ProjectStatus } from "@/lib/projects";

const statusLabel = {
  "app-store": "Live on the App Store",
  testflight: "Tested on TestFlight",
  prototype: "Prototype",
  completed: "Completed",
} as const satisfies Record<ProjectStatus, string>;

const showTodos = process.env.NODE_ENV !== "production";

/** Release state. An unconfirmed status shows a dev-only reminder and nothing in production. */
export const StatusBadge = ({ status }: { status: ProjectStatus | null }) => {
  if (!status) {
    return showTodos ? (
      <span className="inline-flex items-center rounded-full border border-dashed border-heat px-2.5 py-1 font-mono text-xs">
        To do · status
      </span>
    ) : null;
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-xs font-medium text-paper">
      {status === "app-store" && <span aria-hidden="true" className="size-1.5 rounded-full bg-[oklch(0.75_0.17_150)]" />}
      {statusLabel[status]}
    </span>
  );
};
