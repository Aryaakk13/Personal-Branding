// js/main.js
// Inisialisasi konten yang bergantung pada data/profile.js
// (dijalankan lebih dulu di HTML, sebelum cursor.js / particles.js / dst.)

(function () {
  if (typeof PROFILE_DATA === "undefined") return;

  const $ = (sel) => document.querySelector(sel);

  // Social links
  const socialWrap = $("#hero-social");
  if (socialWrap) {
    const icons = {
      github:
        '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.55 2.87 8.4 6.84 9.77.5.1.68-.22.68-.5 0-.24-.01-1.04-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.11-1.52-1.11-1.52-.9-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.58 2.34 1.12 2.91.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.5A10.01 10.01 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>',
      instagram:
        '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
      discord:
        '<svg class="icon" viewBox="0 0 24 24"><path d="M8 5c-2 .6-3.4 1.6-3.4 1.6C3 9 2.6 12.4 2.8 15.7c0 0 1.4 2 4.7 2.2l.7-1.1M16 5c2 .6 3.4 1.6 3.4 1.6C21 9 21.4 12.4 21.2 15.7c0 0-1.4 2-4.7 2.2l-.7-1.1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/></svg>',
      mail:
        '<svg class="icon" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7L22 6"/></svg>',
    };

    socialWrap.innerHTML = PROFILE_DATA.social
      .map(
        (s) =>
          `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}">${icons[s.icon] || s.name}</a>`
      )
      .join("");
  }

  // Hero name / handle
  const heroName = $("#hero-name");
  if (heroName) heroName.textContent = PROFILE_DATA.name.toUpperCase();

  const navLogoName = $("#nav-logo-name");
  if (navLogoName) navLogoName.textContent = PROFILE_DATA.handle;

  const heroDesc = $("#hero-desc");
  if (heroDesc) heroDesc.textContent = PROFILE_DATA.tagline;

  // Digital identity card
  const idBody = $("#id-card-body");
  if (idBody) {
    const id = PROFILE_DATA.identity;
    idBody.innerHTML = `
      <div class="id-row"><span class="k">USER</span><span class="v">${id.user}</span></div>
      <div class="id-row"><span class="k">ROLE</span><span class="v">${id.role}</span></div>
      <div class="id-row"><span class="k">STATUS</span><span class="v">${id.status}</span></div>
      <div class="id-row"><span class="k">SPECIALITY</span><span class="v">${id.speciality}</span></div>
      <div class="id-interests">
        <span class="k">INTEREST</span>
        <ul>${id.interests.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>
      <div class="id-status">
        <span class="k">SYSTEM STATUS</span>
        <span class="v"><span class="status-dot"></span> ${id.systemStatus}</span>
      </div>`;
  }

  // Stats
  const statsRow = $("#stats-row");
  if (statsRow) {
    statsRow.innerHTML = PROFILE_DATA.stats
      .map(
        (s) => `
        <div class="stat-box panel">
          <div class="stat-value" data-count="${s.value}" data-suffix="${s.suffix}" data-infinity="${!!s.isInfinity}">0</div>
          <div class="stat-label">${s.label}</div>
        </div>`
      )
      .join("");
  }

  // Services
  const servicesGrid = $("#services-grid");
  if (servicesGrid) {
    const icons = {
      code: '<svg class="icon" viewBox="0 0 24 24"><path d="M8 4 3 12l5 8M16 4l5 8-5 8"/></svg>',
      server:
        '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><circle cx="7" cy="6.5" r="0.6"/><circle cx="7" cy="17.5" r="0.6"/></svg>',
      cpu:
        '<svg class="icon" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1"/><rect x="9" y="9" width="6" height="6" rx="0.5"/><path d="M6 3v3M12 3v3M18 3v3M6 18v3M12 18v3M18 18v3M3 6h3M3 12h3M3 18h3M18 6h3M18 12h3M18 18h3"/></svg>',
      layout:
        '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
      terminal:
        '<svg class="icon" viewBox="0 0 24 24"><path d="m4 6 5 5-5 5"/><path d="M12 17h8"/></svg>',
    };

    servicesGrid.innerHTML = PROFILE_DATA.services
      .map(
        (s) => `
        <div class="service-card panel" data-reveal>
          <div class="service-icon">${icons[s.icon] || ""}</div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>`
      )
      .join("");
  }

  // Experience timeline
  const timeline = $("#timeline");
  if (timeline) {
    timeline.innerHTML = PROFILE_DATA.experience
      .map(
        (e) => `
        <div class="timeline-item" data-reveal>
          <div class="timeline-year">${e.year}</div>
          <h3>${e.title}</h3>
          <div class="subtitle">${e.subtitle}</div>
          <p>${e.desc}</p>
        </div>`
      )
      .join("");
  }

  // Contact
  const contactEmail = $("#contact-email");
  if (contactEmail) {
    contactEmail.textContent = PROFILE_DATA.contact.email;
    contactEmail.href = `mailto:${PROFILE_DATA.contact.email}`;
  }
  const contactLocation = $("#contact-location");
  if (contactLocation) contactLocation.textContent = PROFILE_DATA.contact.location;

  // Footer year
  const footerYear = $("#footer-year");
  if (footerYear) footerYear.textContent = new Date().getFullYear();
})();
