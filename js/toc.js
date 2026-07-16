/* ============================================================
   БОКОВОЕ МЕНЮ РАЗДЕЛОВ (TOC) + ПОДСВЕТКА ПРИ СКРОЛЛЕ
   Показывает разделы и их шаги как вложенные пункты.
   ============================================================ */

(function () {
  let observer = null;

  function stepLabel(step, index) {
    const num = step.querySelector(".step-num")?.textContent?.trim();
    const title = step.querySelector(".step-title")?.textContent?.trim();
    return num || title || `Шаг ${index + 1}`;
  }

  function buildList() {
    const tocList = document.getElementById("tocList");
    const root = document.getElementById("content");
    if (!tocList || !root) return;

    const sections = root.querySelectorAll(".section");
    tocList.innerHTML = "";

    const trackedTargets = [];

    sections.forEach((sec, i) => {
      const title =
        sec.querySelector(".section-title")?.textContent || `Раздел ${i + 1}`;

      const li = document.createElement("li");
      li.className = "toc-item";

      let html = `<a class="toc-link" href="#${sec.id}" data-target="${sec.id}">${title}</a>`;
      trackedTargets.push(sec);

      const steps = sec.querySelectorAll(".step");
      if (steps.length > 0) {
        html += `<ul class="toc-sublist">`;
        steps.forEach((step, j) => {
          const label = stepLabel(step, j);
          html += `<li><a class="toc-sublink" href="#${step.id}" data-target="${step.id}">${label}</a></li>`;
          trackedTargets.push(step);
        });
        html += `</ul>`;
      }

      li.innerHTML = html;
      tocList.appendChild(li);
    });

    setupObserver(trackedTargets);
  }

  function setupObserver(targets) {
    if (observer) observer.disconnect();

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            document
              .querySelectorAll(".toc-link, .toc-sublink")
              .forEach((a) => {
                a.classList.toggle("active", a.dataset.target === id);
              });
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    targets.forEach((t) => observer.observe(t));
  }

  window.rebuildToc = buildList;
})();
