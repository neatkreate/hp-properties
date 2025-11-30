document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert("Thank you for contacting HeavenPoint Properties! We'll get back to you shortly.");
    form.reset();
  });
});
