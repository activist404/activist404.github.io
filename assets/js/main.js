document.addEventListener('DOMContentLoaded', () => {
  setupSearch();
  setupCodeCopy();
});

function setupSearch() {
  const input = document.getElementById('search-input');
  const list = document.getElementById('posts-list');
  const empty = document.getElementById('empty-state');

  if (!input || !list) return;

  const cards = Array.from(list.querySelectorAll('.post-card'));

  const filter = () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const haystack = [
        card.dataset.title || '',
        card.dataset.tags || '',
        card.textContent || ''
      ].join(' ').toLowerCase();

      const match = !query || haystack.includes(query);
      card.style.display = match ? '' : 'none';
      if (match) visible += 1;
    });

    if (empty) empty.hidden = visible !== 0;
  };

  input.addEventListener('input', filter);
}

function setupCodeCopy() {
  const blocks = document.querySelectorAll('.entry pre');

  blocks.forEach((pre) => {
    const button = document.createElement('button');
    button.className = 'copy-btn';
    button.type = 'button';
    button.textContent = 'copy';

    button.addEventListener('click', async () => {
      const text = pre.querySelector('code')?.innerText ?? pre.innerText;
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'copied';
      } catch (error) {
        button.textContent = 'failed';
      }
      setTimeout(() => {
        button.textContent = 'copy';
      }, 1600);
    });

    pre.appendChild(button);
  });
}
