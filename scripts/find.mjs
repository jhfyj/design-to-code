#!/usr/bin/env node
// Quick lookup for agents (and me). Reads catalog.json and the use-cases notes, no crawling.
//
//   node scripts/find.mjs scroll motion          entries matching every word (name, tags, description, category)
//   node scripts/find.mjs --type skill motion    only one type: skill, brand, font, library, resource, snippet
//   node scripts/find.mjs --status favorite      only one status: favorite, trying, archived, inbox
//   node scripts/find.mjs --uc portfolio         a use case: its "Pull first" and "Also useful" entries, plus its rules
//   node scripts/find.mjs --uc                   list every use case
//   node scripts/find.mjs --json motion          machine-readable output
//
// No dependencies. Run from anywhere.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const UC_DIR = join(ROOT, "use-cases");
const args = process.argv.slice(2);

const flag = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const next = args[i + 1];
  args.splice(i, next && !next.startsWith("--") ? 2 : 1);
  return next && !next.startsWith("--") ? next : true;
};

const asJson = flag("--json") === true;
const type = flag("--type");
const status = flag("--status");
const uc = flag("--uc");
const words = args.map((w) => w.toLowerCase());

const catalog = JSON.parse(readFileSync(join(ROOT, "catalog.json"), "utf8")).entries;
const byPath = new Map(catalog.map((e) => [normalize(e.entry), e]));

const short = (s = "", n = 140) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "..." : s);
const line = (e) => `${e.name}  [${e.type}${e.status ? ", " + e.status : ""}]  ${e.entry}\n    ${short(e.description)}`;

// ---- use cases ----
if (uc !== undefined) {
  const notes = readdirSync(UC_DIR).filter((f) => f.endsWith(".md") && f !== "README.md");
  if (uc === true) {
    const list = notes.map((f) => {
      const title = (readFileSync(join(UC_DIR, f), "utf8").match(/^# (.+)$/m) || [, f])[1];
      return { id: f.replace(/\.md$/, ""), title };
    });
    if (asJson) console.log(JSON.stringify(list, null, 2));
    else list.forEach((n) => console.log(`${n.id.padEnd(24)} ${n.title}`));
    process.exit(0);
  }
  const q = String(uc).toLowerCase();
  const hit = notes.find((f) => f.replace(/\.md$/, "") === q) || notes.find((f) => f.toLowerCase().includes(q));
  if (!hit) {
    console.error(`No use case matches "${uc}". Try: node scripts/find.mjs --uc`);
    process.exit(1);
  }
  const text = readFileSync(join(UC_DIR, hit), "utf8");
  // Split the note into "## Section" blocks and resolve every relative link to its catalog entry.
  const sections = {};
  let cur = "_intro";
  for (const l of text.split(/\r?\n/)) {
    const h = l.match(/^##\s+(.+)$/);
    if (h) { cur = h[1].trim(); sections[cur] = []; continue; }
    (sections[cur] ||= []).push(l);
  }
  const linked = (lines = []) =>
    lines.flatMap((l) =>
      [...l.matchAll(/\]\(([^)]+\.md)\)/g)].map((m) => {
        const rel = normalize(join("use-cases", m[1]));
        const e = byPath.get(rel) || byPath.get(normalize(rel.replace(/\.md$/, "/README.md")));
        const why = l.split(/\):\s*/)[1] || "";
        return e ? { ...e, why } : { name: m[1], entry: rel, why, missing: true };
      })
    ).filter((e) => !e.entry.startsWith("use-cases"));
  const pick = (re) => Object.keys(sections).find((k) => re.test(k));
  const out = {
    useCase: hit.replace(/\.md$/, ""),
    title: (text.match(/^# (.+)$/m) || [, hit])[1],
    pullFirst: linked(sections[pick(/pull first/i)]),
    alsoUseful: linked(sections[pick(/also|backup|more/i)]),
    rules: (sections[pick(/rules/i)] || []).filter((l) => l.trim().startsWith("-")).map((l) => l.trim().slice(2)),
    learned: (sections[pick(/learned/i)] || []).filter((l) => l.trim().startsWith("-")).map((l) => l.trim().slice(2)),
    note: `use-cases/${hit}`,
    tasteRules: "use-cases/taste-rules.md",
  };
  if (asJson) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }
  console.log(`# ${out.title}   (${out.note})\n`);
  console.log("Pull first:");
  out.pullFirst.forEach((e) => console.log(`  ${e.name.padEnd(34)} ${e.entry}${e.why ? "\n      " + short(e.why, 110) : ""}`));
  if (out.alsoUseful.length) {
    console.log("\nAlso useful:");
    out.alsoUseful.forEach((e) => console.log(`  ${e.name.padEnd(34)} ${e.entry}`));
  }
  if (out.rules.length) { console.log("\nRules:"); out.rules.forEach((r) => console.log(`  - ${r}`)); }
  if (out.learned.length) { console.log("\nLearned:"); out.learned.forEach((r) => console.log(`  - ${r}`)); }
  console.log(`\nAlways also follow ${out.tasteRules}.`);
  process.exit(0);
}

// ---- search ----
let hits = catalog.filter((e) => {
  if (type && e.type !== type) return false;
  if (status && e.status !== status) return false;
  const hay = [e.name, e.category, e.description, ...(e.tags || [])].join(" ").toLowerCase();
  return words.every((w) => hay.includes(w));
});

// Rank: name and tag matches first, favorites before archived.
const score = (e) =>
  words.reduce((s, w) => s + (e.name.includes(w) ? 3 : 0) + ((e.tags || []).some((t) => t.includes(w)) ? 2 : 0), 0) +
  (e.status === "favorite" ? 1 : 0) - (e.status === "archived" ? 2 : 0);
hits.sort((a, b) => score(b) - score(a));

if (asJson) console.log(JSON.stringify(hits, null, 2));
else if (!hits.length) console.log("No matches. Try fewer words, or start at use-cases/README.md.");
else {
  console.log(`${hits.length} match${hits.length === 1 ? "" : "es"}\n`);
  hits.forEach((e) => console.log(line(e)));
}
