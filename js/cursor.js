// js/cursor.js
// Custom cursor: dot utama + follower, hover state, magnetic buttons, click ripple

(function () {
  if (window.matchMedia("(hover: none)").matches) return; // skip on touch devices

  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  const follower = document.createElement("div");
  follower.className = "cursor-follower";
  document.body.append(dot, follower);

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function raf() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
    requestAnimationFrame(raf);
  }
  raf();

  const hoverTargets = "a, button, .btn, .project-card, .skill-card, .filter-btn, input, textarea";

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverTargets)) follower.classList.add("hovering");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverTargets)) follower.classList.remove("hovering");
  });

  document.addEventListener("mousedown", () => follower.classList.add("clicking"));
  document.addEventListener("mouseup", () => follower.classList.remove("clicking"));

  // Click ripple
  document.addEventListener("click", (e) => {
    const ripple = document.createElement("div");
    ripple.className = "click-ripple";
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  });

  // Magnetic buttons
  document.querySelectorAll(".btn, .back-to-top").forEach((btn) => {
    btn.classList.add("magnetic");
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0, 0)";
    });
  });
})();
