const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");
const mobile = window.matchMedia("(max-width: 1022px)");
function setMenu(open, returnFocus = false) {
  navMenu.classList.toggle("show-menu", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navMenu.inert = mobile.matches && !open;
  if (returnFocus) navToggle.focus();
}
navToggle.addEventListener("click", () => {
  setMenu(true);
  navMenu.querySelector("a").focus();
});
navClose.addEventListener("click", () => setMenu(false, true));
navMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false, true);
});
document
  .querySelectorAll(".nav__link")
  .forEach((link) =>
    link.addEventListener("click", () => setMenu(false, mobile.matches)),
  );
mobile.addEventListener("change", () => setMenu(false));
setMenu(false);

const themeButton = document.getElementById("theme-button");
function updateTheme() {
  const dark = document.body.classList.contains("dark-theme");
  themeButton.classList.toggle("ri-sun-line", dark);
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.setAttribute(
    "aria-label",
    dark ? "Switch to light theme" : "Switch to dark theme",
  );
}
try {
  document.body.classList.toggle(
    "dark-theme",
    localStorage.getItem("selected-theme") === "dark",
  );
} catch (_) {
  /* Storage may be disabled. */
}
updateTheme();
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  updateTheme();
  try {
    localStorage.setItem(
      "selected-theme",
      document.body.classList.contains("dark-theme") ? "dark" : "light",
    );
  } catch (_) {
    /* Theme still works for this visit. */
  }
});

// Only fixed event names are recorded. Form content is never sent to analytics.
function track(eventName) {
  if (
    /^G-[A-Z0-9]+$/.test(window.portfolioAnalyticsId || "") &&
    typeof window.gtag === "function"
  ) {
    window.gtag("event", eventName);
  }
}
document
  .querySelectorAll("[data-event]")
  .forEach((link) =>
    link.addEventListener("click", () => track(link.dataset.event)),
  );
document.querySelectorAll("[data-service]").forEach((link) =>
  link.addEventListener("click", () => {
    document.getElementById("contact-service").value = link.dataset.service;
  }),
);

const form = document.getElementById("contact-form");
const submitButton = document.getElementById("contact-submit");
const statusMessage = document.getElementById("contact-message");
const nameInput = document.getElementById("contact-name");
const projectInput = document.getElementById("contact-project");
let sending = false;
submitButton.disabled = false;
[nameInput, projectInput].forEach((input) =>
  input.addEventListener("input", () => input.setCustomValidity("")),
);
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return;
  nameInput.setCustomValidity(
    nameInput.value.trim() ? "" : "Please enter your name.",
  );
  projectInput.setCustomValidity(
    projectInput.value.trim().length >= 10
      ? ""
      : "Please share at least 10 characters about your project.",
  );
  if (!form.reportValidity()) return;
  if (document.getElementById("contact-website").value) {
    statusMessage.textContent =
      "Unable to submit this form. Please use the email link instead.";
    return;
  }
  const service = document.getElementById("contact-service");
  // Keep the existing EmailJS template variables, including user_project.
  document.getElementById("contact-payload").value =
    `Service: ${service.options[service.selectedIndex].text}\nTimeline: ${document.getElementById("contact-timeline").value.trim() || "Not specified"}\n\n${projectInput.value.trim()}`;
  sending = true;
  submitButton.disabled = true;
  submitButton.textContent = "Sending enquiry...";
  form.setAttribute("aria-busy", "true");
  statusMessage.textContent = "Sending your project enquiry...";
  try {
    if (!window.emailjs) throw new Error("Email provider unavailable");
    const response = await window.emailjs.sendForm(
      "service_bp17b9a",
      "template_cfhahf2",
      form,
      "9Cecq1TpWN6LcFG3t",
    );
    if (response.status !== 200)
      throw new Error("Email provider did not accept the request");
    statusMessage.textContent =
      "Thank you. Your project enquiry has been sent.";
    track("contact_form_success");
    form.reset();
  } catch (_) {
    statusMessage.textContent =
      "Your enquiry could not be sent. Your details are still here. Please try again, or email lekomoe@gmail.com using the link alongside the form.";
  } finally {
    sending = false;
    submitButton.disabled = false;
    submitButton.textContent = "Send project enquiry";
    form.removeAttribute("aria-busy");
  }
});

function updateScroll() {
  document
    .getElementById("scroll-up")
    .classList.toggle("show-scroll", window.scrollY >= 350);
  document
    .getElementById("header")
    .classList.toggle("bg-header", window.scrollY >= 50);
  document.querySelectorAll(".nav__link").forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    const active =
      window.scrollY >= section.offsetTop - 100 &&
      window.scrollY < section.offsetTop + section.offsetHeight - 100;
    link.classList.toggle("active-link", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();
if (
  typeof ScrollReveal === "function" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 1500,
    delay: 250,
  });
  sr.reveal(".home__data");
  sr.reveal(".home__portrait", { delay: 300, origin: "bottom" });
}
