import { ArrowRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import { categories, projects, type Category, type Project } from "../content/projects";
import { GitHubIcon, ButtonLink, Section, TechList } from "./ui";

export function Projects() {
  const [filter, setFilter] = useState<Category | null>(null);
  const used = categories.filter((c) => projects.some((p) => p.categories.includes(c)));
  const shown = projects.filter((p) => !filter || p.categories.includes(filter));

  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Each project takes deliberately messy data through a full pipeline, then checks the result against a separate calculation. All of them run on one computer from the instructions in the repository."
    >
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {[null, ...used].map((c) => (
          <button
            key={c ?? "all"}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`min-h-11 rounded-lg px-4 text-[15px] font-semibold transition-colors ${filter === c ? "bg-teal text-deep" : "bg-panel text-soft hover:bg-raised hover:text-ink"}`}
          >
            {c ?? "All projects"}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6" aria-live="polite">
        {shown.map((p) => <Card key={p.id} project={p} />)}
      </div>
    </Section>
  );
}

function Card({ project: p }: { project: Project }) {
  return (
    <article className="swap grid overflow-hidden rounded-2xl bg-panel lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-9">
        <h3 className="text-[26px] font-bold">{p.name}</h3>
        <p className="mt-3">{p.summary}</p>
        <p className="mt-3 text-soft"><strong className="font-semibold text-ink">The problem: </strong>{p.problem}</p>
        <ul className="mt-5 grid gap-2 text-soft">
          {p.highlights.map((h) => (
            <li key={h} className="relative pl-5 before:absolute before:top-[0.72em] before:left-0 before:h-0.5 before:w-2.5 before:bg-accent">{h}</li>
          ))}
        </ul>
        <div className="mt-6"><TechList items={p.tech} /></div>
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <ButtonLink href={`#${p.id}`} look="solid" small>Explore project<ArrowRight size={17} aria-hidden="true" /></ButtonLink>
          <ButtonLink href={p.repo} small><GitHubIcon size={18} /> Code on GitHub</ButtonLink>
          {p.demo && <ButtonLink href={p.demo} small><ExternalLink size={17} aria-hidden="true" /> Live demo</ButtonLink>}
        </div>
      </div>
      <div className="flex flex-col justify-center gap-8 bg-deep p-6 sm:p-9">
        <p>
          <span className="block text-[32px] leading-tight font-bold text-accent sm:text-[40px]">{p.result.value}</span>
          <span className="mt-1 block text-soft">{p.result.label}</span>
        </p>
        <Evidence project={p} />
      </div>
    </article>
  );
}

function Evidence({ project: { evidence: e } }: { project: Project }) {
  return (
    <figure>
      {e.kind === "image" ? (
        <img src={e.src} width={e.width} height={e.height} alt={e.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-lg" />
      ) : (
        <div className="rounded-lg bg-panel">
          <p className="border-b border-line px-4 py-2 font-mono text-sm break-words text-soft">{e.title}</p>
          <pre tabIndex={0} aria-label="Command output" className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">{e.text}</pre>
        </div>
      )}
      <figcaption className="mt-3 text-sm text-soft">{e.caption}</figcaption>
    </figure>
  );
}
