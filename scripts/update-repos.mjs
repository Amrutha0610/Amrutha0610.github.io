// Saves the public repository list, so the page has it even when GitHub's API is unavailable.
// A failure keeps the previous list and never stops a build.
import { writeFile } from "node:fs/promises";

const user = "Amrutha0610";
const token = process.env.GITHUB_TOKEN; // optional, build time only, never sent to the browser

try {
  const response = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const repos = (await response.json()).map((r) => ({
    name: r.name,
    description: r.description,
    language: r.language,
    html_url: r.html_url,
    pushed_at: r.pushed_at,
    fork: r.fork,
    archived: r.archived,
  }));
  await writeFile(
    new URL("../src/content/repos.json", import.meta.url),
    JSON.stringify(repos, null, 2) + "\n",
  );
  console.log(`Saved ${repos.length} repositories`);
} catch (error) {
  console.warn(`Kept the saved repository list: ${error.message}`);
}
