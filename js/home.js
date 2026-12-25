(function () {
  const container = document.getElementById('messages');

  let messages = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderCard(message) {
    const isFav = window.GiftStorage.isFavorite(message.id);
    return `
      <article class="card" data-id="${escapeHtml(message.id)}">
        <p class="message-type">Dad Joke</p>
        <p class="joke-text">${escapeHtml(message.body)}</p>
        <div class="card-actions">
          <button
            class="btn favorite-toggle ${isFav ? 'btn-secondary' : 'btn-primary'}"
            type="button"
            data-id="${escapeHtml(message.id)}"
          >${isFav ? 'Remove from Favorites' : 'Add to Favorites'}</button>
        </div>
      </article>
    `;
  }

  function renderAll() {
    container.innerHTML = messages.map(renderCard).join('');
  }

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.favorite-toggle');
    if (!btn) return;
    const id = btn.dataset.id;

    if (window.GiftStorage.isFavorite(id)) {
      window.GiftStorage.removeFavorite(id);
    } else {
      const message = messages.find((m) => m.id === id);
      if (message) window.GiftStorage.addFavorite(message);
    }

    const isFav = window.GiftStorage.isFavorite(id);
    btn.textContent = isFav ? 'Remove from Favorites' : 'Add to Favorites';
    btn.classList.toggle('btn-primary', !isFav);
    btn.classList.toggle('btn-secondary', isFav);
  });

  async function init() {
    try {
      messages = await window.GiftMessages.getDailyMessages();
      renderAll();

      const remaining = window.GiftMessages.msUntilNextRefresh();
      const refreshAt = Date.now() + remaining;
      setTimeout(() => window.location.reload(), remaining);

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && Date.now() >= refreshAt) {
          window.location.reload();
        }
      });
    } catch (err) {
      container.innerHTML = `<p class="loading">Couldn't load today's recipes. Try refreshing.</p>`;
      console.error(err);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();