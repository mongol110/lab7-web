/* global dishes */

// Создаёт элемент с нужным тегом, классом и текстом
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

// Локальная копия картинки: берём путь после /images/ (например, soups/gazpacho)
function getLocalImageSrc(image) {
  const match = image.match(/\/images\/(.+)$/);
  let path = image;

  if (match) {
    path = match[1];
  } else if (/^https?:/.test(image)) {
    path = image.split('/').slice(-2).join('/');
  }

  return path.endsWith('.jpg') ? path : `${path}.jpg`;
}

// Картинка с сервера как есть; относительные пути считаем локальными файлами
function getImageSrc(image) {
  return /^https?:/.test(image) ? image : getLocalImageSrc(image);
}

// Создаёт карточку одного блюда
function createDishCard(dish) {
  const card = createElement('div', 'dish');
  card.dataset.dish = dish.keyword;

  const image = createElement('img', 'dish-img');
  image.alt = dish.name;
  // Если картинка с сервера не загрузилась, подставляем локальную
  image.addEventListener('error', () => {
    const fallback = getLocalImageSrc(dish.image);
    if (!image.src.endsWith(fallback)) {
      image.src = fallback;
    }
  }, { once: true });
  image.src = getImageSrc(dish.image);

  const button = createElement('button', 'dish-btn', 'Добавить');
  button.type = 'button';

  card.append(
    image,
    createElement('p', 'dish-price', `${dish.price}₽`),
    createElement('p', 'dish-name', dish.name),
    createElement('p', 'dish-weight', dish.count),
    button
  );

  return card;
}

// Выводит блюда категории (по алфавиту) в блок.
// Если передан kind, показываются только блюда с таким kind.
function renderDishes(container, category, kind) {
  const cards = dishes
    .filter((dish) => dish.category === category)
    .filter((dish) => !kind || dish.kind === kind)
    .sort((a, b) => a.name.localeCompare(b.name, 'ru'))
    .map(createDishCard);

  container.replaceChildren(...cards);
}

// Выводит все блюда во все блоки категорий
function displayDishes() {
  const containers = document.querySelectorAll('.dishes[data-category]');

  containers.forEach((container) => {
    const category = container.dataset.category;

    renderDishes(container, category);
  });
}

