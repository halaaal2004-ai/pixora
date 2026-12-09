// Pixora starter content. Replace the sample items and add your own file URLs.
const downloads = {
  planner: {
    title: "Daily Intention Planner",
    category: "PRINTABLES",
    description: "A simple printable page to help organize your day and set an intention.",
    preview: "image-planner",
    file: "" // Example: "downloads/daily-intention-planner.pdf"
  },
  wallpaper: {
    title: "Olive Garden Wallpaper",
    category: "WALLPAPERS",
    description: "A calm, nature-inspired wallpaper for your phone or desktop.",
    preview: "image-wallpaper",
    file: "" // Example: "downloads/olive-garden-wallpaper.jpg"
  },
  reflection: {
    title: "Daily Reflection Cards",
    category: "ISLAMIC",
    description: "A gentle set of reflection prompts. Add your own verified and properly licensed file.",
    preview: "image-reflection",
    file: "" // Example: "downloads/daily-reflection-cards.pdf"
  },
  social: {
    title: "Simple Social Media Kit",
    category: "TEMPLATES",
    description: "A minimal starter template pack for social media creators.",
    preview: "image-social",
    file: "" // Example: "downloads/simple-social-kit.zip"
  }
};

const searchInput = document.getElementById("searchInput");
const cards = [...document.querySelectorAll(".product-card")];
const chips = [...document.querySelectorAll(".category-chip")];
const emptyState = document.getElementById("emptyState");
let activeCategory = "All";

function filterCards() {
  const term = searchInput.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === "All" || card.dataset.category === activeCategory;
    const matchesText = card.dataset.title.toLowerCase().includes(term) || card.dataset.category.toLowerCase().includes(term);
    card.hidden = !(matchesCategory && matchesText);
    if (!card.hidden) shown++;
  });
  emptyState.hidden = shown !== 0;
}
searchInput.addEventListener("input", filterCards);

chips.forEach(chip => chip.addEventListener("click", () => {
  activeCategory = chip.dataset.category;
  chips.forEach(item => item.classList.toggle("active", item === chip));
  filterCards();
}));

const dialog = document.getElementById("detailsDialog");
const dialogPreview = document.getElementById("dialogPreview");
const dialogTitle = document.getElementById("dialogTitle");
const dialogCategory = document.getElementById("dialogCategory");
const dialogDescription = document.getElementById("dialogDescription");
const downloadButton = document.getElementById("downloadButton");
const downloadHelp = document.getElementById("downloadHelp");
const toast = document.getElementById("toast");

document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
  const item = downloads[button.dataset.open];
  if (!item) return;
  dialogTitle.textContent = item.title;
  dialogCategory.textContent = item.category + " · FREE DOWNLOAD";
  dialogDescription.textContent = item.description;
  dialogPreview.innerHTML = "";
  const preview = document.createElement("div");
  preview.className = "product-image " + item.preview;
  preview.setAttribute("aria-hidden", "true");
  dialogPreview.appendChild(preview);
  if (item.file) {
    downloadButton.href = item.file;
    downloadButton.classList.remove("disabled");
    downloadHelp.textContent = "Your download is ready.";
    downloadButton.onclick = null;
  } else {
    downloadButton.href = "#";
    downloadHelp.textContent = "Demo card: add your real file path in downloads in script.js before publishing.";
    downloadButton.onclick = event => {
      event.preventDefault();
      toast.textContent = "This is a demo item. Add your file link in script.js to enable downloads.";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    };
  }
  dialog.showModal();
}));

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
