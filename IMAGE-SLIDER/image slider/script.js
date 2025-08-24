const mainImage = document.getElementById("mainImage");
const thumbnails = document.querySelectorAll(".thumbnail");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const caption = document.getElementById("caption");
const toggleBtn = document.getElementById("darkModeToggle");

let currentIndex = 0;

// Captions for each image
const captions = [
  "OFF",
  "ON",
  "OFF",
];

// Update main image & caption
function updateImage(index) {
  mainImage.src = thumbnails[index].src;
  caption.textContent = captions[index];

  thumbnails.forEach((thumb) => thumb.classList.remove("active"));
  thumbnails[index].classList.add("active");

  currentIndex = index;
}

// Thumbnail click event
thumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener("click", () => {
    updateImage(index);
  });
});

// Prev button
prevBtn.addEventListener("click", () => {
  let newIndex = currentIndex - 1;
  if (newIndex < 0) newIndex = thumbnails.length - 1;
  updateImage(newIndex);
});

// Next button
nextBtn.addEventListener("click", () => {
  let newIndex = (currentIndex + 1) % thumbnails.length;
  updateImage(newIndex);
});

// Initialize first image
updateImage(0);

// 🌙 Dark Mode Toggle
function updateToggleText() {
  if (document.body.classList.contains("light-mode")) {
    toggleBtn.textContent = "🌙 Dark Mode";
  } else {
    toggleBtn.textContent = "☀️ Light Mode";
  }
}

// ✅ Set initial text on page load
updateToggleText();

// ✅ Toggle button click event
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  updateToggleText();
});
