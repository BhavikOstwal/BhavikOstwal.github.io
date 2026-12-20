# Bhavik Ostwal — personal knowledge archive

A minimal editorial-style personal website built with Astro, Markdown content, and GitHub Pages.

## The content model

This is one unified archive. Every item is an entry; its kind describes the format (article, video, book, paper, repository, course, podcast, note, project, or other), while tags describe subject areas. There are no separate domain collections.

## Run locally

Requires Node.js 20.3+ (Node 22 recommended).

```bash
npm install
npm run dev
```

## Add an entry

Create a Markdown file in `src/content/entries/`:

```yaml
---
title: "Understanding Linux memory"
date: 2026-12-20
kind: article
sourceType: website
url: "https://example.com/linux-memory"
author: "Author name"
tags: [linux, operating-systems, memory]
status: studied
description: "A short description shown in the archive."
importance: essential
---

## Why I saved this

Write your summary, notes, images, links, code snippets, and reflections here.
```

Supported formats include articles, videos, books, papers, repositories, courses, podcasts, notes, and projects. Add external URLs, local images, PDFs, audio/video files, and embeddable media as needed.

## Deploy

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`. The site is configured for https://BhavikOstwal.github.io. In repository Settings → Pages, choose **GitHub Actions** as the deployment source.

## Content principles

- Keep one collection; use tags to connect topics.
- Add an entry when you find something worth keeping. It does not need a full summary.
- Record the date you encountered or studied it.
- Separate your interpretation from the original source.
- Commit regularly. Git history becomes a second timeline of the archive.
