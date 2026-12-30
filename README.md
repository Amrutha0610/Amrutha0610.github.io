# Portfolio website

The portfolio of Amrutha Damera, Data Engineer and Data Analyst. Built with React, TypeScript, Tailwind CSS and Vite.
The page is rendered to HTML at build time, so it loads fast and search engines can read it.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:5173, updates while you edit
npm run build      # type check, build and prerender into dist/
npm run preview    # serves dist/ the way visitors will see it
```

## Change the content

| To change | Edit |
|---|---|
| Introduction, strengths, About, education, certifications, links | `src/content/profile.ts` |
| Jobs | `src/content/experience.ts` |
| Skills | `src/content/skills.ts` |
| Featured projects | `src/content/projects.ts` |
| SQL analyses and machine learning coursework | `src/content/analyses.ts` |
| Resume | Replace `public/Amrutha_Damera_Resume.pdf`, keeping the name |
| Page title and search description | `index.html` |

**New repositories** appear under "All public repositories" by themselves. The browser asks GitHub's
public API for the list. If that fails, visitors see the list saved at the last build. No token is
ever sent to the browser. To feature a repository, copy an entry in `src/content/projects.ts` and
choose its category, which decides its group and filter.


## Deploy to GitHub Pages

1. On GitHub, create an empty public repository named `Amrutha0610.github.io`.
2. In its **Settings > Pages**, set **Source** to **GitHub Actions**.
3. In this folder, run:

   ```bash
   git init -b main
   git add .
   git commit -m "Add portfolio website"
   git remote add origin https://github.com/Amrutha0610/Amrutha0610.github.io.git
   git push -u origin main
   ```

4. Follow the run in the **Actions** tab. The site is then at <https://amrutha0610.github.io>.

The repository's name decides the address. Only `Amrutha0610.github.io`, which matches the account
name, gives the short one. Any other name is added to the end of it. After renaming the repository,
run the deployment again from the **Actions** tab, so search engines and link previews get the new
address.

Every push to `main` deploys again. A weekly run refreshes the saved repository list.

## Or deploy to Vercel

1. Push this folder to any GitHub repository.
2. On <https://vercel.com/new>, sign in with GitHub, import the repository and select **Deploy**.
   `vercel.json` already holds the settings.

## Connect a custom domain

Buy the domain from any registrar first.

**GitHub Pages**

1. In **Settings > Pages > Custom domain**, enter the domain and save.
2. At the registrar, add the DNS records:
   - for `www.example.com`, a `CNAME` record pointing to `amrutha0610.github.io`;
   - for `example.com`, four `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`
     and `185.199.111.153`.
3. When GitHub offers it, turn on **Enforce HTTPS**. DNS changes can take up to a day.
4. In **Settings > Secrets and variables > Actions > Variables**, add `SITE_URL` with the full
   address, such as `https://www.example.com`, then run the deployment again. Search engines and link
   previews use it.

**Vercel:** in the project's **Settings > Domains**, add the domain and create the DNS records shown
there. Then add `SITE_URL` under **Settings > Environment Variables** and redeploy.

## Structure

```text
src/content/      all text and data
src/components/   page sections and shared parts
src/lib/          GitHub repository list
scripts/          prerendering, saved repository list
public/           resume, images, icon
```
