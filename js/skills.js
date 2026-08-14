// js/skills.js
// Render Tech Stack progress bars & Skills cards dari data/skills.js

(function () {
  const stackContainer = document.getElementById("stack-container");
  const skillsContainer = document.getElementById("skills-container");

  const skillIcons = {
    Frontend:
      '<svg class="icon" viewBox="0 0 24 24"><path d="M8 3 4 7l4 4M16 3l4 4-4 4M14 3l-4 18"/></svg>',
    Backend:
      '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><circle cx="7" cy="7" r="0.6"/><circle cx="7" cy="17" r="0.6"/></svg>',
    "Game Development":
      '<svg class="icon" viewBox="0 0 24 24"><rect x="2" y="8" width="20" height="10" rx="4"/><path d="M7 11v4M5 13h4M16 12h.01M19 14h.01"/></svg>',
    "Server Management":
      '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><circle cx="7" cy="6.5" r="0.6"/><circle cx="7" cy="17.5" r="0.6"/></svg>',
    "UI/UX":
      '<svg class="icon" viewBox="0 0 24 24"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>',
  };

  // ---- Tech Stack ----
  if (stackContainer && typeof TECH_STACK !== "undefined") {
    const html = Object.entries(TECH_STACK)
      .map(([category, items]) => {
        const rows = items
          .map(
            (item) => `
            <div class="stack-item">
              <span>${item.name}</span>
              <div class="bar-track"><div class="bar-fill" data-level="${item.level}"></div></div>
              <span class="pct">${item.level}%</span>
            </div>`
          )
          .join("");
        return `
          <div class="stack-category">
            <h3>${category}</h3>
            ${rows}
          </div>`;
      })
      .join("");
    stackContainer.innerHTML = html;
  }

  // ---- Skills cards ----
  if (skillsContainer && typeof SKILLS_DATA !== "undefined") {
    const html = Object.entries(SKILLS_DATA)
      .map(
        ([name, items]) => `
        <div class="skill-card panel" data-reveal>
          <div class="skill-icon">${skillIcons[name] || ""}</div>
          <h3>${name}</h3>
          <ul>${items.map((i) => `<li>› ${i}</li>`).join("")}</ul>
        </div>`
      )
      .join("");
    skillsContainer.innerHTML = html;
  }

  // ---- Animate bars on scroll into view ----
  const bars = document.querySelectorAll(".bar-fill");
  if (bars.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = `${bar.dataset.level}%`;
            observer.unobserve(bar);
          }
        });
      },
      { threshold: 0.3 }
    );
    bars.forEach((bar) => observer.observe(bar));
  }
})();
