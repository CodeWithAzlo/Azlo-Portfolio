# Azlan & Team — Portfolio Website

A simple, clean and attractive portfolio website built with **React + Vite + Tailwind CSS**.
Light & dark theme, fully responsive (mobile, tablet, desktop).

**Team**
- **Muhammad Azlan Shah** — Full-Stack & AI Engineer (Team Lead)
- **Hamdan Durrani** — Backend & AI Engineer
- **Dure Sameen** — Frontend Developer
- **Soha Sibel** — Flutter Mobile Developer

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the link Vite shows (usually http://localhost:5173).

## Edit your details

Everything (names, roles, skills, projects, links) is in **one file**: `src/data.js`.
Add your email there too (`links.email`) so the contact form sends to you.
To change Azlan's photo, replace `public/azlan.png`.

## Push to GitHub

1. Create a new empty repository on GitHub (e.g. `azlan-team-portfolio`).
2. In this folder run:

```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/CodeWithAzlo/azlan-team-portfolio.git
git push -u origin main
```

(Use your own repository URL in the `git remote add` line.)

## Deploy free

**Vercel (easiest):** go to vercel.com → Add New Project → import your GitHub repo → Deploy.
Vercel auto-detects Vite. Build command `npm run build`, output folder `dist`.

**Netlify:** netlify.com → Add new site → Import from GitHub → build command `npm run build`,
publish directory `dist` → Deploy.

Every future `git push` will update the live site automatically.
