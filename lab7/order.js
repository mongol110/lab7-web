/* global dishes, createElement */

// Категории в том порядке, в котором они выводятся в заказе
const categories = [
  { key: 'soup', title: 'Суп', empty: 'Блюдо не выбрано' },
  { key: 'main', title: 'Главное блюдо', empty: 'Блюдо не выбрано' },
  { key: 'salad', title: 'Салат/стартер', empty: 'Блюдо не выбрано' },
  { key: 'drink', title: 'Напиток', empty: 'Напиток не выбран' },
  { key: 'dessert', title: 'Десерт', empty: 'Десерт не выбран' }
];

// Выбранное блюдо в каждой категории (null, если не выбрано)
const selected = { soup: null, main: null, salad: null, drink: null, dessert: null };

const form = document.querySelector('.order-form');
const summary = document.getElementById('order-summary');

// Блок «Суп / Гаспачо 195₽»
function createOrderItem(title, text) {
  const item = createElement('div', 'order-item', '');
  item.append(
    createElement('p', 'order-category', title),
    createElement('p', 'order-dish', text)
  );
  return item;
}

// Блок «Стоимость заказа»
function createOrderTotal(total) {
  const item = createElement('div', 'order-item', '');
  item.append(
    createElement('p', 'order-category', 'Стоимость заказа'),
    createElement('p', 'order-total', `${total}₽`)
  );
  return item;
}

// Записывает keyword выбранных блюд в скрытые поля формы
function updateHiddenFields() {
  categories.forEach((category) => {
    const field = form.elements[category.key];
    const dish = selected[category.key];
    field.value = dish ? dish.keyword : '';
  });
}

// Подсвечивает карточки выбранных блюд
function updateCards() {
  document.querySelectorAll('.dish').forEach((card) => {
    const dish = selected[card.closest('.dishes').dataset.category];
    const isSelected = dish !== null && dish.keyword === card.dataset.dish;
    card.classList.toggle('dish-selected', isSelected);
  });
}

// Перерисовывает раздел «Ваш заказ» и считает итоговую стоимость
function updateOrder() {
  const chosen = categories.filter((category) => selected[category.key]);

  if (chosen.length === 0) {
    summary.replaceChildren(createElement('p', 'order-empty', 'Ничего не выбрано'));
  } else {
    const items = categories.map((category) => {
      const dish = selected[category.key];
      const text = dish ? `${dish.name} ${dish.price}₽` : category.empty;
      return createOrderItem(category.title, text);
    });

    const total = chosen.reduce((sum, category) => sum + selected[category.key].price, 0);
    items.push(createOrderTotal(total));
    summary.replaceChildren(...items);
  }

  updateCards();
  updateHiddenFields();
}

// Клик по кнопке «Добавить» в карточке блюда
function onDishClick(event) {
  const button = event.target.closest('.dish-btn');
  if (!button) {
    return;
  }

  const card = button.closest('.dish');
  const dish = dishes.find((item) => item.keyword === card.dataset.dish);
  selected[dish.category] = dish;
  updateOrder();
}

// Кнопка «Сбросить» очищает и выбранные блюда
function onFormReset() {
  categories.forEach((category) => {
    selected[category.key] = null;
  });
  updateOrder();
}

document.querySelectorAll('.dishes').forEach((container) => {
  container.addEventListener('click', onDishClick);
});
form.addEventListener('reset', onFormReset);

updateOrder();
