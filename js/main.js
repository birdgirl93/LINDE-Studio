// ========================================
// 01. HEADER AND FOOTER
// ========================================

const header = document.querySelector(".site-header");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const updateHeader = () => {
  if (!header) return;

  header.classList.toggle("scrolled", window.scrollY > 90);
};

updateHeader();

window.addEventListener("scroll", updateHeader, {
  passive: true
});


// ========================================
// 02. SCROLL REVEAL ANIMATIONS
// ========================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver((entries, obs) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  revealItems.forEach((item, index) => {

    item.style.transitionDelay =
      `${Math.min(index % 3, 2) * 90}ms`;

    observer.observe(item);

  });

} else {

  revealItems.forEach(item =>
    item.classList.add("is-visible")
  );

}


// ========================================
// 03. FULLSCREEN PROJECT IMAGE GALLERY
// ========================================

const lightbox = document.createElement("dialog");

lightbox.className = "lightbox";

lightbox.setAttribute(
  "aria-label",
  "Project image gallery"
);

lightbox.innerHTML = `

  <button type="button"
          class="lightbox-close"
          aria-label="Close gallery">×</button>

  <button type="button"
          class="lightbox-prev"
          aria-label="Previous image">‹</button>

  <img alt="">

  <button type="button"
          class="lightbox-next"
          aria-label="Next image">›</button>

  <div class="lightbox-counter"
       aria-live="polite"></div>

`;

document.body.appendChild(lightbox);


// ========================================
// 04. GALLERY ELEMENTS
// ========================================

const lightboxImage =
  lightbox.querySelector("img");

const lightboxClose =
  lightbox.querySelector(".lightbox-close");

const lightboxPrev =
  lightbox.querySelector(".lightbox-prev");

const lightboxNext =
  lightbox.querySelector(".lightbox-next");

const lightboxCounter =
  lightbox.querySelector(".lightbox-counter");

let galleryImages = [];
let currentImageIndex = 0;


// ========================================
// 05. DISPLAY CURRENT IMAGE
// ========================================

function showGalleryImage(index) {

  if (!galleryImages.length) return;

  currentImageIndex =
    (index + galleryImages.length) % galleryImages.length;

  const image = galleryImages[currentImageIndex];

  lightboxImage.src = image.currentSrc || image.src;

  lightboxImage.alt =
    image.alt || "Project photograph";

  lightboxCounter.textContent =
    `${currentImageIndex + 1} / ${galleryImages.length}`;

  lightboxPrev.hidden = galleryImages.length < 2;
  lightboxNext.hidden = galleryImages.length < 2;

}


// ========================================
// 06. OPEN PROJECT GALLERY
// ========================================

document.querySelectorAll(".project-image").forEach(project => {

  project.removeAttribute("aria-pressed");

const projectTitle = project
  .closest(".project")
  ?.querySelector(".project-caption h2")
  ?.textContent.trim();

project.setAttribute(
  "aria-label",
  `View photographs of ${projectTitle || "project"}`
);

  project.setAttribute("aria-haspopup", "dialog");

  project.addEventListener("click", event => {

    event.preventDefault();

    galleryImages = [

      project.querySelector(".image-primary"),

      ...project.querySelectorAll(".image-hover")

    ].filter(Boolean);

    if (!galleryImages.length) return;

    // Always open the primary image first

    showGalleryImage(0);

    lightbox.showModal();

    document.body.classList.add("lightbox-open");

  });

});


// ========================================
// 07. PREVIOUS AND NEXT IMAGE BUTTONS
// ========================================

lightboxPrev.addEventListener("click", () => {

  showGalleryImage(currentImageIndex - 1);

});

lightboxNext.addEventListener("click", () => {

  showGalleryImage(currentImageIndex + 1);

});


// ========================================
// 08. KEYBOARD NAVIGATION
// ========================================

lightbox.addEventListener("keydown", event => {

  if (event.key === "ArrowLeft") {

    event.preventDefault();

    showGalleryImage(currentImageIndex - 1);

  }

  if (event.key === "ArrowRight") {

    event.preventDefault();

    showGalleryImage(currentImageIndex + 1);

  }

});


// ========================================
// 09. CLOSE GALLERY
// ========================================

// Close using the X button

lightboxClose.addEventListener("click", () => {

  lightbox.close();

});


// Close by clicking outside the photograph

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {

    lightbox.close();

  }

});


// Restore page scrolling when gallery closes

lightbox.addEventListener("close", () => {

  document.body.classList.remove("lightbox-open");

});