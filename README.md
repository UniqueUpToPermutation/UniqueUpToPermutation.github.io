# My Website

This site is made with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/). It contains my homepage/résumé, my blog, and my math tutorials.

## Getting started

Install [Node.js](https://nodejs.org/en) (which includes npm), then install the project's dependencies:

```
npm install
```

Start a local development server with live reload at http://localhost:3000:

```
npm run dev
```

## Building and deploying

When you push to `main`, GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)) builds the site into plain static HTML and publishes it to GitHub Pages. To reproduce that build locally:

```
npm run build
```

This writes the site to the `out` folder. Preview it at http://localhost:8000 with:

```
node scripts/serve.mjs
```

In VS Code, the **Static site: build and preview** launch configuration (Run and Debug, or F5) does both steps and opens the site in VS Code's built-in browser.

## Project layout

| Path | What's there |
| --- | --- |
| `_posts/` | Blog posts, one Markdown file each. |
| `_tutorials/` | Tutorials, as `<section>/<page>.md`, plus `_meta.json` (the table of contents). |
| `lib/resume.ts` | Résumé content (education, jobs, publications) shown on the home page. |
| `lib/constants.ts` | Site-wide names and URLs. |
| `lib/` | Code that loads posts and tutorials and renders Markdown to HTML. |
| `app/` | Pages (Next.js App Router) and their React components (`app/_components/`). |
| `public/` | Images and other files served as-is, e.g. `public/assets/blog/...` is served at `/assets/blog/...`. |

## Writing content

Posts and tutorials are Markdown with LaTeX math: use `$...$` (or `$$...$$`) inline, and put `$$` on their own lines for display math. Math is rendered with MathJax at build time.

### Adding a blog post

Create `_posts/<slug>.md`. It will appear at `/posts/<slug>`. Start the file with front matter like:

```yaml
---
title: "Paper: My New Paper"
excerpt: "A one-paragraph summary shown on the blog index."
coverImage: "/assets/blog/<slug>/cover.png"
date: "2025-01-31"
author:
  name: Philip A. Etter
  picture: "/assets/blog/authors/me_hires.jpg"
ogImage:
  url: "/assets/blog/<slug>/cover.png"
---
```

Put the post's images in `public/assets/blog/<slug>/`.

### Adding a tutorial

1. Create `_tutorials/<section>/<page>.md` and start it with a `# Title` heading.
2. Add it to `_tutorials/_meta.json` under its section (or add a new section). Order in that file is the order in the sidebar. A tutorial that isn't listed there isn't published.
3. Put its images in `public/assets/tutorials/<section>/`.

It will appear at `/tutorials/<section>/<page>`. In tutorials, `\begin{equation}` and `\begin{align}` environments are numbered automatically, so you can refer to "eq. (3)" in the text.
