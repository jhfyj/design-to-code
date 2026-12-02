import {
  TYPES, getSettings, guessType, scrapePage, slugify, buildEntry, entryPaths,
  exists, putFile, utf8ToBase64, dataUrlToBase64,
} from "./lib.js";

const $ = (id) => document.getElementById(id);
const CATEGORY_HINTS = {
  resource: ["references", "articles", "tools", "3d", "directories", "color", "typography"],
  library: ["ui", "animation", "3d-webgl", "interaction", "agent-tools", "utilities"],
  font: ["display", "sans", "serif", "mono", "script"],
};

let page, settings, tab;

init().catch((e) => setStatus(e.message, "error"));

async function init() {
  settings = await getSettings();
  if (!settings.token) $("setup").hidden = false;
  $("openOptions").onclick = (e) => { e.preventDefault(); chrome.runtime.openOptionsPage(); };
  $("openRepo").onclick = (e) => { e.preventDefault(); chrome.tabs.create({ url: `https://github.com/${settings.owner}/${settings.repo}` }); };

  for (const [k, t] of Object.entries(TYPES)) $("type").append(new Option(t.label, k));

  [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const { pending } = await chrome.storage.session.get("pending");
  await chrome.storage.session.remove("pending");

  page = { url: tab.url, title: tab.title, description: "", author: "", image: "", selection: "" };
  try {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: scrapePage });
    page = { ...page, ...result };
  } catch {
    // chrome:// pages and the Web Store can't be scripted; fall back to the tab title.
  }
  if (pending) {
    if (pending.url && pending.url !== page.url) { page.url = pending.url; page.title = pending.url; page.description = ""; }
    if (pending.imageUrl) page.image = pending.imageUrl;
    if (pending.selection) page.selection = pending.selection;
  }

  const type = guessType(page.url);
  $("type").value = type;
  $("title").value = page.title;
  $("slug").value = slugify(page.author ? `${page.author.replace("@", "")}-${page.title}` : page.title);
  $("description").value = page.description.slice(0, 400);
  if (page.image) { $("previewImg").src = page.image; $("preview").hidden = false; }
  onTypeChange();
  $("type").onchange = onTypeChange;
  $("form").onsubmit = save;
}

function onTypeChange() {
  const t = $("type").value;
  const hasCategory = TYPES[t].dir.includes("{category}");
  $("categoryWrap").hidden = !hasCategory;
  $("category").value = hasCategory ? TYPES[t].category : "";
  $("categories").replaceChildren(...(CATEGORY_HINTS[t] || []).map((c) => new Option(c)));
}

async function save(e) {
  e.preventDefault();
  if (!settings.token) return setStatus("Add a GitHub token in settings first.", "error");
  $("save").disabled = true;
  try {
    const type = $("type").value;
    let slug = slugify($("slug").value);
    const category = $("category").value.trim();

    // Avoid overwriting: add -2, -3… if the name is taken.
    const base = slug;
    let paths = entryPaths(type, category, slug);
    for (let n = 2; await exists(settings, paths.md); n++) {
      slug = `${base}-${n}`;
      paths = entryPaths(type, category, slug);
    }

    let imagePath = null;
    if ($("shot").checked) {
      setStatus("Capturing screenshot…");
      const dataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, { format: "jpeg", quality: 70 });
      await putFile(settings, paths.img, dataUrlToBase64(dataUrl), `Add screenshot for ${slug}`);
      imagePath = paths.imgRel;
    }

    setStatus("Saving…");
    const md = buildEntry({
      slug, type, category: TYPES[type].dir.includes("{category}") ? category : type === "inspiration" ? "inspiration" : null,
      title: $("title").value.trim() || slug,
      description: $("description").value.trim(),
      tags: $("tags").value.split(",").map((t) => slugify(t)).filter(Boolean),
      url: page.url, author: page.author, notes: $("notes").value.trim(),
      selection: page.selection, favorite: $("favorite").checked, imagePath,
    });
    const res = await putFile(settings, paths.md, utf8ToBase64(md), `Save ${type}: ${slug}`);
    const link = res.content?.html_url;
    setStatus(`Saved → ${paths.md}`, "ok", link);
    const { recent = [] } = await chrome.storage.local.get("recent");
    await chrome.storage.local.set({ recent: [{ path: paths.md, link, at: Date.now() }, ...recent].slice(0, 20) });
  } catch (err) {
    setStatus(err.message, "error");
  } finally {
    $("save").disabled = false;
  }
}

function setStatus(text, kind = "", link) {
  const el = $("status");
  el.className = `status ${kind}`;
  el.textContent = text;
  if (link) {
    const a = document.createElement("a");
    a.href = "#"; a.textContent = " view ↗";
    a.onclick = (e) => { e.preventDefault(); chrome.tabs.create({ url: link }); };
    el.append(a);
  }
}
