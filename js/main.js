/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   Порядок скриптов: content.js → render.js → toc.js → main.js
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  window.renderGuide();
  window.rebuildToc();
});
