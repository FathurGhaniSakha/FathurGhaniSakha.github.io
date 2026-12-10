// ============================================================
//  PENGATURAN — ubah bagian ini
// ============================================================

// Email tujuan form kontak. Form akan membuka aplikasi email pengunjung.
const CONTACT_EMAIL = "fathurghanisakha@gmail.com";

// Data proyek. category: "web" | "mobile" | "design". Isi demo/repo dengan URL, atau null.
const projects = [
  {
    title: "Website FORSIKA FP UB",
    description:
      "Website Forum Studi Islam Insan Kamil, Fakultas Pertanian Universitas Brawijaya. Berisi berita dengan kategori, pencarian, dan komentar, agenda kegiatan, prestasi, info penyewaan barang, serta profil dan struktur kabinet. Pengurus mengelola semua konten lewat dashboard admin.",
    category: "web",
    tags: ["Laravel 12", "Blade", "Tailwind CSS", "Alpine.js", "TinyMCE"],
    demo: null, // forsika.ub.ac.id sedang tidak aktif (hosting kedaluwarsa). Isi lagi jika sudah aktif.
    repo: null,
  },
  {
    title: "Website PCI Quality",
    description: "Website perusahaan untuk PCI Quality, konsultan IT.",
    category: "web",
    tags: ["WordPress", "Elementor", "HTML", "JavaScript"],
    demo: "https://pci-quality.com",
    repo: null,
  },
];

const KIND = { web: "Aplikasi web", mobile: "Aplikasi mobile", design: "Desain UI/UX" };

// ============================================================
//  Hero: kode <h1> dirender menjadi judul
// ============================================================
const root = document.documentElement;
if (root.classList.contains("compile")) {
  const title = document.getElementById("heroTitle");
  const go = () => setTimeout(() => title.classList.add("rendered"), 1100);
  document.fonts ? document.fonts.ready.then(go) : go();
}

// ============================================================
//  Proyek
// ============================================================
const list = document.getElementById("projects");

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderProjects(filter) {
  const items = projects.filter((p) => filter === "all" || p.category === filter);
  if (!items.length) {
    list.innerHTML = `<li class="projects-empty">Belum ada proyek di kategori ini.</li>`;
    return;
  }
  list.innerHTML = items
    .map((p) => {
      const links = [
        p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Kunjungi situs<span class="sr"> ${esc(p.title)}</span></a>` : "",
        p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Lihat kode<span class="sr"> ${esc(p.title)}</span></a>` : "",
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
  themeBtn.setAttribute("aria-label", root.dataset.theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap");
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
      ? "Format email belum benar. Contoh: nama@domain.com"
      : "Lengkapi nama, email, dan pesan sebelum mengirim.";
    firstBad.focus();
    return;
  }
  if (!CONTACT_EMAIL) {
    note.textContent = "Form belum bisa dipakai: alamat email tujuan belum diatur.";
    return;
  }
  const d = new FormData(form);
  const subject = `Pesan dari ${d.get("name")}`;
  const body = `${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Aplikasi email Anda dibuka dengan pesan yang sudah terisi. Tinggal tekan kirim.";
});

document.getElementById("year").textContent = new Date().getFullYear();
