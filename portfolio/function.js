// When a certificate card is clicked, show that certificate in the pop-up
const certModal = document.getElementById("certModal");

certModal.addEventListener("show.bs.modal", function (event) {
  const card = event.relatedTarget;          // the card that was clicked
  const imagePath = card.getAttribute("data-img");
  document.getElementById("certModalImg").src = imagePath;
});// 1) Certificate / resume pop-up
// When a card or button with data-img is clicked, show that image in the pop-up
const certModal = document.getElementById("certModal");

certModal.addEventListener("show.bs.modal", function (event) {
  const card = event.relatedTarget;          // the card or button that was clicked
  const imagePath = card.getAttribute("data-img");
  document.getElementById("certModalImg").src = imagePath;
});

// 2) NEW: Project screenshots pop-up (slider)
// The clicked project image has data-title and data-images (list of images separated by commas)
const galleryModal = document.getElementById("galleryModal");

galleryModal.addEventListener("show.bs.modal", function (event) {
  const card = event.relatedTarget;
  const title = card.getAttribute("data-title");
  const images = card.getAttribute("data-images").split(",");

  document.getElementById("galleryTitle").textContent = title;

  const inner = document.getElementById("galleryInner");
  inner.innerHTML = "";                      // remove old slides

  images.forEach(function (src, index) {
    const slide = document.createElement("div");
    slide.className = "carousel-item" + (index === 0 ? " active" : "");

    const img = document.createElement("img");
    img.src = src.trim();
    img.alt = title + " screenshot " + (index + 1);

    slide.appendChild(img);
    inner.appendChild(slide);
  });
});
