// js/effects.js
// Scroll reveal, statistics counter, contact form handling, page loader, hover glow

(function () {
  // ---- Page loader ----
  window.addEventListener("load", () => {
    const loader = document.getElementById("page-loader");
    if (loader) {
      setTimeout(() => loader.classList.add("hidden"), 400);
    }
  });

  // ---- Scroll reveal ----
  const revealTargets = document.querySelectorAll("[data-reveal]");
  if (revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            entry.target.style.setProperty("--i", i % 8);
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // Re-observe dynamically injected cards (projects/skills render after this script may run)
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((el) => {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15 }
        );
        obs.observe(el);
      });
    }, 300);
  });

  // ---- Statistics counter ----
  const statValues = document.querySelectorAll(".stat-value[data-count]");
  if (statValues.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          const isInfinity = el.dataset.infinity === "true";

          if (isInfinity) {
            el.textContent = "∞";
            counterObserver.unobserve(el);
            return;
          }

          let current = 0;
          const duration = 1200;
          const stepTime = 16;
          const steps = duration / stepTime;
          const increment = target / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = Math.floor(current) + suffix;
          }, stepTime);

          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    statValues.forEach((el) => counterObserver.observe(el));
  }

  // ---- Contact form (dikirim ke email lewat FormSubmit, tanpa backend) ----
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  // Ganti alamat di bawah kalau suatu saat email tujuan berubah.
  const FORM_TARGET_EMAIL = "melonetsfy@gmail.com";
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_TARGET_EMAIL}`;

  if (form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitBtnDefaultText = submitBtn ? submitBtn.textContent : "";

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.querySelector("#name");
      const email = form.querySelector("#email");
      const message = form.querySelector("#message");
      let valid = true;

      [name, email, message].forEach((field) => {
        const group = field.closest(".form-group");
        if (!field.value.trim()) {
          group.classList.add("error");
          valid = false;
        } else {
          group.classList.remove("error");
        }
      });

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email.value.trim() && !emailPattern.test(email.value.trim())) {
        email.closest(".form-group").classList.add("error");
        valid = false;
      }

      if (!valid) {
        status.style.color = "#f87171";
        status.textContent = "Mohon lengkapi semua kolom dengan benar.";
        return;
      }

      status.style.color = "";
      status.textContent = "Mengirim pesan...";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Mengirim...";
      }

      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.value.trim(),
            email: email.value.trim(),
            message: message.value.trim(),
            _subject: `Pesan baru dari ${name.value.trim()} — ARYAA.DEV`,
            _template: "table",
            _captcha: "false",
          }),
        });

        if (!res.ok) throw new Error("Request failed");

        status.style.color = "";
        status.textContent = "Pesan berhasil dikirim! Terima kasih, aku akan segera membalas.";
        form.reset();
      } catch (err) {
        status.style.color = "#f87171";
        status.textContent =
          "Gagal mengirim pesan. Coba lagi, atau hubungi langsung lewat WhatsApp / email.";
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtnDefaultText;
        }
      }
    });
  }

  // ---- WhatsApp quick contact ----
  const WHATSAPP_NUMBER = "6289647076472"; // format internasional, tanpa + / spasi
  const waButtons = document.querySelectorAll("[data-wa-link]");
  if (waButtons.length) {
    const defaultMsg = encodeURIComponent(
      "Halo Arya, saya lihat portfolio kamu dan ingin ngobrol soal project."
    );
    waButtons.forEach((btn) => {
      btn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMsg}`;
    });
  }
})();
