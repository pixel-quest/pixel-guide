/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   Порядок скриптов: content.js → render.js → toc.js → main.js
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  window.renderGuide();
  window.rebuildToc();
});

// Даже HTML может остаться в кэше после новой публикации GitHub Pages.
async function checkGuideRevision() {
  const current = document.documentElement.dataset.revision;
  if (!current || location.protocol === "file:") return;

  try {
    const response = await fetch(`revision.txt?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    const latest = (await response.text()).trim();
    if (!/^[a-f0-9]{40}$/.test(latest) || latest === current) return;

    const url = new URL(location.href);
    if (url.searchParams.get("v") === latest) return;
    url.searchParams.set("v", latest);
    location.replace(url.href);
  } catch {
    // Без сети оставляем доступной уже загруженную версию.
  }
}

checkGuideRevision();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) checkGuideRevision();
});
