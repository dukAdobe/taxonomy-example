export const navigation = `<div class="section"><div class="default-content-wrapper"><p><a href="/">FIELDWORK</a></p></div></div>
  <div class="section"><div class="default-content-wrapper"><ul>
  <li><a href="/products">All products</a></li><li><a href="/products/electronics">Electronics</a></li>
  <li><a href="/products/accessories">Accessories</a></li><li><a href="/products/industrial-equipment">Equipment</a></li>
  </ul></div></div><div class="section"><div class="default-content-wrapper"><p><a href="/about">Our story</a></p></div></div>`;

export const footerContent = `<div class="section"><div class="default-content-wrapper"><h2>FIELDWORK</h2><p>Considered essentials for work and everyday life.</p></div></div>
  <div class="section"><div class="default-content-wrapper"><h3>Explore</h3><ul><li><a href="/products">All products</a></li>
  <li><a href="/products/electronics">Electronics</a></li><li><a href="/products/accessories">Accessories</a></li>
  <li><a href="/products/industrial-equipment">Equipment</a></li></ul></div></div>
  <div class="section"><div class="default-content-wrapper"><h3>Information</h3><ul><li><a href="/about">Our story</a></li>
  <li><a href="/shipping-returns">Shipping &amp; returns</a></li></ul><p>Online ordering is unavailable.</p></div></div>`;

export function createFragment(markup) {
  const fragment = document.createElement('div');
  fragment.innerHTML = markup;
  return fragment;
}

export function decorateCollection(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    if (!row.textContent.trim() && !row.querySelector('img')) return;
    const item = document.createElement('li');
    const media = document.createElement('div');
    media.className = 'collection-media';
    const body = document.createElement('div');
    body.className = 'collection-body';
    [...row.children].forEach((cell) => {
      cell.querySelectorAll('picture, img:not(picture img)').forEach((image) => media.append(image));
      if (cell.textContent.trim()) body.append(...cell.childNodes);
    });
    const link = body.querySelector('h2 a, h3 a, h4 a, a');
    if (link && media.firstChild) {
      const imageLink = link.cloneNode(false);
      imageLink.removeAttribute('id');
      imageLink.setAttribute('aria-label', link.textContent.trim());
      imageLink.append(...media.childNodes);
      media.append(imageLink);
    }
    if (media.firstChild) item.append(media);
    item.append(body);
    list.append(item);
  });
  if (list.children.length) block.replaceChildren(list);
  else {
    const empty = document.createElement('p');
    empty.textContent = 'No products to display.';
    block.replaceChildren(empty);
  }
}
