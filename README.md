# Nivan Panghal — Portfolio

An Astro site that builds to static files and deploys to GitHub Pages. Blog and project pages are generated from Markdown in `src/content/`.

## Run locally

Install Node.js 22.12.0 or later, then from the project folder run:

```sh
npm install
npm run dev
```

Open the local address printed by Astro. Run `npm run build` to create the deployable static site in `dist/`; `npm run preview` serves that build locally.

## Publish a post

Create a `.md` file in `src/content/blog/` with frontmatter like:

```md
---
title: A clear title
date: 2026-12-08
summary: One sentence that helps a reader decide to open it.
category: Engineering
tags: [systems, learning]
---

Write the post here using Markdown.
```

Add project write-ups in `src/content/projects/`. Copy the frontmatter shape from `kurso.md`; `featured: true` shows a project on the homepage. Add `liveUrl` or `githubUrl` only when those links are ready.

## GitHub Pages

Create a repository and push this project to its `main` branch. The included GitHub Actions workflow builds and deploys `dist/` on every push. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the source.

The build uses the GitHub repository name for the project-site path. A repository named `<your-username>.github.io` is served at the root of that domain; other repository names use `https://<your-username>.github.io/<repository>/`. To use a custom domain, configure it in GitHub Pages after deployment and update `site` in `astro.config.mjs` to that domain.

The workflow derives the username and repository path from GitHub automatically. The local fallback domain in `astro.config.mjs` is `nivanpanghal.github.io`; change that fallback if your GitHub username differs. For a custom domain, configure it in GitHub Pages after deployment and update `site` in `astro.config.mjs` to that domain.
