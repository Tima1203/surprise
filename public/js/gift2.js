// Gift 2: Music
function showGift2() {
  const modalContent = document.getElementById('modal-content');
  
  // Берём индивидуальную гифку из guests.js, если она задана, иначе — общую images/dance.gif
  const gifSrc = currentGuest.gif || "images/dance.gif";

  modalContent.innerHTML = `
    <div class="letter-container" style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
      <h2 style="font-size: 3rem; margin-bottom: 30px;">Танцуем под новогоднюю музыку 🎵</h2>
      <div class="music-section">
        <img class="music-gif" src="${gifSrc}" alt="Новогодняя анимация">
        <div class="video-container">
          <iframe id="youtube-video" 
                  src="https://youtube.com{currentGuest.youtubeId}"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowfullscreen>
          </iframe>
        </div>
      </div>
      <div style="margin-top: 30px;">
        <button class="btn" style="font-size: 1.5rem; padding: 15px 40px;" onclick="closeModalFromGift2(event)">⬅ Вернуться</button>
      </div>
    </div>
  `;
}
