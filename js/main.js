// DOM Selections
const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const infoBtn = document.getElementById("infoBtn");
const infoModal = document.getElementById("infoModal");
const closeModal = document.getElementById("closeModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const linkInput = document.getElementById("linkInput");
const clearInput = document.getElementById("clearInput");
const detectorFeedback = document.getElementById("detectorFeedback");
const feedbackText = document.getElementById("feedbackText");
const shareBtn = document.getElementById("shareBtn");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");

// Cards Elements
const ytCard = document.getElementById("ytCard");
const ttCard = document.getElementById("ttCard");
const igCard = document.getElementById("igCard");

// Theme Toggle Logic
// Check user preferences or previous choice
if (
  localStorage.getItem("theme") === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

themeToggle.addEventListener("click", () => {
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
});

// Toast Notification System
function showToast(message, isSuccess = true) {
  toastMsg.innerText = message;
  toast.style.opacity = "1";
  toast.style.transform = "translate(-50%, -10px) scale(1)";

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translate(-50%, 0) scale(0.9)";
  }, 3000);
}

// Share Feature (Using standards-compliant fallback clipboard copier)
shareBtn.addEventListener("click", () => {
  const profileUrl =
    "https://www.instagram.com/raynaramdhannn?igsh=MXJkdjhsbTlwNXdzcw==";

  // Temporary Textarea for Clipboard Copying
  const tempInput = document.createElement("textarea");
  tempInput.value = profileUrl;
  document.body.appendChild(tempInput);
  tempInput.select();
  tempInput.setSelectionRange(0, 99999); // For mobile devices

  try {
    document.execCommand("copy");
    showToast("Link profil berhasil disalin ke clipboard!");
  } catch (err) {
    showToast("Gagal menyalin link secara otomatis.", false);
  }

  document.body.removeChild(tempInput);
});

// Modal Controls
function openModal() {
  infoModal.classList.remove("opacity-0", "pointer-events-none");
  const box = infoModal.querySelector("div");
  box.classList.remove("scale-95");
  box.classList.add("scale-100");
}

function closeModalBox() {
  infoModal.classList.add("opacity-0", "pointer-events-none");
  const box = infoModal.querySelector("div");
  box.classList.remove("scale-100");
  box.classList.add("scale-95");
}

infoBtn.addEventListener("click", openModal);
closeModal.addEventListener("click", closeModalBox);
closeModalBtn.addEventListener("click", closeModalBox);

// Close modal if user clicks outside of content box
infoModal.addEventListener("click", (e) => {
  if (e.target === infoModal) closeModalBox();
});

// Smart Link Detector System
linkInput.addEventListener("input", (e) => {
  const urlVal = e.target.value.trim();

  if (urlVal.length > 0) {
    clearInput.classList.remove("hidden");
    detectorFeedback.classList.remove("hidden");
    detectPlatform(urlVal);
  } else {
    resetDetector();
  }
});

clearInput.addEventListener("click", () => {
  linkInput.value = "";
  resetDetector();
});

function resetDetector() {
  clearInput.classList.add("hidden");
  detectorFeedback.classList.add("hidden");

  // Remove highlighting borders from all cards
  [ytCard, ttCard, igCard].forEach((card) => {
    card.classList.remove(
      "border-red-500",
      "border-cyan-500",
      "border-pink-500",
      "ring-2",
      "ring-red-500/20",
      "ring-cyan-500/20",
      "ring-pink-500/20",
      "scale-[1.02]",
    );
    card.classList.add("border-slate-200/60", "dark:border-slate-700/50");
  });
}

function detectPlatform(url) {
  // Regex patterns
  const ytRegex = /(youtube\.com|youtu\.be|youtube-nocookie\.com)/i;
  const ttRegex = /(tiktok\.com)/i;
  const igRegex = /(instagram\.com)/i;

  // Reset Card States first
  resetDetector();
  clearInput.classList.remove("hidden");
  detectorFeedback.classList.remove("hidden");

  if (ytRegex.test(url)) {
    feedbackText.innerText =
      "Deteksi: Link YouTube ditemukan! Gunakan tombol merah di bawah.";
    highlightCard(ytCard, "red");
  } else if (ttRegex.test(url)) {
    feedbackText.innerText =
      "Deteksi: Link TikTok ditemukan! Gunakan tombol hitam di bawah.";
    highlightCard(ttCard, "cyan");
  } else if (igRegex.test(url)) {
    feedbackText.innerText =
      "Deteksi: Link Instagram ditemukan! Gunakan tombol gradasi di bawah.";
    highlightCard(igCard, "pink");
  } else {
    feedbackText.innerText =
      "Link dimasukkan, silakan pilih platform yang sesuai di bawah.";
  }
}

function highlightCard(cardElement, colorTheme) {
  cardElement.classList.remove(
    "border-slate-200/60",
    "dark:border-slate-700/50",
  );
  cardElement.classList.add("scale-[1.02]");

  if (colorTheme === "red") {
    cardElement.classList.add("border-red-500", "ring-2", "ring-red-500/20");
  } else if (colorTheme === "cyan") {
    cardElement.classList.add("border-cyan-500", "ring-2", "ring-cyan-500/20");
  } else if (colorTheme === "pink") {
    cardElement.classList.add("border-pink-500", "ring-2", "ring-pink-500/20");
  }

  // Scroll subtly to highlight cards on mobile if typing
  cardElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
