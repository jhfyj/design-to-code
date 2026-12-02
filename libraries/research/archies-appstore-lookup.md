---
name: archies-appstore-lookup
description: "10K / App Store Indexor: a self-hosted Next.js app that lets you search US App Store top charts in plain English, by feature or by look (e.g. 'habit tracker with streaks', 'yellow bird icon'), and returns matching apps with a match percentage. It uses text and icon embeddings plus one LLM scoring pass. Use for market and competitor research before designing an app, or to find apps with a certain icon or visual style."
tags: [market-research, app-store, ios, embeddings, competitor-research, nextjs]
source: https://github.com/soloiaros/archies-appstore-lookup
license: MIT
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# archies-appstore-lookup (10K / App Store Indexor)

**Demo:** https://10k.aauburn.com/
**Stack:** Next.js (TypeScript), local SQLite catalog, BGE text embeddings, SigLIP2 icon embeddings, Tesseract (reads text on icons), and the Jev model via OpenRouter for scoring.

## When I reach for it

- Before starting a new app: "what already exists that does X?", with ratings and estimated US daily spend.
- Icon and visual research: search by color or look ("green owl icon") to see how a category styles itself.
- Comparing apps on momentum (needs at least two days of rating snapshots).

## Setup

```bash
npm install
cp .env.example .env.local      # add OPENROUTER_API_KEY (optional), ITUNES_COUNTRY=us
npm run scrape:seed             # charts + iTunes Lookup → data/catalog.sqlite
npm run embed:pass              # text/icon embeddings, colors, icon OCR
npm run poll:momentum           # daily ratings + revenue estimates
npm run atlas && npm run dev    # http://localhost:3000
```

Needs Node 20.9+ and disk space for the catalog and models (the first run downloads BGE, SigLIP and Tesseract).

## Notes / gotchas

- Every field is labeled `verified`, `estimated` or `unavailable`, so it won't invent download counts.
- Without an OpenRouter key you can still browse and look up facts, but discovery results come back unscored.
- It uses only public chart and Lookup APIs, never App Store HTML scraping. The repo ships a daily GitHub workflow for keeping the catalog fresh.
- Interaction design is borrowed from [aayans-yc-indexor](https://github.com/Aayan-DEV/aayans-yc-indexor), which is worth a look too.
