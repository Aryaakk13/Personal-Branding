// js/projects.js
// Render project cards dari data/projects.js + filter kategori

(function () {
  const grid = document.getElementById("projects-grid");
  const filters = document.querySelectorAll(".filter-btn");
  if (!grid || typeof PROJECTS_DATA === "undefined") return;

  function cardHTML(p) {
    const links = [
      p.github ? `<a href="${p.github}" target="_blank" rel="noopener">GitHub</a>` : "",
      p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Link To</a>` : "",
    ].join("");

    return `
      <article class="project-card panel tilt" data-category="${p.category}" data-reveal>
        <div class="project-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy"
               onerror="this.remove()">
          <div class="project-overlay">
            <span>✦ ${p.title} ✦</span>
            <span class="access">SYSTEM ACCESS GRANTED</span>
          </div>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="project-tags">
            ${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          ${links ? `<div class="project-links">${links}</div>` : ""}
        </div>
      </article>`;
  }

  function render(filter = "all") {
    const items = filter === "all" ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter);
    grid.innerHTML = items.map(cardHTML).join("") || `<p style="color:var(--muted)">Belum ada project di kategori ini.</p>`;
  }

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.filter);
    });
  });

  render();
})();
