(function () {
  const listEl = document.getElementById('favorites-list');
  const searchEl = document.getElementById('favorites-search');
  const emptyEl = document.getElementById('favorites-empty');
  const noResultsEl = document.getElementById('favorites-no-results');

  let allFavorites = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderList(filter) {
    const query = (filter || '').trim().toLowerCase();
    const visible = query
      ? allFavorites.filter((f) => f.title.toLowerCase().includes(query))
      : allFavorites;

    listEl.innerHTML = '';

    if (!allFavorites.length) {
      emptyEl.hidden = false;
      noResultsEl.hidden = true;
      return;
    }
    emptyEl.hidden = true;

    if (!visible.length) {
      noResultsEl.hidden = false;
      return;
    }
    noResultsEl.hidden = true;

    visible.forEach((fav) => {
      const li = document.createElement('li');
      li.className = 'favorite-item';

      li.innerHTML = `
        <p class="favorite-body">${escapeHtml(fav.body)}</p>
        <p class="favorite-meta">${escapeHtml(fav.source)}</p>
        <button
          class="btn btn-secondary favorite-remove"
          type="button"
          data-id="${escapeHtml(fav.id)}"
          aria-label="Remove joke from favorites: ${escapeHtml(fav.title)}"
        >Remove</button>
      `;
      listEl.appendChild(li);
    });
  }

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.favorite-remove');
    if (!btn) return;
    const id = btn.dataset.id;
    window.GiftStorage.removeFavorite(id);
    allFavorites = window.GiftStorage.getFavorites();
    renderList(searchEl.value);
  });

  searchEl.addEventListener('input', () => renderList(searchEl.value));

  document.addEventListener('DOMContentLoaded', () => {
    allFavorites = window.GiftStorage.getFavorites();
    renderList('');
  });
})();