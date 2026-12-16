const toLabel = (slug) => decodeURIComponent(slug)
  .replace(/[-_]+/g, ' ')
  .replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function decorate(block) {
  const segments = window.location.pathname.replace(/\.html$/, '').split('/').filter(Boolean);
  if (segments.at(-1) === 'index') segments.pop();

  const crumbs = [{ label: 'Home', href: '/' }, ...segments.map((slug, index) => ({
    label: toLabel(slug),
    href: `/${segments.slice(0, index + 1).join('/')}`,
  }))];
  // the page's own H1 is a better label than its slug
  const heading = document.querySelector('main h1')?.textContent.trim();
  if (heading && crumbs.length > 1) crumbs[crumbs.length - 1].label = heading;

  const list = document.createElement('ol');
  crumbs.forEach(({ label, href }, index) => {
    const item = document.createElement('li');
    if (index === crumbs.length - 1) {
      item.textContent = label;
      item.setAttribute('aria-current', 'page');
    } else {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      item.append(link);
    }
    list.append(item);
  });

  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Breadcrumb');
  nav.append(list);
  block.replaceChildren(nav);
}
