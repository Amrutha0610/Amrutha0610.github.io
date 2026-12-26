import type { Stage } from "../content/projects";

/** An architecture diagram: stages from top to bottom, with branches to the right. */
export function Pipeline({ stages, label }: { stages: Stage[]; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-5">
      {stages.map((stage, i) => (
        <li key={stage.title} className="grid grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] gap-x-5">
          <div className={`relative rounded-lg bg-raised px-4 py-2.5 ${i < stages.length - 1 ? "link-down" : ""} ${stage.side ? "" : "col-span-full sm:col-span-1"}`}>
            <span className="block text-base leading-snug font-semibold">{stage.title}</span>
            <span className="block text-sm leading-snug text-soft">{stage.detail}</span>
          </div>
          {stage.side && (
            <div className="link-side relative flex flex-col justify-center rounded-lg px-3 py-2 ring-1 ring-accent/60 ring-inset">
              <span className="block text-sm leading-snug font-semibold text-accent">{stage.side.title}</span>
              <span className="block text-sm leading-snug text-soft">{stage.side.detail}</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
