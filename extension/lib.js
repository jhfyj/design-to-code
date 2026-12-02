// Shared helpers: settings, page scraping, entry building, GitHub writes.

export const DEFAULTS = { owner: "jhfyj", repo: "design-to-code", branch: "main", token: "" };

export async function getSettings() {
  const s = await chrome.storage.local.get(DEFAULTS);
  return { ...DEFAULTS, ...s };
}

// Where each type lives in the repo. `folder: true` → <dir>/<slug>/README.md
export const TYPES = {
  inspiration: { dir: "resources/inspiration", folder: false, label: "Inspiration" },
  resource: { dir: "resources/{category}", folder: false, label: "Resource", category: "references" },
  library: { dir: "libraries/{category}", folder: false, label: "Library", category: "ui" },
  skill: { dir: "skills", folder: true, label: "Skill (external)" },
  brand: { dir: "brands", folder: true, label: "Brand" },
  font: { dir: "fonts/{category}", folder: true, label: "Font", category: "display" },
  portfolio: { dir: "resources/portfolios", folder: false, label: "Portfolio" },
};

// Obsidian category note for each top-level folder (see Categories/).
const SECTION_NAMES = { skills: "Skills", brands: "Brands", fonts: "Fonts", libraries: "Libraries", resources: "Resources", snippets: "Snippets" };

export function guessType(url) {
  const h = new URL(url).hostname.replace(/^www\./, "");
  if (/instagram|pinterest|dribbble|behance|are\.na|cosmos\.so|savee|x\.com|twitter|tiktok|threads/.test(h)) return "inspiration";
  if (/fonts\.google|fontshare|typewolf|pangrampangram|futurefonts|klim|grillitype|dinamo/.test(h)) return "font";
  if (h === "github.com" && /skill|agent|claude|prompt/i.test(url)) return "skill";
  if (h === "github.com" || h === "npmjs.com") return "library";
  return "resource";
}

// Runs inside the page. Must be self-contained.
export function scrapePage() {
  const meta = (k) =>
    document.querySelector(`meta[property="${k}"]`)?.content ||
    document.querySelector(`meta[name="${k}"]`)?.content || "";
  const url = location.href.split("#")[0];
  let title = meta("og:title") || document.title;
  let description = meta("og:description") || meta("description");
  let author = "";
  if (location.hostname.includes("instagram.com")) {
    // og:description looks like: 123 likes, 4 comments - user on Oct 1, 2026: "caption"
    const m = description.match(/-\s*([\w.]+) on [^:]+:\s*["“]?([\s\S]*?)["”]?\s*$/);
    if (m) { author = "@" + m[1]; description = m[2]; }
    title = author ? `${author} post` : title;
  }
  if (location.hostname === "github.com") {
    const about = document.querySelector('[itemprop="about"], .f4.my-3')?.textContent?.trim();
    if (about) description = about;
  }
  return {
    url, title: title.trim(), description: (description || "").trim(), author,
    image: meta("og:image"), siteName: meta("og:site_name") || location.hostname.replace(/^www\./, ""),
    selection: String(getSelection() || "").trim(),
  };
}

export const slugify = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 60) || "untitled";

const yamlStr = (v) => (/[:#\[\]{}"'\n]|^\s|\s$/.test(v) ? JSON.stringify(v) : v);

export function buildEntry(f) {
  const today = new Date().toISOString().slice(0, 10);
  const fm = [
    "---",
    `name: ${f.slug}`,
    `description: ${yamlStr(f.description.replace(/\s+/g, " ").trim())}`,
    f.category ? `category: ${f.category}` : null,
    `tags: [${f.tags.join(", ")}]`,
    `source: ${f.url}`,
    f.favorite ? "status: favorite" : "status: inbox",
    f.type && TYPES[f.type] ? `categories: ["[[${SECTION_NAMES[TYPES[f.type].dir.split("/")[0]]}]]"]` : null,
    `created: ${today}`,
    "---",
  ].filter(Boolean).join("\n");
  const body = [
    `# ${f.title}`,
    "",
    `**Link:** ${f.url}`,
    f.author ? `**By:** ${f.author}` : null,
    `**Saved:** ${today}`,
    f.imagePath ? `\n![screenshot](${f.imagePath})` : null,
    f.notes ? `\n## Notes\n\n${f.notes}` : null,
    f.selection ? `\n## Quote\n\n> ${f.selection.slice(0, 600).replace(/\n/g, "\n> ")}` : null,
  ].filter((x) => x !== null).join("\n");
  return `${fm}\n\n${body}\n`;
}

export function entryPaths(type, category, slug) {
  const t = TYPES[type];
  const dir = t.dir.replace("{category}", slugify(category || t.category || "general"));
  return t.folder
    ? { md: `${dir}/${slug}/README.md`, img: `${dir}/${slug}/screenshot.jpg`, imgRel: "screenshot.jpg" }
    : { md: `${dir}/${slug}.md`, img: `${dir}/_media/${slug}.jpg`, imgRel: `_media/${slug}.jpg` };
}

// ── GitHub ──────────────────────────────────────────────────────
async function gh(settings, path, init = {}) {
  const res = await fetch(`https://api.github.com/repos/${settings.owner}/${settings.repo}${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${settings.token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.headers || {}),
    },
  });
  if (!res.ok && res.status !== 404) throw new Error(`GitHub ${res.status}: ${(await res.json().catch(() => ({}))).message || res.statusText}`);
  return res;
}

export async function exists(settings, path) {
  const res = await gh(settings, `/contents/${encodeURI(path)}?ref=${settings.branch}`);
  return res.status !== 404;
}

export async function putFile(settings, path, base64, message) {
  const res = await gh(settings, `/contents/${encodeURI(path)}`, {
    method: "PUT",
    body: JSON.stringify({ message, content: base64, branch: settings.branch }),
  });
  if (res.status === 404) throw new Error("Repo not found, or the token can't write to it.");
  return res.json();
}

export const utf8ToBase64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
export const dataUrlToBase64 = (d) => d.slice(d.indexOf(",") + 1);

export async function checkConnection(settings) {
  const res = await gh(settings, "");
  if (res.status === 404) throw new Error("Repo not found, or the token has no access to it.");
  const repo = await res.json();
  if (!repo.permissions?.push) throw new Error("Token can read the repo but can't write to it.");
  return repo;
}
