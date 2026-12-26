import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { projects, type Project } from "../content/projects";
import { Pipeline } from "./Pipeline";
import { ButtonLink, GitHubIcon } from "./ui";

/**
 * Every project has its own link, such as #aws-serverless-data-lake, which opens its details.
 * The details are always in the page, so search engines can read them.
 */
export function ProjectDialogs() {
  const dialogs = useRef(new Map<string, HTMLDialogElement>());

  useEffect(() => {
    const sync = () => {
      const id = location.hash.slice(1);
      dialogs.current.forEach((dialog, key) => {
        if (key !== id) dialog.close();
        else if (!dialog.open) {
          dialog.showModal();
          dialog.scrollTop = 0;
        }
      });
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  // Clears the link, so the same project can be opened again, without moving the page.
  const onClose = (id: string) => {
    if (location.hash === `#${id}`) history.replaceState(null, "", "#projects");
  };

  return projects.map((p) => (
    <dialog
      key={p.id}
      ref={(el) => {
        if (el) dialogs.current.set(p.id, el);
        else dialogs.current.delete(p.id);
      }}
      aria-labelledby={`${p.id}-title`}
      onClose={() => onClose(p.id)}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto max-h-[92dvh] w-[min(1040px,calc(100vw-24px))] max-w-none overflow-y-auto rounded-2xl bg-panel text-ink backdrop:bg-deep/85"
    >
      <Details project={p} />
    </dialog>
  ));
}

function Details({ project: p }: { project: Project }) {
  return (
    <div>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-panel px-5 py-3 sm:px-9">
        <h2 id={`${p.id}-title`} className="text-xl font-bold sm:text-2xl">{p.name}</h2>
        <form method="dialog">
          <button aria-label="Close project" className="grid size-11 place-items-center rounded-lg bg-raised hover:bg-line"><X size={20} /></button>
        </form>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-10 p-5 sm:p-9 md:grid-cols-2">
        <section>
          <h3 className="mb-5 text-xl font-bold">Architecture</h3>
          <Pipeline stages={p.stages} label={`Architecture of the ${p.name}`} />
        </section>
        <section>
          <h3 className="mb-5 text-xl font-bold">Decisions that matter</h3>
          <dl className="grid gap-5">
            {p.details.map((d) => (
              <div key={d.title}><dt className="font-semibold">{d.title}</dt><dd className="mt-1 text-soft">{d.text}</dd></div>
            ))}
          </dl>
        </section>
        <section className="md:col-span-2">
          <h3 className="text-xl font-bold">From the code</h3>
          <p className="mt-2 text-soft">{p.code.caption}</p>
          <div className="mt-4 rounded-lg bg-deep">
            <p className="border-b border-line px-4 py-2 font-mono text-sm break-words text-soft">{p.code.file}</p>
            <pre tabIndex={0} aria-label={`Code from ${p.code.file}`} className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">{p.code.text}</pre>
          </div>
        </section>
        <section className="md:col-span-2">
          <h3 className="text-xl font-bold">Scope</h3>
          <p className="mt-2 max-w-[70ch] text-soft">{p.scope}</p>
          <div className="mt-6"><ButtonLink href={p.repo} look="solid"><GitHubIcon size={18} /> Open the repository</ButtonLink></div>
        </section>
      </div>
    </div>
  );
}
