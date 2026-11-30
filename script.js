const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");
const modal = document.getElementById("projectModal");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
}));

window.addEventListener("scroll", () => {
  backToTop?.classList.toggle("visible", window.scrollY > 500);
});
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

const projectDetails = {
  retail: {
    category: "DATA ANALYTICS",
    title: "Retail Data Analysis",
    description: "An academic analytics workflow using a retail dataset. The work focuses on joining transaction, store, product and customer data with SQL and Python, validating merge quality, identifying unmatched keys and preparing a transaction-level analytical dataset for further exploration.",
    tags: ["SQL", "Python", "Pandas", "Data Validation", "Retail Analytics"]
  },
  postgres: {
    category: "DATABASE RESEARCH",
    title: "UUIDv4 vs UUIDv7 Benchmark",
    description: "A technical exploration comparing UUIDv4 and UUIDv7 in the PostgreSQL ecosystem, with attention to identifier structure, index locality and database performance considerations. Add your benchmark methodology and measured results when you are ready to publish them.",
    tags: ["PostgreSQL", "UUID", "Database Concepts", "Benchmarking"]
  },
  devops: {
    category: "DEVOPS & AUTOMATION",
    title: "DevOps Web & Automation",
    description: "Hands-on engineering work involving a web application and automation-oriented DevOps workflows. The work explores Docker, Jenkins pipelines and CI/CD concepts. The repository links can be added below once you choose the exact public project URLs.",
    tags: ["Docker", "Jenkins", "CI/CD", "SonarQube", "Automation"]
  },
  marketing: {
    category: "BUSINESS & MARKETING",
    title: "Marketing & Brand Projects",
    description: "Academic and practical projects exploring brand positioning, product presentation, pricing strategy and digital marketing. Examples include product and brand work developed as part of business coursework.",
    tags: ["Marketing", "Branding", "Pricing", "Business Analytics"]
  }
};

document.querySelectorAll(".project-card").forEach(card => {
  card.querySelector(".project-open")?.addEventListener("click", () => {
    const item = projectDetails[card.dataset.project];
    if (!item) return;
    document.getElementById("modalCategory").textContent = item.category;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDescription").textContent = item.description;
    document.getElementById("modalTags").innerHTML = item.tags.map(tag => `<span>${tag}</span>`).join("");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
modal?.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal?.classList.contains("open")) closeModal();
});

if (window.lucide) lucide.createIcons();
