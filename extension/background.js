// Right-click → "Save to design-to-code" on a page, link or image.
// Stashes what was clicked, then opens the popup, which picks it up.

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "save",
    title: "Save to design-to-code",
    contexts: ["page", "link", "image", "selection"],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  await chrome.storage.session.set({
    pending: {
      url: info.linkUrl || info.pageUrl,
      imageUrl: info.srcUrl || null,
      selection: info.selectionText || "",
      fromTab: tab?.id ?? null,
    },
  });
  try {
    await chrome.action.openPopup();
  } catch {
    // openPopup needs a focused window on some Chrome versions; the stash waits for the next click.
  }
});
