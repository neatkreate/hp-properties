document.addEventListener('DOMContentLoaded', function () {
  // Modal controls (reservation)
  const reserveBtn = document.querySelector('.reserve-button');
  const modal = document.getElementById('reservationModal');
  const closeBtn = modal ? modal.querySelector('.close-button') : null;
  const reservationForm = document.getElementById('reservationForm');

  function openModal() {
    if (modal) modal.classList.remove('hidden');
  }

  function closeModal() {
    if (modal) modal.classList.add('hidden');
  }

  function sendWhatsApp(event) {
    event.preventDefault();
    const name = document.getElementById('name') ? document.getElementById('name').value : '';
    const property = document.getElementById('property') ? document.getElementById('property').value : '';
    const phone = document.getElementById('phone') ? document.getElementById('phone').value : '';
    const message = `Hello HeavenPoint, I am ${name} and I'd like to reserve the property: ${property}. My contact is ${phone}.`;

    const whatsappURL = `https://wa.me/233502180586?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  }

  if (reserveBtn) reserveBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (reservationForm) reservationForm.addEventListener('submit', sendWhatsApp);

  // Optional: close modal when clicking outside content
  window.addEventListener('click', function (event) {
    if (!modal) return;
    if (event.target === modal) closeModal();
  });
});