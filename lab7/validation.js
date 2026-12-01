/* global form, selected */

// Доступные для заказа комбо (состав без десерта — его можно добавить к любому)
const combos = [
  ['soup', 'main', 'salad', 'drink'],
  ['soup', 'main', 'drink'],
  ['soup', 'salad', 'drink'],
  ['main', 'salad', 'drink'],
  ['main', 'drink']
];

const comboCategories = ['soup', 'main', 'salad', 'drink'];

// Совпадает ли выбранный набор с одним из комбо
function isValidCombo(chosen) {
  return combos.some((combo) => (
    combo.length === chosen.length && combo.every((key) => chosen.includes(key))
  ));
}

// Возвращает текст уведомления или null, если заказ можно оформлять
function getOrderError() {
  const chosen = comboCategories.filter((key) => selected[key]);
  const hasDessert = selected.dessert !== null;

  if (chosen.length === 0 && !hasDessert) {
    return 'Ничего не выбрано. Выберите блюда для заказа';
  }

  if (isValidCombo(chosen)) {
    return null;
  }

  const hasSoup = chosen.includes('soup');
  const hasMain = chosen.includes('main');
  const hasSalad = chosen.includes('salad');

  if (hasSalad && !hasSoup && !hasMain) {
    return 'Выберите суп или главное блюдо';
  }
  if (!hasSoup && !hasMain && !hasSalad) {
    return 'Выберите главное блюдо';
  }
  if (hasSoup && !hasMain && !hasSalad) {
    return 'Выберите главное блюдо/салат/стартер';
  }
  return 'Выберите напиток';
}

// Закрывает уведомление, если оно уже открыто
function closeNotification() {
  document.querySelectorAll('.notification').forEach((item) => item.remove());
}

// Динамически создаёт уведомление поверх страницы
function showNotification(text) {
  closeNotification();

  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.setAttribute('role', 'alertdialog');

  const message = document.createElement('p');
  message.className = 'notification-text';
  message.textContent = text;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'notification-btn';
  button.textContent = 'Окей 👌';
  button.addEventListener('click', closeNotification);

  notification.append(message, button);
  document.body.append(notification);
  button.focus();
}

form.addEventListener('submit', (event) => {
  const error = getOrderError();

  if (error) {
    event.preventDefault();
    showNotification(error);
    return;
  }

  // Состав заказа верный — дальше обычная проверка полей формы
  if (!form.reportValidity()) {
    event.preventDefault();
  }
});
