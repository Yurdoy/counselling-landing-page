const form = document.getElementById("booking-form");
const successMessage = document.getElementById("success-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const userName = document.getElementById("name").value.trim();
  form.hidden = true;
  successMessage.textContent = `Thank you, ${userName}! I'll get back to you soon.`;
  successMessage.hidden = false;
  successMessage.trim();
});
