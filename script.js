// --- Week 10: Existing Greeting & Age Calculation ---
let userName = "Saimonai Shrestha";
let currentHour = new Date().getHours();

if (currentHour < 12) {
  console.log("Good morning, " + userName + "!");
} else if (currentHour < 18) {
  console.log("Good afternoon, " + userName + "!");
} else {
  console.log("Good evening, " + userName + "!");
}

let birthYear = 2006; // 20 years old in 2026
let age = 2026 - birthYear;
let daysLived = age * 365;

console.log("You have lived for approximately " + daysLived + " days!");

if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}

// --- Week 11: Dark Mode Toggle ---
const themeBtn = document.querySelector("#theme-toggle") || document.querySelector(".theme-toggle");

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    console.log("Dark mode toggled!");
  });
}

// --- Week 11: Hobby list rendered from an array ---
const hobbies = ['Photography', 'Hiking', 'Piano', 'Cooking'];
const listContainer = document.getElementById('hobby-list');

if (listContainer) {
  const ul = document.createElement('ul');
  for (let i = 0; i < hobbies.length; i++) {
    const li = document.createElement('li');
    li.textContent = hobbies[i];
    ul.appendChild(li);
  }
  listContainer.appendChild(ul);
}

// --- Optional extension: rotating hobby gallery ---
const galleryPhotos = [
  { url: 'photography.jpg', alt: 'A photographer holding a film camera', caption: 'Photography' },
  { url: 'hiking.jpg', alt: 'A hiker on a mountain trail', caption: 'Hiking' },
  { url: 'piano.jpg', alt: 'A musician playing a piano', caption: 'Piano' },
  { url: 'cooking.jpg', alt: 'People preparing food together', caption: 'Cooking' }
];
const galleryImage = document.getElementById('gallery-image');
const galleryCaption = document.getElementById('gallery-caption');
const nextPhotoButton = document.getElementById('next-photo');
let currentIndex = 0;

function showGalleryPhoto() {
  if (!galleryImage || !galleryCaption) return;
  galleryImage.src = galleryPhotos[currentIndex].url;
  galleryImage.alt = galleryPhotos[currentIndex].alt;
  galleryCaption.textContent = galleryPhotos[currentIndex].caption;
}

if (galleryImage && galleryCaption && nextPhotoButton) {
  showGalleryPhoto();
  nextPhotoButton.addEventListener('click', function () {
    currentIndex++;
    if (currentIndex >= galleryPhotos.length) {
      currentIndex = 0;
    }
    showGalleryPhoto();
  });
}