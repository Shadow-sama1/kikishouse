const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const preloader = document.querySelector<HTMLElement>("[data-preloader]");
const minimumPreloadTime = 1200;
const startedAt = performance.now();

function hidePreloader() {
  if (!preloader) return;

  const elapsed = performance.now() - startedAt;
  window.setTimeout(
    () => {
      preloader.classList.add("is-hidden");
      preloader.setAttribute("aria-busy", "false");
      document.body.classList.remove("is-loading");
      window.setTimeout(() => preloader.remove(), reduceMotion ? 0 : 500);
    },
    Math.max(0, minimumPreloadTime - elapsed),
  );
}

document.body.classList.add("is-loading");
if (document.readyState === "complete") {
  hidePreloader();
} else {
  window.addEventListener("load", hidePreloader, { once: true });
}

const menuToggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const mobileMenu = document.querySelector<HTMLElement>("[data-mobile-menu]");
const menuLinks = [...document.querySelectorAll<HTMLElement>("[data-menu-link]")];
let previousFocus: HTMLElement | null = null;

function setMenu(open: boolean) {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenu.classList.toggle("is-open", open);
  menuToggle.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);

  if (open) {
    previousFocus = document.activeElement as HTMLElement;
    window.requestAnimationFrame(() => menuLinks[0]?.focus());
  } else if (previousFocus) {
    previousFocus.focus();
  }
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

menuLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    return;
  }

  if (event.key !== "Tab" || menuToggle?.getAttribute("aria-expanded") !== "true") {
    return;
  }

  const focusable = [...mobileMenu!.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )];
  const first = focusable[0];
  const last = focusable.at(-1);

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first?.focus();
  }
});

document.querySelectorAll<HTMLAnchorElement>("[data-logo-link]").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

const sectionLinks = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]")];
const sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;

    sectionLinks.forEach((link) => {
      const active = link.dataset.navLink === visible.target.id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  },
  { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.25, 0.5] },
);

sections.forEach((section) => sectionObserver.observe(section));

const filterButtons = [...document.querySelectorAll<HTMLButtonElement>("[data-filter]")];
const productCards = [...document.querySelectorAll<HTMLElement>("[data-category]")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    productCards.forEach((card) => {
      const visible = category === "All" || card.dataset.category === category;
      card.hidden = !visible;
    });
  });
});

const accordion = document.querySelector<HTMLElement>("[data-accordion]");
accordion?.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
    ".accordion__item button",
  );
  if (!button) return;

  const item = button.closest<HTMLElement>(".accordion__item");
  const panel = item?.querySelector<HTMLElement>(".accordion__panel");
  if (!item || !panel) return;

  const willOpen = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(willOpen));
  panel.hidden = !willOpen;
  item.classList.toggle("is-open", willOpen);
});

const slider = document.querySelector<HTMLElement>("[data-lookbook-slider]");
const slides = [...document.querySelectorAll<HTMLElement>("[data-slide]")];
let currentSlide = 0;

function showSlide(index: number) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
    slide.setAttribute("aria-hidden", String(slideIndex !== currentSlide));
  });
}

document.querySelector("[data-slider-prev]")?.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});
document.querySelector("[data-slider-next]")?.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});
slider?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
});
showSlide(0);

const contactForm = document.querySelector<HTMLFormElement>("[data-contact-form]");
const formStatus = document.querySelector<HTMLElement>("[data-form-status]");
const submitButton = document.querySelector<HTMLButtonElement>("[data-submit-button]");

function setFieldError(field: HTMLInputElement | HTMLTextAreaElement, message: string) {
  const error = document.querySelector<HTMLElement>(
    `[data-error-for="${field.name}"]`,
  );
  field.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
}

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const contact = String(data.get("contact") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const website = String(data.get("website") ?? "").trim();

  const fields = {
    name: form.elements.namedItem("name") as HTMLInputElement,
    contact: form.elements.namedItem("contact") as HTMLInputElement,
    message: form.elements.namedItem("message") as HTMLTextAreaElement,
  };

  setFieldError(fields.name, name.length >= 2 ? "" : "Enter your name.");
  setFieldError(
    fields.contact,
    contact.length >= 5 ? "" : "Enter a valid email or phone.",
  );
  setFieldError(
    fields.message,
    message.length >= 10 ? "" : "Tell us a little more (10 characters minimum).",
  );

  if (name.length < 2 || contact.length < 5 || message.length < 10) {
    formStatus!.textContent = "Please check the highlighted fields.";
    formStatus!.dataset.state = "error";
    return;
  }

  submitButton!.disabled = true;
  submitButton!.textContent = "Sending…";
  formStatus!.textContent = "";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, contact, message, website }),
    });
    const result = (await response.json()) as { message?: string };

    if (!response.ok) throw new Error(result.message || "Something went wrong.");

    formStatus!.textContent = result.message || "Thanks! We'll be in touch soon.";
    formStatus!.dataset.state = "success";
    form.reset();
  } catch (error) {
    formStatus!.textContent =
      error instanceof Error
        ? error.message
        : "We couldn't send your message. Please try WhatsApp.";
    formStatus!.dataset.state = "error";
  } finally {
    submitButton!.disabled = false;
    submitButton!.textContent = "Send your message";
  }
});
