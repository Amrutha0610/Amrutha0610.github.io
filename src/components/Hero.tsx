import { ArrowRight, FileDown, Mail } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { highlights, profile } from "../content/profile";
import { projects } from "../content/projects";
import { Pipeline } from "./Pipeline";
import { ButtonLink, GitHubIcon, LinkedInIcon } from "./ui";

export function Hero() {
  return (
    <div id="top">
      <div className="wrap grid items-center gap-x-16 gap-y-12 pt-12 pb-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-16">
        <div>
          <h1>
            <span className="block text-[44px] font-bold sm:text-[64px]">{profile.name}</span>
            <span className="mt-2 block text-[26px] font-semibold text-accent sm:text-[34px]">{profile.title}</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg text-soft">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#experience" look="solid">View experience</ButtonLink>
            <ButtonLink href={profile.resume} download><FileDown size={18} aria-hidden="true" /> Download resume</ButtonLink>
            <ButtonLink href="#contact"><Mail size={18} aria-hidden="true" /> Contact me</ButtonLink>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6">
            <a href={profile.github} className="flex min-h-11 items-center gap-2 text-soft hover:text-ink"><GitHubIcon /> GitHub</a>
            <a href={profile.linkedin} className="flex min-h-11 items-center gap-2 text-soft hover:text-ink"><LinkedInIcon /> LinkedIn</a>
            <span className="text-soft">{profile.location}</span>
          </div>
        </div>
        <PipelineTabs />
      </div>
      <div className="border-y border-line bg-deep">
        <dl className="wrap grid grid-cols-2 gap-x-8 gap-y-8 py-9 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col">
              <dt className="order-2 mt-1 leading-snug">{h.label}<span className="mt-1 block text-[15px] text-soft">{h.where}</span></dt>
              <dd className="text-[34px] leading-none font-bold tabular-nums sm:text-[40px]">{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function PipelineTabs() {
  const [chosen, setChosen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[chosen]!;

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (chosen + step + projects.length) % projects.length;
    setChosen(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="rounded-2xl bg-panel p-4 sm:p-6">
      <div role="tablist" aria-label="Pipelines I have built" onKeyDown={onKeyDown} className="flex rounded-lg bg-deep p-1">
        {projects.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === chosen}
            aria-controls="pipeline-panel"
            tabIndex={i === chosen ? 0 : -1}
            onClick={() => setChosen(i)}
            className={`min-h-11 flex-1 rounded-md px-1 text-[13px] leading-tight sm:px-2 sm:text-[15px] font-semibold transition-colors ${i === chosen ? "bg-raised text-ink" : "text-soft hover:text-ink"}`}
          >
            {p.short}
          </button>
        ))}
      </div>
      <div id="pipeline-panel" role="tabpanel" aria-labelledby={`tab-${chosen}`} key={project.id} className="swap mt-5">
        <Pipeline stages={project.stages} label={`How the ${project.name} works`} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4">
          <span className="text-sm text-soft">Personal project, {project.data ?? "synthetic data"}</span>
          <a href={`#${project.id}`} className="flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline">
            Explore this project <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
