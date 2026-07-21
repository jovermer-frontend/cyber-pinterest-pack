/**
 * render-cards.js
 * Шаблонизатор карточек галереи.
 *
 * ПОЧЕМУ он нужен:
 * ---------------------------------------------------------------
 * Раньше каждая карточка (фото + оверлей + 4 кнопки + 2 инлайн SVG)
 * копировалась в HTML вручную. При 21 карточке это больше 700 строк
 * разметки, где реально отличаются только src и alt у одной картинки.
 * Копипаст — прямая причина того, что alt-тексты в проекте несколько
 * раз подряд оставались задублированными/перепутанными: правишь один
 * блок, забываешь про идентичный соседний.
 *
 * КАК это работает:
 * ---------------------------------------------------------------
 * 1. cardTemplate(item) — единственное место, где описана разметка
 *    ОДНОЙ карточки. Она подставляет item.src и item.alt через
 *    шаблонные строки (template literals, ES6).
 * 2. Иконки share/more вынесены в константы ICON_SHARE/ICON_MORE.
 *    Раньше один и тот же SVG на ~10 строк дублировался в каждой
 *    из 21 карточки — теперь описан один раз и переиспользуется.
 * 3. renderCards() собирает все карточки в ОДНУ строку (data.map +
 *    join) и вставляет её одной операцией innerHTML — это дешевле
 *    для браузера, чем 21 отдельная вставка элементов по очереди.
 */
(function () {
  const ICON_SHARE = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-lucide-share-icon-lucide-share"><path d="M12 2v13" /><path d="m16 6-4-4-4 4" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /></svg>`;

  const ICON_MORE = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-lucide-ellipsis-icon-lucide-ellipsis"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>`;

  function cardTemplate(item) {
    return `
      <div class="cyber-pack__container">
        <img src="${item.src}" alt="${item.alt}" class="cyber-pack__images">
        <div class="cyber-pack__overlay">
          <button class="cyber-pack__btn-save">Save</button>
          <div class="cyber-pack__overlay-bottom">
            <button class="cyber-pack__btn-open">Open in...</button>
            <div class="cyber-pack__btn-container">
              <button class="cyber-pack__btn-share" aria-label="Share">${ICON_SHARE}</button>
              <button class="cyber-pack__btn-more" aria-label="More options">${ICON_MORE}</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderCards(data, containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) {
      console.warn(`render-cards: container "${containerSelector}" not found.`);
      return;
    }
    container.innerHTML = data.map(cardTemplate).join("");
  }

  // Экспортируем в глобальную область видимости, как это уже сделано в cyber-grid.js
  window.renderCyberCards = renderCards;
})();
