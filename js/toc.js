/* ============================================================
   БОКОВОЕ МЕНЮ РАЗДЕЛОВ (TOC) + ПОДСВЕТКА ПРИ СКРОЛЛЕ
   ============================================================ */

(function () {
  let observer = null;

  function buildList() {
    const tocList = document.getElementById("tocList");
    const activePanel = document.querySelector(".tab-panel.active");
    if (!activePanel) return;

    const sections = activePanel.querySelectorAll(".section");
    tocList.innerHTML = "";

    sections.forEach((sec, i) => {
      const title =
        sec.querySelector(".section-title")?.textContent || `Раздел ${i + 1}`;
      const li = document.createElement("li");
      li.innerHTML = `<a class="toc-link" href="#${sec.id}" data-target="${sec.id}">${title}</a>`;
      tocList.appendChild(li);
    });

    setupObserver(sections);
  }

  function setupObserver(sections) {
    if (observer) observer.disconnect();

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            document.querySelectorAll(".toc-link").forEach((a) => {
              a.classList.toggle("active", a.dataset.target === id);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
  }

  window.rebuildToc = buildList;
})();
