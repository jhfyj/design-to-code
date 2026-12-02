---
name: awesome-design-md
description: "VoltAgent's collection of DESIGN.md files (about 80 brands: Linear, Stripe, Vercel, Notion, Apple, Figma, ElevenLabs…) that describe each brand's tokens and components so a coding agent can reproduce the look. Use when starting a UI that should feel like a known brand, before writing your own DESIGN.md."
tags: [design-md, brand, tokens, agents]
source: https://github.com/VoltAgent/awesome-design-md
license: MIT
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# awesome-design-md

**Use:** copy `design-md/<brand>/DESIGN.md` into the project root and tell the agent to follow it.

```bash
gh api repos/VoltAgent/awesome-design-md/contents/design-md/stripe/DESIGN.md --jq .content | base64 -d > DESIGN.md
```

**Brands available:** airbnb, airtable, apple, bmw, cal, claude, clay, clickhouse, cohere, coinbase, cursor, elevenlabs, expo, ferrari, figma, framer, hashicorp, ibm, intercom, linear.app, lovable, mastercard, mercury, mintlify, miro, mistral.ai, mongodb, notion, nvidia, ollama, posthog, raycast, replicate, resend, revolut, runwayml, sanity, sentry, shopify, slack, spacex, spotify, stripe, supabase, superhuman, tesla, uber, vercel, warp, webflow, wired, wise, x.ai, zapier, and more.

## Notes / gotchas

- These are analyses, not official specs. Check them against the live site: the Linear one lists a custom font, but the live site uses Inter Variable (see `brands/linear`).
- In this repo, `brands/` keeps my own picks, with live checks added.
