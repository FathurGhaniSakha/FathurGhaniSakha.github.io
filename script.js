// ============================================================
//  DATA PROYEK — edit bagian ini untuk menampilkan proyek Anda
//  category: "web" | "mobile" | "design"
// ============================================================
const projects = [
  {
    title: "Toko Online UMKM",
    description: "Platform e-commerce dengan keranjang belanja, pembayaran online, dan dashboard admin.",
    category: "web",
    tags: ["Laravel", "MySQL", "Tailwind"],
    emoji: "🛒",
    gradient: ["#22d3ee", "#3b82f6"],
    demo: "#",
    repo: "#",
  },
  {
    title: "Dashboard Analitik",
    description: "Dashboard real-time untuk memantau penjualan dan performa bisnis dengan grafik interaktif.",
    category: "web",
    tags: ["React", "Node.js", "Chart.js"],
    emoji: "📊",
    gradient: ["#a78bfa", "#ec4899"],
    demo: "#",
    repo: "#",
  },
  {
    title: "Aplikasi Catatan Keuangan",
    description: "Aplikasi mobile untuk mencatat pemasukan & pengeluaran harian dengan laporan bulanan.",
    category: "mobile",
    tags: ["React Native", "Firebase"],
    emoji: "💰",
    gradient: ["#22c55e", "#14b8a6"],
    demo: "#",
    repo: "#",
  },
  {
    title: "Redesign Aplikasi Ojek",
    description: "Studi kasus UI/UX: menyederhanakan alur pemesanan agar 30% lebih cepat.",
    category: "design",
    tags: ["Figma", "User Research"],
    emoji: "🎨",
    gradient: ["#f59e0b", "#ef4444"],
    demo: "#",
    repo: null,
  },
  {
    title: "REST API Sekolah",
    description: "API untuk sistem informasi sekolah: data siswa, nilai, dan absensi dengan autentikasi JWT.",
    category: "web",
    tags: ["Express", "PostgreSQL", "JWT"],
    emoji: "🏫",
    gradient: ["#6366f1", "#22d3ee"],
    demo: null,
    repo: "#",
  },
  {
    title: "Aplikasi Resep Masakan",
    description: "Aplikasi pencarian resep dengan fitur favorit dan daftar belanja otomatis.",
    category: "mobile",
    tags: ["Flutter", "REST API"],
    emoji: "🍳",
    gradient: ["#f97316", "#facc15"],
    demo: "#",
    repo: "#",
  },
];

// Kata-kata untuk efek mengetik di hero
const typedWords = ["cepat", "responsif", "modern", "bermanfaat"];

// ============================================================
//  Render proyek
// ============================================================
const grid = document.getElementById("projectsGrid");

function renderProjects() {
  grid.innerHTML = projects
    .map(
      (p) => `
      <article class="project reveal" data-category="${p.category}">
        <div class="project-thumb" style="background: linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})">
          <span>${p.emoji}</span>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
          <div class="project-links">
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Demo ↗</a>` : ""}
            ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">Kode ↗</a>` : ""}
          </div>
        </div>
      </article>`
    )
    .join("");
}
renderProjects();

// Filter proyek
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const f = btn.dataset.filter;
  grid.querySelectorAll(".project").forEach((card) => {
    card.classList.toggle("hidden", f !== "all" && card.dataset.category !== f);
  });
});

// ============================================================
//  Tema terang / gelap
// ============================================================
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.dataset.theme = savedTheme;
else if (window.matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// ============================================================
//  Navbar: menu mobile, efek scroll, link aktif
// ============================================================
const nav = document.getElementById("nav");
const navLinks = document.getElementById("navLinks");
const toTop = document.getElementById("toTop");

document.getElementById("menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") navLinks.classList.remove("open");
});

const sections = [...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 600);

  let current = "";
  sections.forEach((s) => {
    if (y >= s.offsetTop - 120) current = s.id;
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

// ============================================================
//  Animasi reveal & counter
// ============================================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll("[data-count]").forEach(animateCount);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

function animateCount(el) {
  const target = +el.dataset.count;
  const duration = 1500;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ============================================================
//  Efek mengetik
// ============================================================
const typedEl = document.getElementById("typed");
let wordIndex = 0, charIndex = typedWords[0].length, deleting = true;

function typeLoop() {
  const word = typedWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  typedEl.textContent = word.slice(0, charIndex);

  let delay = deleting ? 60 : 110;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1800; }
  else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % typedWords.length;
    delay = 300;
  }
  setTimeout(typeLoop, delay);
}
setTimeout(typeLoop, 1800);

// ============================================================
//  Form kontak (demo — sambungkan ke Formspree/EmailJS untuk produksi)
// ============================================================
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const note = document.getElementById("formNote");
  note.textContent = "Terima kasih! Pesan Anda sudah terkirim. 🎉";
  e.target.reset();
  setTimeout(() => (note.textContent = ""), 4000);
});

document.getElementById("year").textContent = new Date().getFullYear();
