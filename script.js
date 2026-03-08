const filterBar = document.getElementById("productFilters");
const productCards = Array.from(document.querySelectorAll(".product-card"));

if (filterBar) {
  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-filter]");
    if (!btn) return;

    const filter = btn.dataset.filter;
    filterBar.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    productCards.forEach((card) => {
      const cat = card.dataset.cat;
      const show = filter === "all" || filter === cat;
      card.classList.toggle("hidden", !show);
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
