import { getSettings, checkConnection } from "./lib.js";

const $ = (id) => document.getElementById(id);
const FIELDS = ["owner", "repo", "branch", "token"];

const s = await getSettings();
for (const f of FIELDS) $(f).value = s[f];

const read = () => Object.fromEntries(FIELDS.map((f) => [f, $(f).value.trim()]));
const status = (t, kind = "") => { $("status").textContent = t; $("status").className = `status ${kind}`; };

$("form").onsubmit = async (e) => {
  e.preventDefault();
  await chrome.storage.local.set(read());
  status("Saved.", "ok");
};

$("test").onclick = async () => {
  status("Checking…");
  try {
    const repo = await checkConnection(read());
    status(`Connected to ${repo.full_name} (${repo.private ? "private" : "public"}) with write access.`, "ok");
  } catch (err) {
    status(err.message, "error");
  }
};
