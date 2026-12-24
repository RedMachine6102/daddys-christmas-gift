(function () {
  const ONE_DAY = 24 * 60 * 60 * 1000;
  const API_URL = 'https://icanhazdadjoke.com/';
  const TITLE_MAX = 40;

  function makeTitle(text) {
    const trimmed = text.trim();
    if (trimmed.length <= TITLE_MAX) return trimmed;
    return trimmed.slice(0, TITLE_MAX).trimEnd() + '…';
  }

  function normalize(raw) {
    if (!raw || !raw.joke) throw new Error('No joke returned');

    return {
      id: `joke-${raw.id}`,
      type: 'joke',
      title: makeTitle(raw.joke),
      body: raw.joke,
      source: 'icanhazdadjoke',
    };
  }

  async function fetchNewMessage() {
    const res = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return normalize(data);
  }

  function isValidMessage(m) {
    return (
      m &&
      typeof m === 'object' &&
      typeof m.id === 'string' &&
      typeof m.title === 'string' &&
      typeof m.body === 'string' &&
      m.type === 'joke'
    );
  }

  async function getTodaysMessage() {
    const cached = window.GiftStorage.getCurrentMessage();
    const now = Date.now();

    if (
      cached &&
      isValidMessage(cached.message) &&
      now - cached.fetchedAt < ONE_DAY
    ) {
      return { message: cached.message, fetchedAt: cached.fetchedAt };
    }

    const message = await fetchNewMessage();
    window.GiftStorage.setCurrentMessage(message, now);
    return { message, fetchedAt: now };
  }

  function msUntilRefresh(fetchedAt) {
    return Math.max(0, ONE_DAY - (Date.now() - fetchedAt));
  }

  window.GiftMessages = {
    ONE_DAY,
    getTodaysMessage,
    fetchNewMessage,
    msUntilRefresh,
  };
})();