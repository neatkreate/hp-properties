document.addEventListener('DOMContentLoaded', function () {
  const blogs = {
    1: {
      title: "Top 5 Luxury Home Trends in 2025",
      excerpt: "Discover the latest design innovations shaping premium living spaces across Ghana and beyond.",
      content: `
        <p>Luxury living in 2025 is defined by bold design choices, eco-friendly materials, and smart technology integration. Homeowners are seeking spaces that balance elegance with sustainability.</p>
        <p>Key trends include open-concept layouts, biophilic design with natural elements, and advanced smart home systems that make living seamless and secure.</p>
      `,
      image: "assets/images/blog1.jpg"
    },
    2: {
      title: "Why Waterfront Properties Are Worth It",
      excerpt: "Explore the lifestyle and investment benefits of owning a beachfront home in Cape Coast.",
      content: `
        <p>Waterfront properties offer unmatched lifestyle benefits, from serene views to direct access to the ocean. They also hold strong investment potential due to limited supply and high demand.</p>
        <p>Owning a beachfront home in Cape Coast means enjoying both luxury and long-term value.</p>
      `,
      image: "assets/images/blog2.jpg"
    },
    3: {
      title: "Smart Homes: The Future of Real Estate",
      excerpt: "From automation to energy efficiency, see how smart homes are transforming modern living.",
      content: `
        <p>Smart homes are no longer futuristic — they’re here. With integrated automation, energy-efficient systems, and AI-driven security, modern homes are becoming more intelligent and responsive.</p>
        <p>Investing in a smart home ensures convenience, sustainability, and future-proof living.</p>
      `,
      image: "assets/images/blog3.jpg"
    }
  };

  const urlParams = new URLSearchParams(window.location.search);
  const blogId = urlParams.get('id');
  const blogContainer = document.getElementById('blogContainer');
  if (!blogContainer) return;

  if (blogId && blogs[blogId]) {
    const blog = blogs[blogId];
    const heroTitle = document.getElementById('blogHeroTitle');
    const heroSubtitle = document.getElementById('blogHeroSubtitle');
    if (heroTitle) heroTitle.textContent = blog.title;
    if (heroSubtitle) heroSubtitle.textContent = '';

    const currentUrl = window.location.href;

    blogContainer.innerHTML = `
      <div class="blog-post">
        <img src="${blog.image}" alt="${blog.title}" class="blog-post-image" />
        <h3>${blog.title}</h3>
        ${blog.content}
        <div class="share-bar">
          <span>Share this article:</span>
          <a href="https://wa.me/?text=${encodeURIComponent(blog.title + ' ' + currentUrl)}" target="_blank" rel="noopener" class="share-icon whatsapp"><i class="fab fa-whatsapp"></i></a>
          <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}" target="_blank" rel="noopener" class="share-icon facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(blog.title)}" target="_blank" rel="noopener" class="share-icon linkedin"><i class="fab fa-linkedin-in"></i></a>
          <a href="mailto:?subject=${encodeURIComponent(blog.title)}&body=${encodeURIComponent(currentUrl)}" class="share-icon email"><i class="fas fa-envelope"></i></a>
        </div>
        <a href="blog.html" class="cta-button">← Back to Blog</a>
      </div>
    `;
  } else {
    blogContainer.innerHTML = `
      <h3>Latest Articles</h3>
      <div class="blog-grid">
        ${Object.keys(blogs).map(id => `
          <div class="blog-card">
            <img src="${blogs[id].image}" alt="${blogs[id].title}" />
            <div class="blog-info">
              <h4>${blogs[id].title}</h4>
              <p>${blogs[id].excerpt}</p>
              <a href="blog.html?id=${id}" class="cta-button">Read More</a>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
});
