const DEMO_WHATSAPP_NUMBER = "27000000000";
const form = document.querySelector("#booking-form");
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");
const status = document.querySelector("#status");
const confirmation = document.querySelector("#confirmation");
const dateString = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
dateInput.min = dateString(new Date());

dateInput.addEventListener("change", () => {
  timeInput.replaceChildren();
  const first = document.createElement("option");
  first.value = "";
  first.textContent = dateInput.value ? "Choose a time" : "Choose a date first";
  timeInput.append(first);
  timeInput.disabled = !dateInput.value;
  if (!dateInput.value) return;
  const selectedDate = new Date(dateInput.value + "T12:00:00");
  const lastStart = selectedDate.getDay() === 6 ? 12 * 60 + 30 : 16 * 60;
  for (let minute = 8 * 60; minute <= lastStart; minute += 30) {
    const option = document.createElement("option");
    option.value = String(Math.floor(minute / 60)).padStart(2, "0") + ":" + String(minute % 60).padStart(2, "0");
    option.textContent = option.value;
    timeInput.append(option);
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form).entries());
  const phone = values.mobile.trim().replace(/[\s()-]/g, "");
  const phoneOk = /^(?:0[6-8]\d{8}|\+27[6-8]\d{8})$/.test(phone);
  const date = values.date ? new Date(values.date + "T12:00:00") : null;
  const dateOk = Boolean(values.date && values.date >= dateString(new Date()) && date.getDay() !== 0);
  const checks = {
    name: values.name.trim() ? "" : "Please enter your name.",
    mobile: phoneOk ? "" : "Enter a South African mobile number, for example 082 123 4567.",
    service: values.service ? "" : "Choose a service.",
    date: dateOk ? "" : "Choose today or a future appointment date."
  };
  Object.entries(checks).forEach(([name, message]) => {
    form.querySelector('[data-error="' + name + '"]').textContent = message;
    form.elements[name].setAttribute("aria-invalid", String(Boolean(message)));
  });
  const timeError = !values.time ? "Choose an appointment time." : "";
  form.querySelector('[data-error="time"]').textContent = timeError;
  timeInput.setAttribute("aria-invalid", String(Boolean(timeError)));
  if (Object.values(checks).some(Boolean) || timeError) {
    status.textContent = "Please review the highlighted fields.";
    const invalid = form.querySelector('[aria-invalid="true"]');
    if (invalid) invalid.focus();
    return;
  }
  const booking = { name: values.name.trim(), mobile: values.mobile.trim(), service: values.service, date: values.date, time: values.time, note: values.note.trim() };
  const message = ["Hello Bright Smile Dental, I’d like to request a sample appointment.", "Name: " + booking.name, "Mobile: " + booking.mobile, "Service: " + booking.service, "Preferred date: " + booking.date, "Preferred time: " + booking.time, booking.note ? "Note: " + booking.note : ""].filter(Boolean).join("\n");
  document.querySelector("#confirm-name").textContent = booking.name;
  document.querySelector("#whatsapp").href = "https://wa.me/" + DEMO_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  form.hidden = true;
  confirmation.hidden = false;
  confirmation.querySelector("h3").focus();
  // The real product will send an automatic WhatsApp alert through the WhatsApp Business API.
  // function sendBookingToBackend(booking) { console.log("Sample booking:", booking); }
});
document.querySelector("#edit").addEventListener("click", () => {
  confirmation.hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav-links");
menu.addEventListener("click", () => {
  const expanded = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open", !expanded);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}));
