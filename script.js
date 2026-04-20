const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".section, .hero-card, .card, .publication").forEach((node) => {
  observer.observe(node);
});
