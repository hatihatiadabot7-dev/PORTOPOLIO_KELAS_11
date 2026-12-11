/* ========= DATA (edit konten di sini) ========= */
const menu = [
  ["beranda", "Beranda"],
  ["tentang", "Tentang"],
  ["skills", "Skills"],
  ["project", "Project"],
  ["karya", "Karya"],
  ["galeri", "Galeri"],
  ["kontak", "Kontak"],
];

const roles = ["pelajar SMA", "pembelajar web", "penuntut ilmu"];

const socials = [
  ["fa-instagram", "https://www.instagram.com/aisyarkaan.a/", "Instagram"],
  ["fa-youtube-play", "http://www.youtube.com/@aisyarkaanabdurrahman", "YouTube"],
  ["fa-github", "https://github.com/hatihatiadabot7-dev", "GitHub"],
  ["fa-whatsapp", "https://wa.me/6285817291121", "WhatsApp"],
  ["fa-telegram", "https://t.me/aisyarkaan", "Telegram"],
];

const contacts = [
  ["fa-whatsapp", "https://wa.me/6285817291121", "WhatsApp"],
  ["fa-instagram", "https://www.instagram.com/a.aark_/", "Instagram"],
];

const skillCards = [
  { img: "https://i.pinimg.com/originals/4d/fa/65/4dfa65c5851469a66bd0bacf62b08e24.jpg", title: "Bahasa Arab", text: "Punya dasar untuk berbicara bahasa Arab.", url: "https://id.wikipedia.org/wiki/Bahasa_Arab" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIBel9p-WfA65D30zN3ppQBwG3Op6qCbUeFQ&s", title: "Futsal", text: "Hobi yang sering saya mainkan.", url: "https://id.wikipedia.org/wiki/Futsal" },
  { img: "https://muhammad-hamka.vercel.app/images/html.png.png", title: "HTML 5", text: "Dasarnya masih sedikit, tapi sudah bisa membuat website.", url: "https://id.wikipedia.org/wiki/HTML" },
];

const skillBars = [
  ["Bahasa Arab", 87],
  ["Futsal", 87],
  ["Diniyyah", 70],
  ["IT", 30],
];

const projects = [["Perpustakaan", "Website perpustakaan yang dijalankan di PythonAnywhere.", "https://aisyarkaanabdurrahman.pythonanywhere.com/", "Buka website", "fa-globe"]];

const works = [["Belajar bahasa Inggris.", "https://drive.google.com/drive/folders/1X8BDMzZ8CD1obRfFGxb6r7XWmXu5x45E?usp=drive_link", "Google Drive", "fa-folder-open-o"]];

// 12 foto = 3 baris x 4 kolom di layar besar
const gallery = [
  { img: "mio.jpg", caption: "Motor Mio", tag: "Kendaraan" },
  { img: "ganteng.jpg", caption: "Berkelas", tag: "Potret" },
  { img: "jogging.jpg", caption: "Jogging", tag: "Olahraga" },
  { img: "kucing.jpg", caption: "Kucing", tag: "Momen" },
  { img: "miror.jpg", caption: "Miror", tag: "Gaya" },
  { img: "puncak.jpg", caption: "Muncak", tag: "Perjalanan" },
  { img: "futsal.jpg", caption: "Halaqah & Kajian", tag: "Kegiatan" },
  { img: "mondok.jpg", caption: "Belajar", tag: "Mondok" },
  { img: "berjaket.jpg", caption: "Orang dingin", tag: "Gaya" },
  { img: "vario.jpg", caption: "Vario Malam Hari", tag: "Malam" },
  { img: "motor.jpg", caption: "Night Ride", tag: "Riding" },
  { img: "gojek.jpg", caption: "Tukang Gojek", tag: "Seru-seruan" },
];

/* ========= CLASS TAILWIND BERULANG ========= */
const card = "rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400";
const btn = "inline-flex items-center gap-2 self-start rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-600 dark:bg-white dark:text-slate-900 dark:hover:bg-cyan-300";
const iconBtn = "grid size-11 place-items-center rounded-full border border-slate-300 text-slate-700 hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400";
const heading = "text-lg font-bold text-slate-900 dark:text-white";

const $ = (id) => document.getElementById(id);
// render() aman: kalau elemen atau datanya tidak ada, dilewati (tidak bikin JS berhenti)
const render = (id, items, fn) => {
  const el = $(id);
  if (!el || !items) return;
  el.innerHTML = items.map(fn).join("");
};

/* ========= RENDER ========= */
render("nav-desktop", menu, ([id, label]) => `<li><a href="#${id}" data-nav="${id}" class="rounded-full px-3 py-1.5 hover:text-cyan-600 dark:hover:text-cyan-400">${label}</a></li>`);
render("nav-mobile", menu, ([id, label]) => `<li><a href="#${id}" class="block rounded-2xl px-4 py-3 font-medium hover:bg-slate-100 dark:hover:bg-slate-800">${label}</a></li>`);
render("footer-nav", menu, ([id, label]) => `<li><a href="#${id}" class="transition hover:text-cyan-600 dark:hover:text-cyan-400">${label}</a></li>`);

const iconLink = ([icon, url, label]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${label}" class="${iconBtn}"><i class="fa ${icon}"></i></a>`;
render("socials", socials, iconLink);
render("footer-socials", socials, iconLink);

render(
  "contact-links",
  contacts,
  ([icon, url, label]) => `<a href="${url}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-300"><i class="fa ${icon}"></i>${label}</a>`,
);

render(
  "stats",
  [
    ["Kelas 11", "SMA"],
    [works.length, "Karya"],
    [projects.length, "Project"],
  ],
  ([n, label]) => `<div class="${card.replace("hover:-translate-y-1", "")} p-4 text-center"><p class="text-2xl font-extrabold text-slate-900 dark:text-white">${n}</p><p class="text-sm">${label}</p></div>`,
);

render(
  "skill-cards",
  skillCards,
  (s) => `
  <div data-reveal class="${card}">
    <img src="${s.img}" alt="${s.title}" class="size-14 rounded-xl object-cover" />
    <h3 class="${heading} mt-4">${s.title}</h3>
    <p class="mt-1 text-sm">${s.text}</p>
    <a href="${s.url}" target="_blank" rel="noopener" class="mt-4 inline-block text-sm font-semibold text-cyan-700 hover:underline dark:text-cyan-400">Pelajari</a>
  </div>`,
);

render(
  "skill-bars",
  skillBars,
  ([name, pct]) => `
  <div data-reveal>
    <div class="flex justify-between text-sm font-semibold"><span class="text-slate-900 dark:text-white">${name}</span><span>${pct}%</span></div>
    <div class="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-800"><div data-bar="${pct}" class="h-full w-0 rounded-full bg-cyan-500 transition-all duration-1000"></div></div>
  </div>`,
);

render(
  "project-list",
  projects,
  ([name, text, url, label, icon]) => `
  <div data-reveal class="${card} flex flex-col gap-4">
    <span class="grid size-12 place-items-center rounded-xl bg-cyan-500/10 text-xl text-cyan-600 dark:text-cyan-400"><i class="fa ${icon}"></i></span>
    <h3 class="${heading}">${name}</h3>
    <p class="flex-1 text-sm">${text}</p>
    <a href="${url}" target="_blank" rel="noopener" class="${btn}">${label}</a>
  </div>`,
);

render(
  "karya-list",
  works,
  ([text, url, label, icon]) => `
  <div data-reveal class="${card} flex flex-col justify-between gap-5">
    <p class="text-sm leading-relaxed">${text}</p>
    <a href="${url}" target="_blank" rel="noopener" class="${btn}"><i class="fa ${icon}"></i>${label}</a>
  </div>`,
);

render(
  "gallery-list",
  gallery,
  (item, idx) => `
  <button type="button" data-reveal data-gallery-index="${idx}" class="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left transition duration-300 hover:-translate-y-1 hover:border-cyan-500 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400">
    <img src="${item.img}" alt="${item.caption}" class="size-full object-cover transition duration-500 group-hover:scale-105" />
    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent opacity-85 transition duration-300 group-hover:opacity-100"></div>
    <div class="absolute inset-x-0 bottom-0 p-4">
      <span class="inline-block rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300 backdrop-blur-sm">${item.tag || "Galeri"}</span>
      <p class="mt-1.5 text-sm font-bold text-white transition duration-300 group-hover:translate-x-0.5">${item.caption}</p>
    </div>
  </button>`,
);

$("year").textContent = new Date().getFullYear();

/* ========= LIGHTBOX GALERI ========= */
const lightbox = $("lightbox");
const lightboxImg = $("lightbox-img");
const lightboxTitle = $("lightbox-title");
const lightboxTag = $("lightbox-tag");
const lightboxCounter = $("lightbox-counter");
let activePhotoIndex = 0;

function updateLightbox(index) {
  if (!gallery.length) return;
  activePhotoIndex = (index + gallery.length) % gallery.length;
  const item = gallery[activePhotoIndex];
  lightboxImg.src = item.img;
  lightboxImg.alt = item.caption;
  lightboxTitle.textContent = item.caption;
  lightboxTag.textContent = item.tag || "Galeri";
  lightboxCounter.textContent = `${activePhotoIndex + 1} / ${gallery.length}`;
}

function openLightbox(index) {
  if (!lightbox || !gallery.length) return;
  updateLightbox(index);
  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex");
  document.body.classList.add("overflow-hidden");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

$("gallery-list")?.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-gallery-index]");
  if (!trigger) return;
  openLightbox(Number(trigger.dataset.galleryIndex));
});

$("lightbox-close")?.addEventListener("click", closeLightbox);
$("lightbox-prev")?.addEventListener("click", () => updateLightbox(activePhotoIndex - 1));
$("lightbox-next")?.addEventListener("click", () => updateLightbox(activePhotoIndex + 1));

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox || lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") updateLightbox(activePhotoIndex - 1);
  else if (e.key === "ArrowRight") updateLightbox(activePhotoIndex + 1);
});

/* ========= TEMA GELAP / TERANG ========= */
const root = document.documentElement;
function setTheme(dark) {
  root.classList.toggle("dark", dark);
  $("theme-icon").textContent = dark ? "☀️" : "🌙";
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {}
}
let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch (e) {}
setTheme(saved ? saved === "dark" : true); // default: mode malam
$("theme-btn").addEventListener("click", () => setTheme(!root.classList.contains("dark")));

/* ========= MENU MOBILE ========= */
const mobileMenu = $("nav-mobile");
const toggleMenu = (show) => {
  mobileMenu.classList.toggle("hidden", !show);
  mobileMenu.classList.toggle("flex", show);
};
$("menu-btn").addEventListener("click", () => toggleMenu(mobileMenu.classList.contains("hidden")));

/* ========= SCROLL HALUS (Lenis, dengan cadangan bawaan browser) ========= */
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9 });
  const raf = (t) => {
    lenis.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    toggleMenu(false);
    if (lenis) lenis.scrollTo(target, { offset: -70, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });
});

/* ========= PROGRESS BAR ========= */
window.addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.width = `${(scrollY / max) * 100}%`;
  },
  { passive: true },
);

/* ========= MENU AKTIF SESUAI SECTION ========= */
const navLinks = document.querySelectorAll("[data-nav]");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((l) => {
        const on = l.dataset.nav === entry.target.id;
        l.classList.toggle("bg-slate-100", on);
        l.classList.toggle("dark:bg-slate-800", on);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
// aman: section yang tidak ada di HTML dilewati
menu.forEach(([id]) => {
  const s = $(id);
  if (s) sectionObserver.observe(s);
});

/* ========= ANIMASI MUNCUL + BAR SKILL ========= */
const hidden = ["opacity-0", "translate-y-8"];
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.remove(...hidden);
      el.querySelectorAll("[data-bar]").forEach((b) => (b.style.width = `${b.dataset.bar}%`));
      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.15 },
);

document.querySelectorAll("[data-reveal]").forEach((el, i) => {
  if (reduced) {
    el.querySelectorAll("[data-bar]").forEach((b) => (b.style.width = `${b.dataset.bar}%`));
    return;
  }
  el.classList.add(...hidden, "transition-all", "duration-700");
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

/* ========= EFEK KETIK DI HERO ========= */
const typed = $("typed");
if (reduced) typed.textContent = roles[0];
else {
  let r = 0,
    c = 0,
    deleting = false;
  const tick = () => {
    const word = roles[r];
    c += deleting ? -1 : 1;
    typed.textContent = word.slice(0, c);
    let delay = deleting ? 50 : 100;
    if (!deleting && c === word.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && c === 0) {
      deleting = false;
      r = (r + 1) % roles.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };
  tick();
}

/* ========= EFEK MIRING FOTO (ikut mouse / sentuhan jari) ========= */
if (!reduced) {
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const max = 14; // makin besar, makin miring
    el.style.willChange = "transform";

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = "transform 120ms ease-out";
      el.style.transform = `perspective(900px) rotateY(${x * max * 2}deg) rotateX(${-y * max * 2}deg) scale(1.04)`;
    };
    const reset = () => {
      el.style.transition = "transform 700ms cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale(1)";
    };

    el.addEventListener("pointerdown", move);
    el.addEventListener("pointermove", move);
    ["pointerleave", "pointerup", "pointercancel"].forEach((ev) => el.addEventListener(ev, reset));
  });
}
