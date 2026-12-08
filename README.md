# Portfolio (React + Vite)

A modular React.js portfolio site built with Vite. All profile content lives in a single config file (`src/data/profile.js`), and design tokens live in `src/styles/index.css`.

## 1. Run locally

```bash
npm install
npm run dev
```

To create a production build in `dist/`:

```bash
npm run build
npm run preview
```

## 2. Make it yours

Open `src/data/profile.js` and update the `PROFILE` object (name, role, links, bio, skills, projects, and timeline) — the whole page updates automatically.

Optional: place a `resume.pdf` in `public/` (the Resume button points to `resume.pdf`).

## 3. Customising the look

All colors, fonts, and spacing live in the `:root` block at the top of `src/styles/index.css`. Change `--cool` and `--warm` to recolor accents.

## 4. Deploy (free)

- **Vercel / Netlify**: connect the GitHub repo — both detect Vite automatically (`npm run build`, output directory `dist`).
- **GitHub Pages**: build with `npm run build` and deploy the `dist/` folder (Vite is configured with `base: './'` so relative paths work under repo subpaths).
