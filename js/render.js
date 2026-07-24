/* ============================================================
   РЕНДЕР: строит DOM активного гайда из window.GUIDE_CONTENT
   Какой гайд показать — определяется query-параметром ?guide=<key>
   Если параметр отсутствует или не найден — показываем "default"
   ============================================================ */

(function () {
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));

  function renderMedia(media) {
    if (!media) {
      return `
        <div class="step-media-placeholder">
          <div class="icon">▶</div>
          <div>нет медиа</div>
        </div>
      `;
    }
    const isObj = typeof media === "object";
    const src = isObj ? media.src : media;
    const type =
      isObj && media.type
        ? media.type
        : /\.(mp4|webm|mov)$/i.test(src)
        ? "video"
        : "image";

    if (type === "video") {
      return `<video src="${esc(src)}" autoplay loop muted playsinline></video>`;
    }
    return `<img src="${esc(src)}" alt="" loading="lazy">`;
  }

  function renderStep(step, sectionId, index) {
    const stepId = `${sectionId}-step-${index + 1}`;
    const hasMedia = step.media !== undefined && step.media !== null;
    return `
      <div class="step${hasMedia ? "" : " step--no-media"}" id="${stepId}">
        ${hasMedia ? `<div class="step-media">${renderMedia(step.media)}</div>` : ""}
        <div class="step-body">
          ${step.num ? `<div class="step-num">${esc(step.num)}</div>` : ""}
          ${step.title ? `<h3 class="step-title">${esc(step.title)}</h3>` : ""}
          <div class="step-text">${step.text || ""}</div>
          ${step.callout ? `<div class="callout">${step.callout}</div>` : ""}
        </div>
      </div>
    `;
  }

  function renderSection(sec) {
    return `
      <div class="section" id="${esc(sec.id)}">
        <h2 class="section-title">${esc(sec.title)}</h2>
        ${sec.lead ? `<p class="section-lead">${esc(sec.lead)}</p>` : ""}
        ${(sec.steps || []).map((step, i) => renderStep(step, sec.id, i)).join("")}
      </div>
    `;
  }

  function pickGuide() {
    const params = new URLSearchParams(window.location.search);
    const key = params.get("guide");
    const content = window.GUIDE_CONTENT || {};
    if (key && content[key]) return content[key];
    return content.default || { title: "Руководство", sections: [] };
  }

  window.renderGuide = function () {
    const guide = pickGuide();
    const root = document.getElementById("content");
    root.innerHTML = `
      ${guide.title ? `<h1 class="guide-title">${esc(guide.title)}</h1>` : ""}
      ${guide.subtitle ? `<p class="guide-subtitle">${esc(guide.subtitle)}</p>` : ""}
      ${(guide.sections || []).map(renderSection).join("")}
    `;
  };
})();
