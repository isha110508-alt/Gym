const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const filterButtons = document.querySelectorAll(".filter-btn");
const equipmentCards = document.querySelectorAll(".equipment-card");
const detailCards = document.querySelectorAll(".detail-card");
const contactForm = document.querySelector(".contact-form");

// Mobile navigation toggle.
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Smooth scroll behavior for nav links with menu close on mobile.
document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }

    navLinks.classList.remove("show");
  });
});

// Theme mode toggle.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
});

// Simple filter by data-category in equipment gallery.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    equipmentCards.forEach((card) => {
      const category = card.dataset.category;
      const shouldShow = selected === "all" || selected === category;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// Card expansion interaction for details section.
detailCards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("expanded");
  });
});

// Prevent actual submission (UI-only form).
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thank you! This is a UI-only form with no backend.");
  contactForm.reset();
});
