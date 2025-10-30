function chooseLanguage(lang) {
  const languageSelect = document.getElementById("languageSelect");
  const imageSection = document.getElementById("imageSection");
  const img1 = document.getElementById("img1");
  const img2 = document.getElementById("img2");

  // Define images for each language
  const images = {
    arm: ["images/arm1.jpg", "images/arm2.jpg"],
    rus: ["images/rus1.jpg", "images/rus2.jpg"],
    eng: ["images/eng1.jpg", "images/eng2.jpg"]
  };

  img1.src = images[lang][0];
  img2.src = images[lang][1];

  languageSelect.classList.add("hidden");
  imageSection.classList.remove("hidden");
}

function goBack() {
  document.getElementById("languageSelect").classList.remove("hidden");
  document.getElementById("imageSection").classList.add("hidden");
}

// Lightbox functions
function openImage(image) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");

  lightboxImage.src = image.src;
  lightbox.style.display = "flex";
  lightbox.classList.remove("hidden");
}

// Close only when clicking outside the image
document.getElementById("lightbox").addEventListener("click", function(event) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");

  // If the user clicks on the background (not the image), close
  if (event.target !== lightboxImage) {
    lightbox.classList.add("hidden");
    lightbox.style.display = "none";
  }
});
