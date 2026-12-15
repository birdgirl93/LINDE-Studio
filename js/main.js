const header = document.querySelector(".site-header");
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 90);
};
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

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
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

document.querySelectorAll(".project-image").forEach(button => button.addEventListener("click", () => button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true")));

// FULLSCREEN IMAGE LIGHTBOX

const lightbox = document.createElement("dialog");

lightbox.className = "lightbox";
lightbox.setAttribute("aria-label", "Enlarged project image");

lightbox.innerHTML = `
  <button class="lightbox-close"
          aria-label="Close image">×</button>
  <img src="" alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const lightboxClose = lightbox.querySelector(".lightbox-close");

document.querySelectorAll(".project-image").forEach(project => {

  project.addEventListener("click", event => {

    event.preventDefault();

    const primary = project.querySelector(".image-primary");
    const hover = project.querySelector(".image-hover");

    // Enlarge whichever image is currently visible
    const activeImage =
      hover && parseFloat(getComputedStyle(hover).opacity) > 0.5
        ? hover
        : primary;

    if (!activeImage) return;

    lightboxImage.src = activeImage.currentSrc || activeImage.src;
    lightboxImage.alt = activeImage.alt || primary?.alt || "Project image";

    lightbox.showModal();
    document.body.classList.add("lightbox-open");

  });

});

// Close using the X button
lightboxClose.addEventListener("click", () => {
  lightbox.close();
});

// Close by clicking outside the image
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

// Restore scrolling when closed, including via Escape
lightbox.addEventListener("close", () => {
  document.body.classList.remove("lightbox-open");
});