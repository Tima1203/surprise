const GUESTS_DATA = {
  // Вариант по умолчанию (если открыть сайт без ?to=...)
  default: {
    name: "Дорогой друг",
    sender: "Твой тайный Санта",
    photos: [
      "images/default/1.jpg",
      "images/default/2.jpg",
      "images/default/3.jpg",
      "images/default/4.jpg"
    ],
    youtubeId: "3l8bfyXuZI8",
    letterText: `
      <p>С наступающим Новым годом! 🎄✨</p>
      <p>Пусть этот год будет наполнен счастьем, здоровьем, теплом близких и реализацией самых смелых мечт! 😊</p>
    `
  },

  // Ссылка: https://pythonanywhere.com
  artem: {
    name: "Дорогая Артём",
    sender: "Твой Саша",
    photos: [
      "images/artem1/1.jpg",
      "images/artem2/2.jpg",
      "images/artem3/3.jpg",
      "images/artem4/4.jpg"
    ],
    youtubeId: "3l8bfyXuZI8",
    letterText: `
      <p>С наступающим Новым годом! 🎄✨</p>
      <p>Спасибо, что ты есть в моей жизни! Пусть наша дружба будет 
      такой же яркой и тёплой, как и это волшебное время года. 🎅❤️</p>
    `
  },

  // Ссылка: https://pythonanywhere.com
  tima: {
    name: "Дружище Макс",
    sender: "Саша",
    photos: [
      "images/tima1/1.jpg",
      "images/tima2/2.jpg",
      "images/tima3/3.jpg",
      "images/tima4/4.jpg"
    ],
    youtubeId: "9bZkp7q19f0",
    letterText: `
      <p>Макс, с наступающим! 🎅🔥</p>
      <p>Желаю в новом году мощных проектов, крепкого здоровья и крутых путешествий!</p>
    `
  }
};

const urlParams = new URLSearchParams(window.location.search);
const guestKey = urlParams.get('to');
const currentGuest = GUESTS_DATA[guestKey] || GUESTS_DATA.default;
