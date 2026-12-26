import { useEffect, useState } from "react";
import { profile } from "../content/profile";
import saved from "../content/repos.json";

export interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

/** This website's own repository and the profile README are not projects. */
const hidden = (name: string) => name.toLowerCase().endsWith(".github.io") || name === profile.githubUser;
const own = (repos: Repo[]) =>
  repos
    .filter((r) => !r.fork && !r.archived && !hidden(r.name))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));

const isRepo = (r: unknown): r is Repo => {
  const repo = r as Repo;
  return (
    typeof repo?.name === "string" &&
    typeof repo.pushed_at === "string" &&
    typeof repo.html_url === "string" &&
    repo.html_url.startsWith("https://github.com/")
  );
};

/** Starts with the list saved at build time, then refreshes it from GitHub's public API. No token is used. */
export function useRepos(): Repo[] {
  const [repos, setRepos] = useState<Repo[]>(() => own(saved));
  useEffect(() => {
    const abort = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: abort.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((list: unknown) => {
        if (Array.isArray(list) && list.length && list.every(isRepo)) setRepos(own(list));
      })
      .catch(() => {}); // offline, blocked or rate limited: the saved list stays
    return () => abort.abort();
  }, []);
  return repos;
}
