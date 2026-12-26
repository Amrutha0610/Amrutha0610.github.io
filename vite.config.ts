import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/** Public address, used only for canonical and social-preview links. Set SITE_URL for a custom domain. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (
  process.env.SITE_URL || (vercel ? `https://${vercel}` : "https://amrutha0610.github.io")
).replace(/\/$/, "");

export default defineConfig({
  // Relative asset paths let the same build work at a domain root or in a sub-folder.
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    { name: "site-url", transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl) },
  ],
});
