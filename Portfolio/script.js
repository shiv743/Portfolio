function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");

  const isOpen = menu.classList.toggle("open");
  icon.classList.toggle("open", isOpen);

  // accessibility
  icon.setAttribute("aria-expanded", String(isOpen));
}

(function init() {
  // Set year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    if (!menu || !icon) return;

    const clickInside = menu.contains(e.target) || icon.contains(e.target);
    if (!clickInside && menu.classList.contains("open")) {
      menu.classList.remove("open");
      icon.classList.remove("open");
      icon.setAttribute("aria-expanded", "false");
    }
  });

  // Active link highlight on scroll (desktop)
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const links = Array.from(document.querySelectorAll("#desktop-nav .nav-link"));

  const setActive = () => {
    const scrollY = window.scrollY + 140;
    let currentId = "profile";
    for (const s of sections) {
      if (scrollY >= s.offsetTop) currentId = s.id;
    }
    links.forEach((a) => {
      const href = a.getAttribute("href") || "";
      const isActive = href === `#${currentId}`;
      a.classList.toggle("active", isActive);
    });
  };

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
})();
