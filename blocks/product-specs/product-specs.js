export default function decorate(block) {
  const list = document.createElement('dl');
  [...block.children].forEach((row) => {
    const [label, value] = row.children;
    if (!label?.textContent.trim() || !value?.textContent.trim()) return;
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.append(...label.childNodes);
    description.append(...value.childNodes);
    list.append(term, description);
  });
  block.replaceChildren(list);
}
