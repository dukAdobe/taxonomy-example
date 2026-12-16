import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import { createFragment, footerContent } from '../../scripts/storefront.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  let fragment = await loadFragment(footerPath).catch(() => null);
  if (!fragment || (footerPath === '/footer' && fragment.textContent.includes('Adobe. All rights reserved.'))) {
    fragment = createFragment(footerContent);
  }

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  footer.className = 'footer-content';
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  block.append(footer);
  if (!/copyright/i.test(footer.textContent)) {
    const legal = document.createElement('p');
    legal.className = 'footer-legal';
    legal.textContent = `Copyright ${new Date().getFullYear()} FIELDWORK. All rights reserved.`;
    block.append(legal);
  }
}
