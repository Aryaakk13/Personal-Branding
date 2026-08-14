// js/tilt.js
// Efek tilt 3D ringan pada elemen ber-class .tilt (profile frame, project card)
// Mengikuti posisi mouse relatif terhadap elemen, reset halus saat mouse keluar.

(function () {
  const isTouch = window.matchMedia("(hover: none)").matches;
  if (isTouch) return;

  const MAX_TILT = 8; // derajat

  function bind(el) {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width; // 0..1
      const py = (e.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * MAX_TILT * 2;
      const rx = (0.5 - py) * MAX_TILT * 2;
      el.classList.remove("tilt-reset");
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    });

    el.addEventListener("mouseleave", () => {
      el.classList.add("tilt-reset");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  }

  // Elemen statis
  document.querySelectorAll(".tilt").forEach(bind);

  // Elemen yang dirender belakangan (project cards)
  const watch = document.getElementById("projects-grid");
  if (watch) {
    const mo = new MutationObserver(() => {
      watch.querySelectorAll(".tilt").forEach((el) => {
        if (!el.dataset.tiltBound) {
          bind(el);
          el.dataset.tiltBound = "true";
        }
      });
    });
    mo.observe(watch, { childList: true });
  }
})();
