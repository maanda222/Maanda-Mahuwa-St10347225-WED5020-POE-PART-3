// Wait until the DOM is ready
document.addEventListener("DOMContentLoaded", () => {

  /* ============================
      MOBILE NAV MENU TOGGLE
  ============================ */
  const navToggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#menu");

  if (navToggle && menu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !expanded);
      menu.classList.toggle("active");
    });

    // Close menu when a link is clicked (UX improvement for mobile)
    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (menu.classList.contains("active")) {
          menu.classList.remove("active");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* ============================
      CONTACT FORM VALIDATION
  ============================ */
  const form = document.querySelector("#contactForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // prevent default form submission

      // Get form field values
      const name = form.querySelector("[name='name']").value.trim();
      const email = form.querySelector("[name='email']").value.trim();
      const message = form.querySelector("[name='message']").value.trim();

      // Simple validation
      if (!name || !email || !message) {
        alert("Please fill out all fields before sending your message.");
        return;
      }

      // Basic email format check
      const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Simulate sending the message
      alert(`Thank you, ${name}! Your message has been sent successfully.`);
      form.reset();
    });
  }

  /* ============================
      FAQ ACCORDION TOGGLE
  ============================ */
  const faqHeaders = document.querySelectorAll(".accordion-header");

  faqHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const expanded = header.getAttribute("aria-expanded") === "true";
      header.setAttribute("aria-expanded", !expanded);

      const content = header.nextElementSibling;
      if (content.hasAttribute("hidden")) {
        content.removeAttribute("hidden");
      } else {
        content.setAttribute("hidden", "");
      }
    });
  });

});
