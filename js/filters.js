document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('filterForm');
  if (!form) return;

  function applyFilters(e) {
    if (e) e.preventDefault();
    const location = document.getElementById('location').value;
    const price = document.getElementById('price').value;
    const type = document.getElementById('type').value;

    document.querySelectorAll('.property-card').forEach(card => {
      const matchesLocation = !location || card.dataset.location === location;
      const matchesType = !type || card.dataset.type === type;
      const matchesPrice = !price || (
        (price === '200000' && parseInt(card.dataset.price) < 200000) ||
        (price === '500000' && parseInt(card.dataset.price) >= 200000 && parseInt(card.dataset.price) <= 500000) ||
        (price === '600000' && parseInt(card.dataset.price) > 500000)
      );

      if (matchesLocation && matchesType && matchesPrice) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  form.addEventListener('submit', applyFilters);

  // optional: apply filters live on change
  ['location', 'price', 'type'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', applyFilters);
  });
});
