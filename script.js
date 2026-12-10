// Demonstration projects only; do not represent these concepts as client work.
const WORK_PROJECTS = [
  { name: "Bright Smile Dental", niche: "Demo · Dental practice", description: "A warm website concept for a dental practice, with an appointment booking experience.", url: "/demo/bright-smile-dental/", thumbnailScale: 0.25 },
  { name: "Peak Physio", niche: "Demo · Physiotherapy", description: "A confident website concept for a physiotherapy and wellness clinic.", url: "/demo/peak-physio/", thumbnailScale: 0.25 },
  { name: "Ironhouse Gym", niche: "Demo · Fitness", description: "A high-energy website concept for a strength training studio.", url: "/demo/ironhouse-gym/", thumbnailScale: 0.25 }
];

/*
 * Optional contact destinations. Empty values keep unconfigured links hidden.
 */
const SITE_CONFIG = {
  whatsappNumber: "",
  bookingUrl: "https://calendar.app.google/uX8H6k63UsRtKRHt8",
  contactEmail: "",
  facebookUrl: "",
  instagramUrl: ""
};

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#primary-menu");

function closeMenu() {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navMenu.classList.remove("is-open");
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navMenu.classList.toggle("is-open", !isOpen);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

const sections = Array.from(document.querySelectorAll("main section[id]"));
const sectionLinks = Array.from(document.querySelectorAll('.nav-menu a[href^="#"]'));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach((section) => navObserver.observe(section));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

document.querySelectorAll("[data-booking-link]").forEach((link) => {
  if (SITE_CONFIG.bookingUrl) {
    link.href = SITE_CONFIG.bookingUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else link.hidden = true;
});

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  if (SITE_CONFIG.whatsappNumber) {
    link.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else link.hidden = true;
});

document.querySelectorAll("[data-email-link]").forEach((link) => {
  if (SITE_CONFIG.contactEmail) {
    link.href = `mailto:${SITE_CONFIG.contactEmail}`;
    link.textContent = SITE_CONFIG.contactEmail;
  } else link.hidden = true;
});

document.querySelectorAll("[data-social-facebook]").forEach((link) => {
  if (SITE_CONFIG.facebookUrl) {
    link.href = SITE_CONFIG.facebookUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else link.hidden = true;
});

document.querySelectorAll("[data-social-instagram]").forEach((link) => {
  if (SITE_CONFIG.instagramUrl) {
    link.href = SITE_CONFIG.instagramUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else link.hidden = true;
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

document.querySelectorAll("[data-marketing-enquiry]").forEach((link) => {
  link.addEventListener("click", () => {
    const serviceField = contactForm?.elements.service_required;
    const detailsField = contactForm?.elements.project_details;
    if (serviceField) serviceField.value = "Marketing & social media management";
    if (detailsField) detailsField.value = `I'm interested in the ${link.dataset.marketingEnquiry} marketing package.`;
    if (contactForm && detailsField) detailsField.focus({ preventScroll: true });
  });
});

if (contactForm && formFeedback) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const requiredFields = [
    { input: contactForm.elements.name, error: contactForm.querySelector("#name-error") },
    { input: contactForm.elements.email, error: contactForm.querySelector("#email-error") },
    { input: contactForm.elements.phone, error: contactForm.querySelector("#phone-error") },
    { input: contactForm.elements.preferred_contact_method, error: contactForm.querySelector("#preferred-contact-error") },
    { input: contactForm.elements.service_required, error: contactForm.querySelector("#service-error") },
    { input: contactForm.elements.project_details, error: contactForm.querySelector("#details-error") }
  ];

  const validateField = ({ input, error }) => {
    let message = "";
    if (!input.value.trim()) message = "This field is required.";
    else if (input.type === "email" && !input.validity.valid) message = "Enter a valid email address.";
    else if (input.name === "phone") {
      const digitCount = input.value.replace(/\D/g, "").length;
      if (digitCount < 7 || digitCount > 15) message = "Enter a phone number with 7 to 15 digits.";
    }
    error.textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  requiredFields.forEach((field) => {
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
    });
    field.input.addEventListener("change", () => {
      if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;
    formFeedback.textContent = "";
    formFeedback.classList.remove("is-error");
    const isValid = requiredFields.map(validateField).every(Boolean);
    if (!isValid) {
      formFeedback.textContent = "Please check the highlighted fields and try again.";
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.dataset.originalText = submitButton.textContent;
    submitButton.textContent = "Sending enquiry…";
    const formData = new FormData(contactForm);

    fetch("https://api.web3forms.com/submit", { method: "POST", body: formData })
      .then(async (response) => {
        let result;
        try { result = await response.json(); } catch { result = null; }
        if (!response.ok || !result?.success) {
          throw new Error(result?.message || "We couldn’t send your enquiry right now.");
        }
        contactForm.reset();
        requiredFields.forEach(({ input, error }) => {
          error.textContent = "";
          input.removeAttribute("aria-invalid");
        });
        formFeedback.classList.remove("is-error");
        formFeedback.textContent = "Thanks, your enquiry has been sent. We’ll be in touch soon.";
      })
      .catch((error) => {
        formFeedback.classList.add("is-error");
        formFeedback.textContent = `${error.message} Your details are still here; please try again.`;
      })
      .finally(() => {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.textContent = submitButton.dataset.originalText || "Send enquiry";
      });
  });
}

const projectGrid = document.querySelector("#project-grid");
if (projectGrid) {
  WORK_PROJECTS.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const previewTitle = `${project.name} website thumbnail preview`;
    card.innerHTML = `
      <div class="project-thumbnail" data-scale="${project.thumbnailScale}">
        <iframe data-src="${project.url}" title="${previewTitle}" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>
      </div>
      <div class="project-content">
        <div class="project-meta"><span class="project-tag">${project.niche}</span><span class="card-label">DEMO ${String(index + 1).padStart(2, "0")}</span></div>
        <h2>${project.name}</h2><p>${project.description}</p>
        <div class="project-actions"><a class="button button-outline" href="${project.url}" target="_blank" rel="noopener">View live sample <span aria-hidden="true">↗</span></a><button class="button" type="button" data-open-preview="${index}">Quick preview</button></div>
      </div>`;
    projectGrid.append(card);
  });

  const thumbnailFrames = Array.from(projectGrid.querySelectorAll(".project-thumbnail iframe"));
  if ("IntersectionObserver" in window) {
    const thumbnailObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.src = entry.target.dataset.src;
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "120px" });
    thumbnailFrames.forEach((frame) => thumbnailObserver.observe(frame));
  } else {
    thumbnailFrames.forEach((frame) => { frame.src = frame.dataset.src; });
  }

  const fitThumbnails = () => {
    projectGrid.querySelectorAll(".project-thumbnail").forEach((thumbnail) => {
      const scale = Number(thumbnail.dataset.scale) * (thumbnail.clientWidth / 360);
      const frame = thumbnail.querySelector("iframe");
      frame.style.transform = `scale(${scale})`;
    });
  };
  fitThumbnails();
  window.addEventListener("resize", fitThumbnails);

  const modal = document.querySelector("#preview-modal");
  const previewFrame = document.querySelector("#preview-frame");
  const previewStage = document.querySelector("#preview-stage");
  const closeButton = modal.querySelector(".preview-close");
  let opener = null;

  const closePreview = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-preview");
    previewFrame.removeAttribute("src");
    if (opener) opener.focus();
  };

  projectGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-preview]");
    if (!button) return;
    opener = button;
    const project = WORK_PROJECTS[Number(button.dataset.openPreview)];
    modal.querySelector("#preview-title").textContent = `${project.name} — Quick preview`;
    previewFrame.title = `${project.name} website preview`;
    previewFrame.src = project.url;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-preview");
    closeButton.focus();
  });

  closeButton.addEventListener("click", closePreview);
  modal.addEventListener("click", (event) => { if (event.target === modal) closePreview(); });
  modal.querySelectorAll("[data-preview-size]").forEach((button) => {
    button.addEventListener("click", () => {
      const mobile = button.dataset.previewSize === "mobile";
      previewStage.classList.toggle("is-mobile", mobile);
      modal.querySelectorAll("[data-preview-size]").forEach((sizeButton) => {
        const selected = sizeButton === button;
        sizeButton.classList.toggle("is-active", selected);
        sizeButton.setAttribute("aria-pressed", String(selected));
      });
    });
  });
  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") { event.preventDefault(); closePreview(); return; }
    if (event.key !== "Tab") return;
    const focusable = Array.from(modal.querySelectorAll("button:not([disabled]), a[href], iframe"));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  });
}
