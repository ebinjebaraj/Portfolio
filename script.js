document.addEventListener("DOMContentLoaded", () => {

  /* ===== THEME TOGGLE ===== */
  const toggle = document.getElementById("theme-toggle");

  if (toggle) {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.body.classList.add("light-mode");
    }

    toggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      localStorage.setItem(
        "theme",
        document.body.classList.contains("light-mode") ? "light" : "dark"
      );
    });
  }

  /* ===== SKILL BAR ANIMATION ===== */
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const bar = card.querySelector(".skill-progress");
        if (bar && card.dataset.percent) {
          bar.style.width = card.dataset.percent + "%";
        }
        skillObserver.unobserve(card);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll(".skill-card").forEach(card => {
    skillObserver.observe(card);
  });

  /* ===== NAV ACTIVE LINK ===== */
  window.addEventListener("scroll", () => {
    let current = "";
    document.querySelectorAll("section").forEach(section => {
      if (window.scrollY >= section.offsetTop - 200) {
        current = section.id;
      }
    });
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`
      );
    });
  });

  /* ===== LUCIDE SAFE INIT ===== */
  if (window.lucide) {
    lucide.createIcons();
  }
});
