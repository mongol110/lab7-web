/* exported dishes, loadDishes */
/* global displayDishes, createElement */

// Адрес API. Лежит рядом со страницей (api.json из темы лабораторной).
// Если заработает серверный API, достаточно заменить адрес здесь.
const API_URL = 'api.json';

// Список блюд, заполняется после ответа сервера
let dishes = [];

// Показывает сообщение об ошибке в каждом блоке с блюдами
function showLoadError() {
  document.querySelectorAll('.dishes').forEach((container) => {
    container.replaceChildren(
      createElement('p', 'dishes-error', 'Не удалось загрузить меню. Попробуйте обновить страницу.')
    );
  });
}

// Загружает блюда с сервера и выводит их на страницу
async function loadDishes() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Ошибка загрузки: ${response.status}`);
    }

    dishes = await response.json();
    displayDishes();
  } catch (error) {
    console.error(error);
    showLoadError();
  }
}
