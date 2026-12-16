export default function decorate(block) {
  const image = block.querySelector('picture, img');
  if (image) {
    const media = document.createElement('div');
    media.className = 'hero-media';
    media.append(image);
    block.prepend(media);
    const firstImage = media.querySelector('img');
    if (firstImage) {
      firstImage.loading = 'eager';
      firstImage.setAttribute('fetchpriority', 'high');
    }
  } else block.classList.add('no-image');
  const content = document.createElement('div');
  content.className = 'hero-content';
  [...block.children].forEach((row) => {
    if (row.classList.contains('hero-media')) return;
    [...row.children].forEach((cell) => {
      if (cell.textContent.trim()) content.append(...cell.childNodes);
    });
    row.remove();
  });
  block.append(content);
}
