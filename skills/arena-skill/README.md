---
name: arena-skill
description: Claude Code skill that runs up to 100 sub-agents on the same task, each with a different strategy card, and has them attack each other in a bracket until one solution survives. Use when Claude keeps giving weak answers to a hard creative or technical problem and it's worth spending tokens to get the best one (e.g. headlines, naming, tricky bugs).
category: workflow
tags: [multi-agent, subagents, tournament, prompting, external]
source: https://github.com/Jakeschincariol/arena-skill
license: MIT
categories: ["[[Skills]]"]
created: 2026-10-14
---

# arena-skill

Found via [claudeers.com/arena-skill](https://claudeers.com/arena-skill).

```bash
git clone https://github.com/Jakeschincariol/arena-skill.git
cp -r arena-skill/skills/arena ~/.claude/skills/        # gives plain /arena
```

Or as a plugin: `/plugin marketplace add Jakeschincariol/arena-skill`, then `/plugin install arena-skill@arena-skill`.

**Use:** `/arena --quick write the headline for our pricing page` (16 agents), `/arena --agents 32 …`, or plain `/arena` (100 agents, expensive). It needs Python 3.8+. It writes only inside `.arena/` and never touches your files.

**Cost warning:** the default 100-agent run uses a lot of tokens. Start with `--quick`.
