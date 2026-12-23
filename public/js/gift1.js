// Gift 1: Photos
function showGift1() {
  const modalContent = document.getElementById('modal-content');
  const photosHTML = currentGuest.photos
    .map((src, index) => `<img class="photo" src="${src}" alt="Фото ${index + 1}">`)
    .join('');

  modalContent.innerHTML = `
    <div class="letter-container" style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
      <h2 style="font-size: 3rem; margin-bottom: 30px;">Наше время вместе 📸</h2>
      <div class="photo-gallery">
        ${photosHTML}
      </div>
      <div style="margin-top: 30px;">
        <button class="btn" style="font-size: 1.5rem; padding: 15px 40px; margin-bottom: 20px;" onclick="closeModalFromGift1(event)">⬅ Вернуться</button>
      </div>
    </div>
  `;
}
