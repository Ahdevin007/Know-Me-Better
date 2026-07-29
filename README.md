# Portfolio

A single-file, static portfolio site. No build step, no dependencies — just `index.html`.

## 1. Make it yours

Open `index.html` in VS Code and find the `EDIT_ME` block near the bottom (inside `<script>`). Change your name, role, links, bio, skills, projects, and timeline there — the whole page updates from that one object. You don't need to touch anything below the "machinery" comment.

Optional: drop a `resume.pdf` in the same folder (the Resume button already points to it).

To preview locally, right-click `index.html` in VS Code → **Open with Live Server** (install the "Live Server" extension), or just double-click the file to open it in a browser.

## 2. Put it online (free)

**GitHub Pages**
1. Create a new GitHub repo, e.g. `portfolio`.
2. Upload `index.html` (and `resume.pdf` if you have one).
3. Repo → **Settings → Pages** → Source: `main` branch, `/root` → Save.
4. Your site goes live at `https://<username>.github.io/portfolio/` in a minute or two.

**Netlify or Vercel** (also free): drag the folder onto their dashboard, or connect the GitHub repo. Both auto-deploy on every push and give you a custom URL.

## 3. Add it to LinkedIn

LinkedIn → your profile → **Contact info** (pencil) → **Website** → paste the URL.

## Customising the look

All colors, fonts, and spacing live in the `:root` block at the top of the `<style>` tag. Change `--cool` and `--warm` to recolor the animated flow field in the hero.
