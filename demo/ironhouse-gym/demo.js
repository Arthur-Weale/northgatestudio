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
  // 60-minute sessions begin every 30 minutes; starts stay within the sample opening hours.
  const selectedDate = new Date(dateInput.value + "T12:00:00");
  const day = selectedDate.getDay();
  const firstStart = day === 6 ? 7 * 60 : day === 0 ? 8 * 60 : 6 * 60;
  const lastStart = day === 6 ? 13 * 60 : day === 0 ? 11 * 60 : 19 * 60;
  for (let minute = firstStart; minute <= lastStart; minute += 30) {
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
  const dateOk = Boolean(values.date && values.date >= dateString(new Date()));
  const errors = {
    name: values.name.trim() ? "" : "Please enter your name.",
    mobile: phoneOk ? "" : "Enter a South African mobile number, for example 082 123 4567.",
    service: values.service ? "" : "Choose a class or trial.",
    date: dateOk ? "" : "Choose today or a future date."
  };
  Object.entries(errors).forEach(([key, message]) => {
    form.querySelector('[data-error="' + key + '"]').textContent = message;
    form.elements[key].setAttribute("aria-invalid", String(Boolean(message)));
  });
  const timeError = values.time ? "" : "Choose an available session time.";
  form.querySelector('[data-error="time"]').textContent = timeError;
  timeInput.setAttribute("aria-invalid", String(Boolean(timeError)));
  if (Object.values(errors).some(Boolean) || timeError) {
    status.textContent = "CHECK THE HIGHLIGHTED FIELDS AND TRY AGAIN.";
    const invalid = form.querySelector('[aria-invalid="true"]');
    if (invalid) invalid.focus();
    return;
  }
  const booking = { name: values.name.trim(), mobile: values.mobile.trim(), service: values.service, date: values.date, time: values.time, note: values.note.trim() };
  const message = ["Hi Ironhouse, I’d like to request a sample session.", "Name: " + booking.name, "Mobile: " + booking.mobile, "Session: " + booking.service, "Preferred date: " + booking.date, "Preferred time: " + booking.time, booking.note ? "Note: " + booking.note : ""].filter(Boolean).join("\n");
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
const menuButton = document.querySelector(".menu");
const nav = document.querySelector("#nav-links");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}));
