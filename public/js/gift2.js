// Gift 2: Music
let youtubePlayer = null;

function showGift2() {
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <h2 style="font-size: 3rem; margin-bottom: 30px;">Танцуем под новогоднюю музыку 🎵</h2>
    <div class="music-section">
      <div class="vinyl-container">
        <div class="vinyl" id="vinyl"></div>
        <button class="play-btn" id="play-btn">▶</button>
      </div>
      <div class="video-container">
        <iframe id="youtube-video" 
                src="https://www.youtube.com/embed/3l8bfyXuZI8?enablejsapi=1&mute=1" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
        </iframe>
      </div>
    </div>
    <div style="margin-top: 30px;">
      <button class="btn" style="font-size: 1.5rem; padding: 15px 40px;" onclick="closeModalFromGift2(event)">⬅ Вернуться</button>
    </div>
  `;
  
  initYouTube();
}

function initYouTube() {
  if (typeof YT === 'undefined') {
    setTimeout(initYouTube, 500);
    return;
  }

  const iframe = document.getElementById('youtube-video');
  if (!iframe) return;

  youtubePlayer = new YT.Player(iframe, {
    events: {
      'onStateChange': function(event) {
        const vinyl = document.getElementById('vinyl');
        if (event.data === YT.PlayerState.PLAYING) {
          vinyl.classList.add('playing');
        } else {
          vinyl.classList.remove('playing');
        }
      }
    }
  });

  const playBtn = document.getElementById('play-btn');
  const vinyl = document.getElementById('vinyl');
  
  if (playBtn && vinyl) {
    playBtn.addEventListener('click', function() {
      if (youtubePlayer && youtubePlayer.getPlayerState() === YT.PlayerState.PLAYING) {
        youtubePlayer.pauseVideo();
        vinyl.classList.remove('playing');
      } else if (youtubePlayer) {
        youtubePlayer.playVideo();
        vinyl.classList.add('playing');
      }
    });
  }
}