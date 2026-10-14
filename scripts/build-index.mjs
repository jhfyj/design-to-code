#!/usr/bin/env node
// Scans every entry in the library, reads its frontmatter, and writes:
//   catalog.json  — the machine index agents read first
//   README.md     — the catalog tables between the CATALOG markers
// No dependencies. Run from anywhere: `node scripts/build-index.mjs`

import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, relative, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SECTIONS = ["skills", "brands", "fonts", "libraries", "resources", "snippets"];
const TYPE_OF = { skills: "skill", brands: "brand", fonts: "font", libraries: "library", resources: "resource", snippets: "snippet" };
// Which file in a folder is the entry. A folder with none of these is just a grouping folder.
const ENTRY_FILES = ["SKILL.md", "README.md"];

// Minimal YAML frontmatter parser: `key: value`, `key: [a, b]`, and one level of nested maps.
function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const out = {};
  let parent = null;
  for (const raw of m[1].split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    const indented = /^\s+/.test(raw);
    const kv = raw.trim().match(/^([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rawVal] = kv;
    const val = parseValue(rawVal);
    if (indented && parent) out[parent][key] = val;
    else if (rawVal === "") { out[key] = {}; parent = key; }
    else { out[key] = val; parent = null; }
  }
  return out;
}

function parseValue(v) {
  v = v.trim();
  if (v.startsWith("[") && v.endsWith("]"))
    return v.slice(1, -1).split(",").map((s) => unquote(s.trim())).filter(Boolean);
  return unquote(v);
}
const unquote = (s) => {
  if (/^".*"$/.test(s)) try { return JSON.parse(s); } catch {}
  return s.replace(/^["'](.*)["']$/, "$1");
};

function walk(dir, section, entries) {
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith(".") || name.startsWith("_")) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      const entryFile = ENTRY_FILES.map((f) => join(full, f)).find(existsSync);
      if (entryFile) addEntry(entryFile, full, section, entries);
      else walk(full, section, entries);
    } else if (name.endsWith(".md") && !ENTRY_FILES.includes(name)) {
      addEntry(full, full, section, entries);
    }
  }
}

function addEntry(file, path, section, entries) {
  const fm = parseFrontmatter(readFileSync(file, "utf8"));
  if (!fm) return console.warn(`skipped (no frontmatter): ${relative(ROOT, file)}`);
  const meta = { ...(fm.metadata || {}), ...fm }; // skills keep extras under `metadata:`
  const rel = (p) => relative(ROOT, p).replaceAll("\\", "/");
  // Category defaults to the subfolder under the section, e.g. libraries/animation/gsap.md → animation
  const parts = rel(path).split("/");
  entries.push({
    name: meta.name || basename(path, ".md"),
    type: TYPE_OF[section],
    category: meta.category || (parts.length > 2 ? parts[1] : "general"),
    tags: meta.tags || [],
    description: meta.description || "",
    path: rel(path),
    entry: rel(file),
    ...(meta.source && { source: meta.source }),
    ...(meta.license && { license: meta.license }),
    ...(meta.status && { status: meta.status }),
  });
}

const entries = [];
for (const s of SECTIONS) if (existsSync(join(ROOT, s))) walk(join(ROOT, s), s, entries);

writeFileSync(
  join(ROOT, "catalog.json"),
  JSON.stringify({ generated: "run `node scripts/build-index.mjs` to refresh", count: entries.length, entries }, null, 2) + "\n"
);

// README tables
const esc = (s) => String(s).replaceAll("|", "\\|").replace(/\s+/g, " ");
const short = (s) => (s.length > 140 ? s.slice(0, 137).trimEnd() + "…" : s);
let md = "";
for (const s of SECTIONS) {
  const list = entries.filter((e) => e.type === TYPE_OF[s]);
  md += `\n### ${s[0].toUpperCase() + s.slice(1)} (${list.length})\n\n`;
  if (!list.length) { md += `_Nothing yet — see [_templates](_templates/)._\n`; continue; }
  md += "| Name | Category | What it's for | Tags |\n|---|---|---|---|\n";
  for (const e of list)
    md += `| [${esc(e.name)}](${e.path}) | ${esc(e.category)} | ${esc(short(e.description))} | ${e.tags.map((t) => "`" + t + "`").join(" ")} |\n`;
}

const readmePath = join(ROOT, "README.md");
const readme = readFileSync(readmePath, "utf8");
const next = readme.replace(
  /(<!-- CATALOG:START[^>]*-->)[\s\S]*?(<!-- CATALOG:END -->)/,
  `$1\n${md}\n$2`
);
writeFileSync(readmePath, next);
console.log(`Indexed ${entries.length} entries → catalog.json + README.md`);
