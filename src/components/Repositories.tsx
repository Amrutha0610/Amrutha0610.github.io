import { ArrowUpRight } from "lucide-react";
import { profile } from "../content/profile";
import { useRepos } from "../lib/github";

const date = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function Repositories() {
  const repos = useRepos();
  return (
    <section aria-labelledby="repos-title" className="pb-16 sm:pb-24">
      <div className="wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 id="repos-title" className="text-2xl font-bold">All public repositories</h2>
          <a href={profile.github} className="flex min-h-11 items-center gap-1 text-accent hover:underline">
            See my GitHub profile <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <ul className="mt-3">
          {repos.map((r) => (
            <li key={r.name} className="border-t border-line">
              <a href={r.html_url} className="group grid gap-x-8 gap-y-1 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_auto]">
                <span className="font-semibold break-words group-hover:text-accent">{r.name}</span>
                <span className="text-base text-soft">{r.description}</span>
                <span className="text-[15px] text-soft md:text-right">
                  {[r.language, `updated ${date.format(new Date(r.pushed_at))}`].filter(Boolean).join(", ")}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
