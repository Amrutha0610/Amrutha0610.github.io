// Puts the rendered page into index.html, so search engines and slow connections get real content.
import { readFile, rm, writeFile } from "node:fs/promises";

const page = new URL("../dist/index.html", import.meta.url);
const { render } = await import(new URL("../.ssr/entry-server.js", import.meta.url));
const html = await readFile(page, "utf8");
if (!html.includes("<!--app-->")) throw new Error("dist/index.html has no <!--app--> marker");
await writeFile(page, html.replace("<!--app-->", () => render()));
await rm(new URL("../.ssr", import.meta.url), { recursive: true });
console.log("Prerendered dist/index.html");
