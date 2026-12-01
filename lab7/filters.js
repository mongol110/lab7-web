/* global renderDishes, updateCards */

// Выбранный фильтр в каждой категории (null — фильтр не выбран)
const activeFilters = {};

// Клик по кнопке-фильтру
function onFilterClick(event) {
  const button = event.target.closest('.filter-btn');
  if (!button) {
    return;
  }

  const filters = button.closest('.filters');
  const category = filters.dataset.category;
  const container = document.querySelector(`.dishes[data-category="${category}"]`);
  const kind = button.dataset.kind;
  const wasActive = button.classList.contains('active');

  // Сбрасываем подсветку у всех фильтров категории
  filters.querySelectorAll('.filter-btn').forEach((item) => {
    item.classList.remove('active');
  });

  // Повторный клик по активному фильтру снимает его
  if (wasActive) {
    activeFilters[category] = null;
    renderDishes(container, category);
  } else {
    button.classList.add('active');
    activeFilters[category] = kind;
    renderDishes(container, category, kind);
  }

  // Выбранное ранее блюдо остаётся выбранным: возвращаем подсветку карточке
  updateCards();
}

document.querySelectorAll('.filters').forEach((filters) => {
  filters.addEventListener('click', onFilterClick);
});
