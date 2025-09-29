document.addEventListener("DOMContentLoaded", function () {
  const navbarCollapse = document.getElementById("navbarNav");
  const toggler = document.querySelector(".navbar-toggler");
  const hamburger = toggler.querySelector(".toggler-icon");
  const closeIcon = toggler.querySelector(".toggler-close");
  const navLinks = document.querySelectorAll(".nav-link");
  const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
    toggle: false,
  });

  // Switch icons on show/hide
  navbarCollapse.addEventListener("show.bs.collapse", () => {
    hamburger.classList.add("d-none");
    closeIcon.classList.remove("d-none");
  });
  navbarCollapse.addEventListener("hide.bs.collapse", () => {
    hamburger.classList.remove("d-none");
    closeIcon.classList.add("d-none");
  });

  // Close on nav link click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });

  // close on close icon

  // Close on outside click
  document.addEventListener("click", (event) => {
    const isClickInside =
      navbarCollapse.contains(event.target) || toggler.contains(event.target);
    if (!isClickInside && navbarCollapse.classList.contains("show")) {
      bsCollapse.hide();
    }
  });
});

