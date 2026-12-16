const images = {
  hero: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=2000&q=85',
  headphones: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85',
  headphonesDetail: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&h=900&q=85',
  equipment: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85',
  camera: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
  speaker: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
  watch: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
};

const products = [
  ['headphones', 'Studio Wireless Headphones', 'Electronics', '$249.00 USD', '/products/studio-wireless-headphones', 'Over-ear wireless headphones with a padded headband'],
  ['camera', 'Compact Digital Camera', 'Electronics', '$599.00 USD', '/products/compact-digital-camera', 'Black compact digital camera with a lens'],
  ['speaker', 'Portable Bluetooth Speaker', 'Electronics', '$129.00 USD', '/products/portable-bluetooth-speaker', 'Portable wireless speaker'],
  ['watch', 'Everyday Watch', 'Accessories', '$89.00 USD', '/products/everyday-watch', 'Minimal white wristwatches'],
];

function productRows(exclude = '') {
  return products.filter(([image]) => image !== exclude).map(([image, name, category, price, path, alt]) => `<div>
    <div><picture><img src="${images[image]}" alt="${alt}" width="900" height="900" loading="lazy"></picture></div>
    <div><p>${category}</p><h3><a href="${path}">${name}</a></h3><p><strong>${price}</strong></p></div>
  </div>`).join('');
}

export const demoMetadata = {
  home: ['Electronics & Everyday Essentials | FIELDWORK', 'Explore thoughtfully selected electronics, accessories, and equipment at FIELDWORK. Find everyday essentials for work and life.'],
  catalog: ['Shop All Products | FIELDWORK', 'Browse FIELDWORK electronics and accessories, including wireless headphones, digital cameras, speakers, and everyday watches.'],
  product: ['Studio Wireless Headphones | FIELDWORK', 'Discover Studio Wireless Headphones at FIELDWORK. Explore the product gallery, specifications, and wireless listening features.'],
  about: ['About Us | FIELDWORK', 'Meet FIELDWORK, a curated destination for electronics, accessories, and equipment chosen for everyday work and life.'],
  shipping: ['Shipping & Returns | FIELDWORK', 'Read the FIELDWORK shipping and returns overview and learn how to contact our team with questions about products and availability.'],
};

export function createDemoContent(page = 'home') {
  let content;
  if (page === 'catalog') {
    content = `<div><h1>All products</h1><p>Good design. Everyday purpose.</p><div class="product-grid">${productRows()}</div></div>`;
  } else if (page === 'product') {
    content = `<div>
      <div class="product-detail"><div><div><picture><img src="${images.headphones}" alt="Over-ear wireless headphones with a padded headband" width="900" height="900"></picture><picture><img src="${images.headphonesDetail}" alt="Detail of black over-ear headphones" width="900" height="900" loading="lazy"></picture></div>
      <div><p>Electronics / Audio</p><h1>Studio Wireless Headphones</h1><p><strong>$249.00 USD</strong></p><p>A little more focus. A lot more feeling. Comfortable over-ear headphones for your daily soundtrack.</p><p>Color: Midnight black</p><p>Catalog only. Online ordering is unavailable.</p><p><strong><a href="/products/accessories">Explore accessories</a></strong></p></div></div></div></div>
      <div><h2>Made for your everyday</h2><p>From your desk to your commute, find room for the music that moves you.</p><div class="product-specs"><div><div>Design</div><div>Over-ear, padded headband</div></div><div><div>Connectivity</div><div>Wireless Bluetooth</div></div><div><div>Finish</div><div>Midnight black</div></div></div></div>
      <div><h2>You might also like</h2><div class="product-grid">${productRows('headphones')}</div></div>`;
  } else if (page === 'about') {
    content = '<div><p>Our story</p><h1>Everyday objects. Lasting purpose.</h1><p>FIELDWORK brings together electronics, accessories, and equipment for the way we work and live. We believe the most useful objects are the ones you reach for every day.</p><h2>A considered collection</h2><p>Discover practical essentials, clear product information, and a collection built around everyday needs.</p><p><strong><a href="/products">Explore the collection</a></strong></p></div>';
  } else if (page === 'shipping') {
    content = '<div><h1>Shipping &amp; returns</h1><p>This catalog does not currently accept online orders.</p><h2>Product availability</h2><p>Contact our team for product and availability questions.</p><h2>Shipping and return policies</h2><p>Shipping options and return terms will be provided before ordering becomes available.</p><p><a href="mailto:hello@example.com">Contact FIELDWORK</a></p></div>';
  } else {
    content = `<div><div class="hero"><div><div><picture><img src="${images.hero}" alt="A workspace with electronics and everyday equipment" width="2000" height="1333" fetchpriority="high"></picture></div></div><div><div><p>Considered essentials</p><h1>FIELDWORK</h1><p>Electronics, accessories, and tools.<br>Chosen for the everyday.</p><p><strong><a href="/products">Explore the collection</a></strong></p></div></div></div></div>
      <div><p>The collection</p><h2>Find your everyday essential.</h2><div class="category-cards"><div><div><picture><img src="${images.camera}" alt="Digital camera" width="900" height="900" loading="lazy"></picture></div><div><h3><a href="/products/electronics">Electronics</a></h3><p>Stay connected. Create more.</p></div></div><div><div><picture><img src="${images.watch}" alt="Everyday watch" width="900" height="900" loading="lazy"></picture></div><div><h3><a href="/products/accessories">Accessories</a></h3><p>The details that make a difference.</p></div></div><div><div><picture><img src="${images.equipment}" alt="Industrial workshop equipment" width="900" height="900" loading="lazy"></picture></div><div><h3><a href="/products/industrial-equipment">Industrial Equipment</a></h3><p>Ready for the work ahead.</p></div></div></div></div>
      <div><p>A few favorites</p><h2>Small upgrades. Big difference.</h2><div class="product-grid">${productRows()}</div><p><strong><a href="/products">View all products</a></strong></p></div>
      <div><div class="section-metadata"><div><div>style</div><div>light</div></div></div><h2>Good things, with a purpose.</h2><p>Useful technology. Considered details. Find the right tools for wherever your day takes you.</p><p><strong><a href="/about">Our story</a></strong></p></div>`;
  }
  return new DOMParser().parseFromString(`<main>${content}</main>`, 'text/html').querySelector('main');
}
