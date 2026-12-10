// ============================================================
//  PENGATURAN — ubah bagian ini
// ============================================================

// Email tujuan form kontak. Form akan membuka aplikasi email pengunjung.
const CONTACT_EMAIL = "fathurghanisakha@gmail.com";

// Data proyek. category: "web" | "mobile" | "design". Isi demo/repo dengan URL, atau null.
const projects = [
  {
    title: "FORSIKA FP UB Website",
    description:
      "Website for Forum Studi Islam Insan Kamil, Faculty of Agriculture, Universitas Brawijaya. It features news with categories, search, and comments, an events calendar, achievements, equipment rental info, and the organization's profile and cabinet structure. The board manages all content through an admin dashboard.",
    category: "web",
    tags: ["Laravel 12", "Blade", "Tailwind CSS", "Alpine.js", "TinyMCE"],
    demo: null, // forsika.ub.ac.id sedang tidak aktif (hosting kedaluwarsa). Isi lagi jika sudah aktif.
    repo: null,
  },
  {
    title: "PCI Quality Website",
    description: "Company website for PCI Quality, an IT consulting firm.",
    category: "web",
    tags: ["WordPress", "Elementor", "HTML", "JavaScript"],
    demo: "https://pci-quality.com",
    repo: null,
  },
];

const KIND = { web: "Web app", mobile: "Mobile app", design: "UI/UX design" };

// ============================================================
//  Nav: switch from the concrete hero style to the page style on scroll
// ============================================================
const root = document.documentElement;
const nav = document.querySelector(".nav");
const hero = document.querySelector(".hero");
new IntersectionObserver(([e]) => nav.classList.toggle("scrolled", !e.isIntersecting), {
  rootMargin: "-68px 0px 0px 0px",
}).observe(hero);

// ============================================================
//  Proyek
// ============================================================
const list = document.getElementById("projectList");

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderProjects(filter) {
  const items = projects.filter((p) => filter === "all" || p.category === filter);
  if (!items.length) {
    list.innerHTML = `<li class="projects-empty">No projects in this category yet.</li>`;
    return;
  }
  list.innerHTML = items
    .map((p) => {
      const links = [
        p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Visit site<span class="sr"> ${esc(p.title)}</span></a>` : "",
        p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">View code<span class="sr"> ${esc(p.title)}</span></a>` : "",
      ].join("");
      return `
        <li class="project">
          <div>
            <h3>${esc(p.title)}</h3>
            <span class="project-kind">${KIND[p.category] || ""}</span>
          </div>
          <div>
            <p class="project-desc">${esc(p.description)}</p>
            ${p.tags.length ? `<p class="project-tags">${p.tags.map(esc).join(", ")}</p>` : ""}
          </div>
          <div class="project-links">${links}</div>
        </li>`;
    })
    .join("");
}

document.getElementById("filters")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  renderProjects(btn.dataset.filter);
});

renderProjects("all");

// ============================================================
//  Tema terang / gelap
// ============================================================
const themeBtn = document.getElementById("themeToggle");
function syncThemeLabel() {
  themeBtn.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
}
themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  syncThemeLabel();
});
syncThemeLabel();

// ============================================================
//  Tandai menu sesuai bagian yang sedang dibaca
// ============================================================
const navLinks = [...document.querySelectorAll(".nav-links a")];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        if (a.getAttribute("href") === `#${en.target.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

// ============================================================
//  Form kontak: membuka email pengunjung dengan pesan yang sudah terisi
// ============================================================
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  let firstBad = null;
  fields.forEach((f) => {
    const ok = f.checkValidity() && f.value.trim() !== "";
    f.setAttribute("aria-invalid", String(!ok));
    if (!ok && !firstBad) firstBad = f;
  });
  if (firstBad) {
    note.textContent = firstBad.type === "email" && firstBad.value
      ? "Please enter a valid email, e.g. name@domain.com"
      : "Please fill in your name, email, and message before sending.";
    firstBad.focus();
    return;
  }
  if (!CONTACT_EMAIL) {
    note.textContent = "This form is not available yet: no recipient email is set.";
    return;
  }
  const d = new FormData(form);
  const subject = `Message from ${d.get("name")}`;
  const body = `${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Your email app has opened with the message filled in. Just hit send.";
});

document.getElementById("year").textContent = new Date().getFullYear();
