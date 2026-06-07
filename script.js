/* ==================================================
   ZARI'S BEAUTY PARLOUR
   LUXURY WEBSITE JAVASCRIPT
================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initScrollProgress();
  initBackToTop();
  initMobileMenu();
  initSmoothScrolling();
  initRevealAnimations();
  initCounters();
  initFAQ();
  initTestimonials();
  initCursorGlow();
  initGalleryLightbox();
  initParallax();
});

/* ==================================================
   PRELOADER
================================================== */

function initPreloader() {
  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("preloader-hide");

      setTimeout(() => {
        preloader.style.display = "none";
      }, 1000);
    }, 1200);
  });
}

/* ==================================================
   SCROLL PROGRESS BAR
================================================== */

function initScrollProgress() {
  const progressBar = document.getElementById("progressBar");

  window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";
  });
}

/* ==================================================
   BACK TO TOP
================================================== */

function initBackToTop() {
  const button = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* ==================================================
   MOBILE MENU
================================================== */

function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");

  const mobileMenu = document.querySelector(".mobile-menu");

  const links = document.querySelectorAll(".mobile-menu a");

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");

    hamburger.classList.toggle("active");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });
}

/* ==================================================
   SMOOTH SCROLLING
================================================== */

function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      if (targetId === "#" || targetId.length < 2) return;

      const target = document.querySelector(targetId);

      if (!target) return;

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}

/* ==================================================
   REVEAL ANIMATIONS
================================================== */

function initRevealAnimations() {
  const elements = document.querySelectorAll(`
        .section,
        .service-card,
        .why-card,
        .trust-card,
        .offer-card,
        .ba-card,
        .testimonial-card,
        .faq-item
    `);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");

          entry.target.classList.add("active");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  elements.forEach((el) => {
    observer.observe(el);
  });
}

/* ==================================================
   ANIMATED COUNTERS
================================================== */

function initCounters() {
  const counters = document.querySelectorAll(".counter");

  const animateCounter = (counter) => {
    const target = parseFloat(counter.dataset.target);

    const duration = 2000;

    let start = 0;

    const increment = target / (duration / 16);

    function update() {
      start += increment;

      if (start < target) {
        if (target % 1 !== 0) {
          counter.innerText = start.toFixed(1);
        } else {
          counter.innerText = Math.floor(start);
        }

        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    }

    update();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  counters.forEach((counter) => {
    observer.observe(counter);
  });
}

/* ==================================================
   FAQ ACCORDION
================================================== */

function initFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      faqItems.forEach((i) => i.classList.remove("active"));

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

/* ==================================================
   TESTIMONIAL SLIDER
================================================== */

function initTestimonials() {
  const cards = document.querySelectorAll(".testimonial-card");

  if (!cards.length) return;

  let current = 0;

  function showSlide(index) {
    cards.forEach((card) => {
      card.classList.remove("active");
    });

    cards[index].classList.add("active");
  }

  setInterval(() => {
    current++;

    if (current >= cards.length) {
      current = 0;
    }

    showSlide(current);
  }, 5000);
}

/* ==================================================
   CURSOR GLOW
================================================== */

function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");

  if (!glow) return;

  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";
  });
}

/* ==================================================
   GALLERY LIGHTBOX
================================================== */

function initGalleryLightbox() {
  const images = document.querySelectorAll(".gallery-grid img");

  if (!images.length) return;

  const lightbox = document.createElement("div");

  lightbox.className = "lightbox";

  const image = document.createElement("img");

  const close = document.createElement("span");

  close.className = "lightbox-close";

  close.innerHTML = "&times;";

  lightbox.appendChild(image);
  lightbox.appendChild(close);

  document.body.appendChild(lightbox);

  images.forEach((img) => {
    img.addEventListener("click", () => {
      image.src = img.src;

      lightbox.classList.add("active");
    });
  });

  close.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
    }
  });
}

/* ==================================================
   PARALLAX EFFECT
================================================== */

function initParallax() {
  const shapes = document.querySelectorAll(".floating-shape");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    shapes.forEach((shape, index) => {
      const speed = (index + 1) * 0.15;

      shape.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });
}

/* ==================================================
   NAVBAR SCROLL EFFECT
================================================== */

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(13,13,13,.85)";

    navbar.style.backdropFilter = "blur(22px)";
  } else {
    navbar.style.background = "rgba(255,255,255,.08)";
  }
});

/* ==================================================
   HERO BUTTON RIPPLE
================================================== */

document.addEventListener("click", function (e) {
  const button = e.target.closest(".btn");

  if (!button) return;

  const ripple = document.createElement("span");

  ripple.classList.add("ripple");

  const rect = button.getBoundingClientRect();

  ripple.style.left = `${e.clientX - rect.left}px`;

  ripple.style.top = `${e.clientY - rect.top}px`;

  button.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
});

/* ==================================================
   LAZY IMAGE ENHANCEMENT
================================================== */

const lazyImages = document.querySelectorAll("img[loading='lazy']");

if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;

        img.classList.add("loaded");

        observer.unobserve(img);
      }
    });
  });

  lazyImages.forEach((img) => {
    imageObserver.observe(img);
  });
}

/* ==================================================
   CONTACT FORM
================================================== */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const button = this.querySelector("button");

    const originalText = button.innerHTML;

    button.innerHTML = "Sending...";

    button.disabled = true;

    setTimeout(() => {
      button.innerHTML = "Appointment Request Sent ✓";

      setTimeout(() => {
        button.innerHTML = originalText;

        button.disabled = false;

        contactForm.reset();
      }, 2500);
    }, 1200);
  });
}

/* ==================================================
   SECTION STAGGER ANIMATION
================================================== */

const staggerElements = document.querySelectorAll(
  ".service-card, .why-card, .offer-card",
);

staggerElements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 80}ms`;
});

/* ==================================================
   END OF SCRIPT
================================================== */
