document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      menu.classList.toggle("show");
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => menu.classList.remove("show"));
    });

    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) {
        menu.classList.remove("show");
      }
    });
  }

  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const y = window.scrollY + 120;
    sections.forEach((section) => {
      const id = section.id;
      const link = document.querySelector('.nav__link[href="#' + id + '"]');
      if (link) {
        link.classList.toggle(
          "active-link",
          y >= section.offsetTop && y < section.offsetTop + section.offsetHeight
        );
      }
    });
  });
});