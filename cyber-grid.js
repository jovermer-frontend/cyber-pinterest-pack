/**
 * CyberPinterestGrid - Автономный компонент пинтерест-сетки
 * Инициализирует Masonry и адаптирует под контейнер
 */
(function () {
  function initCyberGrid(options = {}) {
    const gridSelector = options.gridSelector || ".cyber-pack__grid";
    const itemSelector = options.itemSelector || ".cyber-pack__container";
    const columnWidth = options.columnWidth || 280;
    const gutter = options.gutter || 16;

    const grid = document.querySelector(gridSelector);

    if (!grid) {
      console.warn("CyberPinterestGrid: Grid element not found.");
      return;
    }

    // Функция задержки для оптимизации ресайза
    function debounce(func, wait) {
      let timeout;
      return function () {
        clearTimeout(timeout);
        timeout = setTimeout(func, wait);
      };
    }

    // Проверяем наличие библиотек Masonry и imagesLoaded
    if (typeof Masonry === "undefined" || typeof imagesLoaded === "undefined") {
      console.error(
        "CyberPinterestGrid: Masonry or imagesLoaded library is missing!",
      );
      return;
    }

    const msnry = new Masonry(grid, {
      itemSelector: itemSelector,
      columnWidth: columnWidth,
      gutter: gutter,
      fitWidth: true,
    });

    const debouncedLayout = debounce(function () {
      msnry.layout();
    }, 200);

    window.addEventListener("resize", debouncedLayout);

    imagesLoaded(grid).on("always", function () {
      msnry.layout();
    });

    imagesLoaded(grid).on("progress", function () {
      msnry.layout();
    });

    // Возвращаем объект для управления (если понадобится)
    return msnry;
  }

  // Экспортируем в глобальную область видимости
  window.initCyberGrid = initCyberGrid;
})();

// АВТОМАТИЧЕСКИЙ ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
document.addEventListener("DOMContentLoaded", function () {
  // Сначала генерируем карточки из данных, потом уже раскладываем Masonry —
  // иначе Masonry инициализируется на пустом контейнере.
  if (window.renderCyberCards && window.cyberPackCards) {
    window.renderCyberCards(window.cyberPackCards, ".cyber-pack__grid");
  }

  window.initCyberGrid({
    gridSelector: ".cyber-pack__grid",
    itemSelector: ".cyber-pack__container",
    columnWidth: 280,
    gutter: 16,
  });
});
