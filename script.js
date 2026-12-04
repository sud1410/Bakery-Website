const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#site-menu");

if (menuButton && menu) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menu.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    menu.classList.toggle("is-open", !isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealTargets = document.querySelectorAll("main section");

const backToTop = document.querySelector(".footer-top");

if (backToTop) {
  const updateBackToTopVisibility = () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 240);
  };

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();
}

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  revealTargets.forEach((target) => {
    target.classList.add("scroll-reveal");
  });
  document.documentElement.classList.add("reveal-ready");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealTargets.forEach((target) => revealObserver.observe(target));
}

const productDialog = document.querySelector("#product-dialog");

if (productDialog) {
  const productImage = productDialog.querySelector(".dialog-image");
  const productCategory = productDialog.querySelector(".dialog-category");
  const productTitle = productDialog.querySelector("#product-dialog-title");
  const productDescription = productDialog.querySelector(".dialog-description");
  const productPrice = productDialog.querySelector(".dialog-price");

  document.querySelectorAll(".quick-view-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      const product = button.closest(".menu-product");
      const image = product.querySelector("img");
      productImage.src = image.src;
      productImage.alt = image.alt;
      productCategory.textContent = product.querySelector(".eyebrow").textContent;
      productTitle.textContent = product.querySelector("h3").textContent;
      productDescription.textContent = product.querySelector("div > p:not(.eyebrow)").textContent;
      productPrice.textContent = product.querySelector(".product-price").textContent;
      productDialog.showModal();
    });
  });
}

const lightbox = document.querySelector("#gallery-lightbox");

if (lightbox) {
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");

  document.querySelectorAll(".lightbox-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      const figure = button.closest("figure");
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = `${image.alt} · ${figure.querySelector("figcaption").textContent}`;
      lightbox.showModal();
    });
  });
}

document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
  }
});

const welcomeNote = document.querySelector("#welcome-note");

if (welcomeNote) {
  const welcomeTrigger = document.querySelector(".floating-instagram");
  const welcomeClose = welcomeNote.querySelector(".welcome-close");
  const closeWelcomeNote = (returnFocus = false) => {
    welcomeNote.hidden = true;
    welcomeTrigger.setAttribute("aria-expanded", "false");
    if (returnFocus) welcomeTrigger.focus();
  };
  const openWelcomeNote = () => {
    welcomeNote.hidden = false;
    welcomeTrigger.setAttribute("aria-expanded", "true");
    welcomeClose.focus();
  };

  welcomeTrigger.addEventListener("click", () => {
    if (welcomeNote.hidden) openWelcomeNote();
    else closeWelcomeNote(true);
  });

  welcomeClose.addEventListener("click", () => {
    closeWelcomeNote(true);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !welcomeNote.hidden) {
      closeWelcomeNote(true);
    }
  });
}
