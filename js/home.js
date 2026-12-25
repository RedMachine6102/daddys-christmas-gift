(function () {
  const card = document.getElementById('current-message');
  const toggleBtn = document.getElementById('favorite-toggle');
  const feedback = document.getElementById('favorite-feedback');

  let currentMessage = null;
  let feedbackTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMessage(message) {
    card.innerHTML = `
      <p class="message-type">Dad Joke</p>
      <p class="joke-text">${escapeHtml(message.body)}</p>
    `;
  }

  function updateToggleButton() {
    if (!currentMessage) return;
    const fav = window.GiftStorage.isFavorite(currentMessage.id);
    toggleBtn.textContent = fav ? 'Remove from Favorites' : 'Add to Favorites';
    toggleBtn.classList.toggle('btn-primary', !fav);
    toggleBtn.classList.toggle('btn-secondary', fav);
  }

  function showFeedback(text, kind) {
    feedback.textContent = text;
    feedback.classList.remove('feedback-success', 'feedback-removed');
    if (kind === 'success') feedback.classList.add('feedback-success');
    if (kind === 'removed') feedback.classList.add('feedback-removed');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      feedback.textContent = '';
      feedback.classList.remove('feedback-success', 'feedback-removed');
    }, 2000);
  }

  toggleBtn.addEventListener('click', () => {
    if (!currentMessage) return;

    if (window.GiftStorage.isFavorite(currentMessage.id)) {
      window.GiftStorage.removeFavorite(currentMessage.id);
      updateToggleButton();
      showFeedback('Removed', 'removed');
    } else {
      window.GiftStorage.addFavorite(currentMessage);
      updateToggleButton();
      showFeedback(
        window.GiftStorage.isFavorite(currentMessage.id) ? 'Saved!' : 'Could not save',
        'success'
      );
    }
  });

  async function init() {
    try {
      const { message, fetchedAt } = await window.GiftMessages.getTodaysMessage();
      currentMessage = message;
      renderMessage(message);
      updateToggleButton();

      const remaining = Math.max(1000, window.GiftMessages.msUntilRefresh(fetchedAt));
      setTimeout(() => window.location.reload(), remaining);
    } catch (err) {
      card.innerHTML = `<p class="loading">Couldn't load today's joke. Try refreshing.</p>`;
      console.error(err);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();