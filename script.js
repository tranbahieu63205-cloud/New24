"use strict";

document.documentElement.classList.add("js");

const CONFIG = {
  name: "Trần Bá Hiếu",
  role: "Student & Developer",
  bio: "Yêu thích lập trình và thiết kế website.",
  socials: [
    { label: "Facebook", caption: "Kết nối nhanh", href: "https://www.facebook.com/HjeuDepZaiii", icon: "facebook" },
    { label: "TikTok", caption: "Xem video", href: "https://www.tiktok.com/@hieudepzaii_63", icon: "tiktok" },
    { label: "Telegram", caption: "Nhắn trực tiếp", href: "https://t.me/HjeuDepZaii63", icon: "telegram" },
    { label: "Instagram", caption: "Hình ảnh cá nhân", href: "https://www.instagram.com/hjeudepzaiii", icon: "instagram" }
  ],
  gallery: [
    { src: "gallery-1.jpg", title: "Album 01", caption: "Ảnh đầu tiên trong album." },
    { src: "gallery-2.jpg", title: "Album 02", caption: "Ảnh thứ hai trong album." },
    { src: "gallery-3.jpg", title: "Album 03", caption: "Ảnh thứ ba trong album." },
    { src: "gallery-4.jpg", title: "Album 04", caption: "Ảnh thứ tư trong album." }
  ],
  music: {
    title: "China Pipa x Gong Xi Thazh",
    artist: "Trần Bá Hiếu",
    file: "music.mp3",
    cover: "albums.jpg"
  },
  donate: {
    bank: "MB Bank",
    owner: "TRAN BA HIEU",
    account: "123456789990",
    content: "HieuDev",
    qr: "qr-bank.jpg"
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const body = document.body;
const html = document.documentElement;
const loader = $("#loader");
const topbar = $("#topbar");
const menuButton = $("#menuButton");
const nav = $("#siteNav");
const year = $("#year");
const toast = $("#toast");
const backToTop = $("#backToTop");

const heroName = $("#heroName");
const heroRole = $(".hero .eyebrow");
const heroBio = $(".hero-desc");
const heroCopyButton = $("#heroCopyButton");

const socialGrid = $("#socialGrid");
const galleryGrid = $("#galleryGrid");
const lightbox = $("#lightbox");
const lightboxImage = $("#lightboxImage");
const lightboxCaption = $("#lightboxCaption");
const lightboxCounter = $("#lightboxCounter");
const lightboxClose = $("#lightboxClose");
const lightboxPrev = $("#lightboxPrev");
const lightboxNext = $("#lightboxNext");

const musicCover = $("#musicCover");
const trackTitle = $("#trackTitle");
const trackArtist = $("#trackArtist");
const audio = $("#audio");
const playBtn = $("#playBtn");
const loopBtn = $("#loopBtn");
const muteBtn = $("#muteBtn");
const progress = $("#progress");
const currentTime = $("#currentTime");
const duration = $("#duration");
const volume = $("#volume");

const bankOwner = $("#bankOwner");
const accountNumber = $("#accountNumber");
const copyAccount = $("#copyAccount");
const donateQR = $(".donate-qr img");

heroName.textContent = CONFIG.name;
heroRole.textContent = CONFIG.role;
heroBio.textContent = CONFIG.bio;
year.textContent = String(new Date().getFullYear());

donateQR.src = CONFIG.donate.qr;
bankOwner.textContent = CONFIG.donate.owner;
accountNumber.textContent = CONFIG.donate.account;
trackTitle.textContent = CONFIG.music.title;
trackArtist.textContent = CONFIG.music.artist;
musicCover.src = CONFIG.music.cover;
audio.src = CONFIG.music.file;
audio.load();

const storedVolume = localStorage.getItem("hievdev-volume");
audio.volume = storedVolume !== null ? Number(storedVolume) : 0.82;
volume.value = String(audio.volume);
audio.muted = audio.volume === 0;

renderSocials();
renderGallery();
preloadGallery();

function renderSocials() {
  socialGrid.innerHTML = CONFIG.socials.map((item) => `
    <a class="social-pill" href="${item.href}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}">
      <span class="social-icon"><svg class="ui-icon" aria-hidden="true"><use href="#icon-${item.icon}"></use></svg></span>
      <span class="social-copy"><strong>${item.label}</strong><small>${item.caption}</small></span>
    </a>
  `).join("");
}

function renderGallery() {
  galleryGrid.innerHTML = CONFIG.gallery.map((item, index) => `
    <button class="gallery-item reveal" type="button" data-index="${index}" aria-label="${item.title}">
      <img src="${item.src}" alt="${item.title}" loading="lazy" decoding="async">
      <span class="gallery-label"><strong>${item.title}</strong><small>${item.caption}</small></span>
    </button>
  `).join("");
}

function preloadGallery() {
  CONFIG.gallery.forEach((item) => {
    const img = new Image();
    img.src = item.src;
  });
}

let toastTimer = 0;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-show"), 2200);
}

async function copyToClipboard(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast(message);
  }
}

function formatTime(seconds) {
  if (!isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function syncPlayButton(playing) {
  playBtn.classList.toggle("is-playing", playing);
  playBtn.setAttribute("aria-label", playing ? "Tạm dừng nhạc" : "Phát nhạc");
}

let currentIndex = 0;
function openLightbox(index) {
  const item = CONFIG.gallery[index];
  if (!item) return;
  currentIndex = index;
  lightboxImage.src = item.src;
  lightboxImage.alt = item.title;
  lightboxCaption.textContent = item.caption;
  lightboxCounter.textContent = `${index + 1} / ${CONFIG.gallery.length}`;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}
function nextImage() { openLightbox((currentIndex + 1) % CONFIG.gallery.length); }
function prevImage() { openLightbox((currentIndex - 1 + CONFIG.gallery.length) % CONFIG.gallery.length); }

galleryGrid.addEventListener("click", (e) => {
  const button = e.target.closest(".gallery-item");
  if (!button) return;
  openLightbox(Number(button.dataset.index));
});
lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", prevImage);
lightboxNext.addEventListener("click", nextImage);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  const delta = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(delta) > 60) delta > 0 ? nextImage() : prevImage();
}, { passive: true });

document.addEventListener("keydown", (e) => {
  const activeTag = document.activeElement?.tagName;
  if (lightbox.classList.contains("is-open")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  }
  if (e.key === " " && !["INPUT", "TEXTAREA", "BUTTON"].includes(activeTag)) {
    e.preventDefault();
    togglePlay();
  }
});

heroCopyButton.addEventListener("click", () => copyToClipboard(CONFIG.donate.account, "Đã sao chép số tài khoản"));
copyAccount.addEventListener("click", () => copyToClipboard(CONFIG.donate.account, "Đã sao chép số tài khoản"));

function toggleMenu(forceClose = false) {
  const open = forceClose ? false : !nav.classList.contains("is-open");
  nav.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", (e) => { e.stopPropagation(); toggleMenu(); });
$$('#siteNav a').forEach((link) => link.addEventListener("click", () => {
  if (window.innerWidth <= 880) toggleMenu(true);
}));
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 880 && nav.classList.contains("is-open")) {
    if (!nav.contains(e.target) && !menuButton.contains(e.target)) toggleMenu(true);
  }
});

let scrollTicking = false;
function handleScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY || 0;
    topbar.classList.toggle("is-scrolled", y > 12);
    backToTop.classList.toggle("is-visible", y > 540);
    scrollTicking = false;
  });
}
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

function hideLoader() {
  if (!loader || loader.classList.contains("is-hidden")) return;
  loader.classList.add("is-hidden");
  window.setTimeout(() => loader.remove(), 500);
}
window.addEventListener("load", () => window.setTimeout(hideLoader, 420));
window.setTimeout(hideLoader, 2400);

function togglePlay() {
  if (audio.paused) {
    audio.play().catch(() => showToast("Trình duyệt đã chặn phát nhạc"));
  } else {
    audio.pause();
  }
}
playBtn.addEventListener("click", togglePlay);
loopBtn.addEventListener("click", () => {
  audio.loop = !audio.loop;
  loopBtn.classList.toggle("is-active", audio.loop);
  loopBtn.setAttribute("aria-pressed", String(audio.loop));
  showToast(audio.loop ? "Đã bật chế độ lặp" : "Đã tắt chế độ lặp");
});
muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteBtn.classList.toggle("is-active", audio.muted);
  muteBtn.setAttribute("aria-pressed", String(audio.muted));
  muteBtn.setAttribute("aria-label", audio.muted ? "Bật tiếng" : "Tắt tiếng");
  showToast(audio.muted ? "Đã tắt tiếng" : "Đã bật tiếng");
});

audio.addEventListener("play", () => syncPlayButton(true));
audio.addEventListener("pause", () => syncPlayButton(false));
audio.addEventListener("ended", () => syncPlayButton(false));
audio.addEventListener("loadedmetadata", () => { duration.textContent = formatTime(audio.duration); });
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  progress.value = String((audio.currentTime / audio.duration) * 100);
  currentTime.textContent = formatTime(audio.currentTime);
  duration.textContent = formatTime(audio.duration);
});
progress.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (Number(progress.value) / 100) * audio.duration;
});
volume.addEventListener("input", () => {
  audio.volume = Number(volume.value);
  audio.muted = audio.volume === 0;
  muteBtn.classList.toggle("is-active", audio.muted);
  muteBtn.setAttribute("aria-pressed", String(audio.muted));
  muteBtn.setAttribute("aria-label", audio.muted ? "Bật tiếng" : "Tắt tiếng");
  localStorage.setItem("hievdev-volume", String(audio.volume));
  if (audio.volume > 0) showToast("Đã lưu âm lượng");
});

syncPlayButton(false);
duration.textContent = "00:00";
currentTime.textContent = "00:00";

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revealObserver.observe(el));
