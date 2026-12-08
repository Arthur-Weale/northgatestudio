const DEMO_WHATSAPP_NUMBER = "27000000000";
const form = document.querySelector("#booking-form");
const dateInput = document.querySelector("#date");
const timeSelect = document.querySelector("#time");
const statusMessage = document.querySelector("#form-status");
const confirmation = document.querySelector("#confirmation");
const errorFields = {
  name: document.querySelector("#name-error"),
  mobile: document.querySelector("#mobile-error"),
  service: document.querySelector("#service-error"),
  date: document.querySelector("#date-error"),
  time: document.querySelector("#time-error")
};

function localDateString(date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

dateInput.min = localDateString(new Date());

function populateTimes() {
  const selectedDate = dateInput.value ? new Date(dateInput.value + "T12:00:00") : null;
  timeSelect.replaceChildren();
  const firstOption = document.createElement("option");
  firstOption.value = "";
  firstOption.textContent = dateInput.value ? "Choose a time" : "Choose a date first";
  timeSelect.append(firstOption);
  if (!dateInput.value) {
    timeSelect.disabled = true;
    return;
  }
  timeSelect.disabled = false;
  // 45-minute appointments begin every 30 minutes; the final weekday start is 17:00.
  for (let minutes = 7 * 60; minutes <= 17 * 60; minutes += 30) {
    const option = document.createElement("option");
    option.value = String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0");
    option.textContent = option.value;
    timeSelect.append(option);
  }
  if (selectedDate.getDay() === 0 || selectedDate.getDay() === 6) {
    timeSelect.disabled = true;
    firstOption.textContent = "Weekday appointments only";
  }
}
dateInput.addEventListener("change", populateTimes);

function setError(field, message) {
  errorFields[field].textContent = message;
  const inputName = field === "name" ? "name" : field;
  form.elements[inputName].setAttribute("aria-invalid", String(Boolean(message)));
}

function validateBooking() {
  const name = form.elements.name.value.trim();
  const mobile = form.elements.mobile.value.trim();
  const mobileDigits = mobile.replace(/[\s()-]/g, "");
  const validMobile = /^(?:0[6-8]\d{8}|\+27[6-8]\d{8})$/.test(mobileDigits);
  const today = localDateString(new Date());
  const dateValue = dateInput.value;
  const selected = dateValue ? new Date(dateValue + "T12:00:00") : null;
  const dateOk = Boolean(dateValue && dateValue >= today && selected.getDay() !== 0 && selected.getDay() !== 6);
  setError("name", name ? "" : "Please enter your name.");
  setError("mobile", validMobile ? "" : "Enter a South African mobile number, such as 082 123 4567.");
  setError("service", form.elements.service.value ? "" : "Choose a treatment to continue.");
  setError("date", dateOk ? "" : "Choose today or a future weekday for your visit.");
  setError("time", dateOk && timeSelect.value ? "" : "Choose an available appointment time.");
  return Boolean(name && validMobile && form.elements.service.value && dateOk && timeSelect.value);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  if (!validateBooking()) {
    statusMessage.textContent = "Please check the highlighted fields and try again.";
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  const booking = {
    name: form.elements.name.value.trim(),
    mobile: form.elements.mobile.value.trim(),
    service: form.elements.service.value,
    date: dateInput.value,
    time: timeSelect.value,
    note: form.elements.note.value.trim()
  };
  // Demo only: this request stays in this browser and is not sent to a backend.
  const message = [
    "Hi Peak Physio, I’d like to request an appointment (sample site).",
    "Name: " + booking.name,
    "Mobile: " + booking.mobile,
    "Treatment: " + booking.service,
    "Preferred date: " + booking.date,
    "Preferred time: " + booking.time,
    booking.note ? "Note: " + booking.note : ""
  ].filter(Boolean).join("\n");
  document.querySelector("#confirm-name").textContent = booking.name;
  document.querySelector("#whatsapp-confirm").href = "https://wa.me/" + DEMO_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  form.hidden = true;
  confirmation.hidden = false;
  confirmation.querySelector("h3").focus();

  // The real product will send an automatic WhatsApp alert through the WhatsApp Business API.
  // function sendBookingToBackend(booking) { console.log("Sample booking:", booking); }
});

document.querySelector("#edit-booking").addEventListener("click", () => {
  confirmation.hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector("#main-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("is-open", !open);
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  mainNav.classList.remove("is-open");
}));
document.querySelector("#year").textContent = String(new Date().getFullYear());
