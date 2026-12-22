// Gift 1: Photos
function showGift1() {
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <h2 style="font-size: 3rem; margin-bottom: 30px;">Наше время вместе 📸</h2>
    <div class="photo-gallery">
      <img class="photo" src="https://picsum.photos/300/300?random=1" alt="Фото 1">
      <img class="photo" src="https://picsum.photos/300/300?random=2" alt="Фото 2">
      <img class="photo" src="https://picsum.photos/300/300?random=3" alt="Фото 3">
      <img class="photo" src="https://picsum.photos/300/300?random=4" alt="Фото 4">
      <img class="photo" src="https://picsum.photos/300/300?random=5" alt="Фото 5">
    </div>
    <div style="margin-top: 30px;">
      <button class="btn" style="font-size: 1.5rem; padding: 15px 40px; margin-bottom: 20px;" onclick="closeModalFromGift1(event)">⬅ Вернуться</button>
    </div>
  `;
}