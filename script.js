// Appointment form submit
document.getElementById("appointmentForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Your appointment has been booked. We'll contact you soon!");
  this.reset();
});

// Contact form submit
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for contacting us!");
  this.reset();
});
