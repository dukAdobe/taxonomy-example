export default function decorate(block) {
  const gallery = document.createElement('div');
  gallery.className = 'product-gallery';
  const content = document.createElement('div');
  content.className = 'product-content';
  const media = [...block.querySelectorAll('picture, img:not(picture img)')];
  const slides = media.map((image, index) => {
    const slide = document.createElement('div');
    slide.className = 'product-slide';
    slide.hidden = index !== 0;
    slide.append(image);
    gallery.append(slide);
    return slide;
  });
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      if (cell.textContent.trim()) content.append(...cell.childNodes);
    });
  });
  if (slides.length > 1) {
    const thumbnails = document.createElement('div');
    thumbnails.className = 'product-thumbnails';
    thumbnails.setAttribute('aria-label', 'Product images');
    slides.forEach((slide, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `View product image ${index + 1}`);
      button.setAttribute('aria-pressed', String(index === 0));
      const image = slide.querySelector('img').cloneNode(false);
      image.removeAttribute('id');
      image.alt = '';
      image.loading = 'lazy';
      button.append(image);
      button.addEventListener('click', () => {
        slides.forEach((otherSlide, otherIndex) => { otherSlide.hidden = otherIndex !== index; });
        [...thumbnails.children].forEach((otherButton, otherIndex) => {
          otherButton.setAttribute('aria-pressed', String(otherIndex === index));
        });
      });
      thumbnails.append(button);
    });
    gallery.append(thumbnails);
  }
  if (slides.length) block.replaceChildren(gallery, content);
  else block.replaceChildren(content);
}
