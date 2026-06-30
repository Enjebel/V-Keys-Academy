document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle Controller Engine
  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector("[data-nav]");
  const navLinks = document.querySelectorAll("[data-nav] a");

  if (navToggle && siteNav) {
    const toggleMenu = () => {
      const isOpened = siteNav.classList.toggle("active");
      navToggle.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpened);
    };

    navToggle.addEventListener("click", toggleMenu);

    // Auto Collapse menu when link item is pressed
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        if (siteNav.classList.contains("active")) {
          toggleMenu();
        }
      });
    });
  }

  // Smooth Scroll Reveal Engine Implementation
  const elementsToReveal = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target); // Optimize processing resources after visible
      }
    });
  }, { 
    threshold: 0.08,
    rootMargin: "0px 0px -40px 0px"
  });

  elementsToReveal.forEach(el => revealObserver.observe(el));

  // WhatsApp Form Automation Architecture
  const whatsappForm = document.querySelector("[data-whatsapp-form]");
  if (whatsappForm) {
    whatsappForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const program = document.getElementById("program").value;
      const message = document.getElementById("message").value.trim();

      let textMessage = `*Nouvelle Demande d'Inscription*\n\n`;
      textMessage += `• *Nom:* ${name}\n`;
      textMessage += `• *Téléphone:* ${phone}\n`;
      textMessage += `• *Formation:* ${program}\n`;
      if (message) textMessage += `• *Message:* ${message}\n`;

      const encodedText = encodeURIComponent(textMessage);
      window.open(`https://wa.me/237695216927?text=${encodedText}`, "_blank", "noopener");
    });
  }
});