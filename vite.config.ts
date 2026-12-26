import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/** Public address, used only for canonical and social-preview links. Set SITE_URL for a custom domain. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (
  process.env.SITE_URL || (vercel ? `https://${vercel}` : "https://amrutha0610.github.io")
).replace(/\/$/, "");

/** Changes with the resume file, so browsers never show a saved copy of an older resume. */
const resumeVersion = createHash("sha256")
  .update(readFileSync(new URL("./public/Amrutha_Damera_Resume.pdf", import.meta.url)))
  .digest("hex")
  .slice(0, 8);

export default defineConfig({
  define: { __RESUME_VERSION__: JSON.stringify(resumeVersion) },
  // Relative asset paths let the same build work at a domain root or in a sub-folder.
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    { name: "site-url", transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl) },
  ],
});
