document.addEventListener('DOMContentLoaded', function () {
  const properties = {
    1: {
      title: "Luxury Villa, Accra",
      stats: "$450,000 · 4 Beds · 3 Baths · 2 Garage",
      overview: "This stunning luxury villa in Accra offers modern architecture, spacious interiors, and breathtaking views. Designed for comfort and elegance, it features a private pool, landscaped gardens, and premium finishes throughout.",
      price: "$450,000",
      features: [
        "4 Spacious Bedrooms",
        "3 Modern Bathrooms",
        "2-Car Garage",
        "Private Pool",
        "Landscaped Garden"
      ],
      images: [
        "assets/images/property1.jpg",
        "assets/images/property1a.jpg",
        "assets/images/property1b.jpg",
        "assets/images/property1c.jpg"
      ],
      whatsapp: "https://wa.me/233502180586?text=Hello%20HeavenPoint,%20I%20am%20interested%20in%20the%20Luxury%20Villa%20in%20Accra."
    },
    2: {
      title: "Modern Apartment, Kumasi",
      stats: "$220,000 · 2 Beds · 2 Baths · 1 Garage",
      overview: "A sleek modern apartment in Kumasi with smart home features, open-plan living, and a private balcony. Perfect for professionals or small families seeking convenience and style.",
      price: "$220,000",
      features: [
        "2 Bedrooms",
        "2 Bathrooms",
        "1-Car Garage",
        "Private Balcony",
        "Smart Home System"
      ],
      images: [
        "assets/images/property2.jpg",
        "assets/images/property2a.jpg",
        "assets/images/property2b.jpg",
        "assets/images/property2c.jpg"
      ],
      whatsapp: "https://wa.me/233502180586?text=Hello%20HeavenPoint,%20I%20am%20interested%20in%20the%20Modern%20Apartment%20in%20Kumasi."
    },
    3: {
      title: "Beachfront Home, Cape Coast",
      stats: "$600,000 · 5 Beds · 4 Baths · 2 Garage",
      overview: "A breathtaking beachfront home in Cape Coast with panoramic ocean views, private deck, and luxurious finishes. Ideal for those seeking a serene coastal lifestyle.",
      price: "$600,000",
      features: [
        "5 Bedrooms",
        "4 Bathrooms",
        "2-Car Garage",
        "Ocean View",
        "Private Deck"
      ],
      images: [
        "assets/images/property3.jpg",
        "assets/images/property3a.jpg",
        "assets/images/property3b.jpg",
        "assets/images/property3c.jpg"
      ],
      whatsapp: "https://wa.me/233502180586?text=Hello%20HeavenPoint,%20I%20am%20interested%20in%20the%20Beachfront%20Home%20in%20Cape%20Coast."
    }
  };

  const urlParams = new URLSearchParams(window.location.search);
  const propertyId = urlParams.get('id');
  if (!propertyId) return;
  const property = properties[propertyId];
  if (!property) {
    const titleEl = document.getElementById('propertyTitle');
    const overviewEl = document.getElementById('propertyOverview');
    if (titleEl) titleEl.textContent = 'Property Not Found';
    if (overviewEl) overviewEl.textContent = "Sorry, we couldn't find the property you're looking for.";
    return;
  }

  const titleEl = document.getElementById('propertyTitle');
  const statsEl = document.getElementById('propertyStats');
  const overviewEl = document.getElementById('propertyOverview');
  const priceEl = document.getElementById('propertyPrice');
  const whatsappLink = document.getElementById('whatsappLink');
  const mainImage = document.getElementById('mainImage');
  const thumbsContainer = document.getElementById('thumbs');
  const featuresList = document.getElementById('featuresList');

  if (titleEl) titleEl.textContent = property.title;
  if (statsEl) statsEl.textContent = property.stats;
  if (overviewEl) overviewEl.textContent = property.overview;
  if (priceEl) priceEl.textContent = property.price;
  if (whatsappLink) whatsappLink.href = property.whatsapp;
  if (mainImage) mainImage.src = property.images[0] || '';

  if (thumbsContainer) {
    property.images.forEach((img, index) => {
      if (index > 0) {
        const thumb = document.createElement('img');
        thumb.src = img;
        thumb.alt = property.title + ' thumbnail';
        thumb.onclick = () => { if (mainImage) mainImage.src = img; };
        thumbsContainer.appendChild(thumb);
      }
    });
  }

  if (featuresList) {
    property.features.forEach(feature => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fas fa-check"></i> ${feature}`;
      featuresList.appendChild(li);
    });
  }
});
