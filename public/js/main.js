// Constants
const noQuestions = [
  "А если не хочешь?",
  "Серьёзно?",
  "Письмо висит уже час...",
  "Ну почему не хочешь?",
  "А может всё-таки да?",
  "Ты точно не хочешь?",
  "Письмо ждёт..."
];

let noClickCount = 0;
let currentGiftId = null;
let modal = null;
let modalContent = null;

// Save state to localStorage
function saveState() {
  localStorage.setItem('websiteState', JSON.stringify({
    noClickCount: noClickCount
  }));
}

// Show modal with selected gift
function showModal(giftId) {
  if (!modal || !modalContent) return;
  currentGiftId = giftId;
  
  if (giftId === '1' && typeof showGift1 === 'function') {
    showGift1();
  } else if (giftId === '2' && typeof showGift2 === 'function') {
    showGift2();
  } else if (giftId === '3' && typeof showGift3 === 'function') {
    showGift3();
  }
  
  modal.style.display = 'flex';
}

// Snow effect
function createSnow() {
  const snowContainer = document.getElementById('snow');
  if (!snowContainer) return;
  const snowflakeCount = 100;
  
  for (let i = 0; i < snowflakeCount; i++) {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    
    const size = Math.random() * 10 + 5;
    snowflake.style.width = size + 'px';
    snowflake.style.height = size + 'px';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.top = -Math.random() * 100 + 'vh';
    snowflake.style.animationDuration = Math.random() * 5 + 5 + 's';
    snowflake.style.animationDelay = Math.random() * 5 + 's';
    
    snowContainer.appendChild(snowflake);
  }
}

// Load YouTube API
function loadYouTubeAPI() {
  const tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Document ready
document.addEventListener('DOMContentLoaded', () => {
  createSnow();
  loadYouTubeAPI();
  
  modal = document.getElementById('modal');
  modalContent = document.getElementById('modal-content');
  
  // Load saved state from localStorage
  const savedState = JSON.parse(localStorage.getItem('websiteState') || '{}');
  let savedNoClickCount = savedState.noClickCount || 0;

  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const mainContent = document.getElementById('main-content');
  const giftMenu = document.getElementById('gift-menu');
  const questionText = document.getElementById('question-text');

  // Restore question text
  if (savedNoClickCount > 0 && savedNoClickCount < noQuestions.length) {
    questionText.textContent = noQuestions[savedNoClickCount];
    noClickCount = savedNoClickCount;
  }

  // Track visit
  fetch('/api/track-visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  }).catch(err => console.error('Ошибка трекинга:', err));
  
  fetch('/api/check-chat-id')
    .then(res => res.json())
    .then(data => {
      if (!data.configured) {
        console.warn('⚠️ Chat ID не настроен. Письма не будут отправляться в Telegram.');
      }
    })
    .catch(() => console.warn('⚠️ Не удалось проверить настройки Telegram'));

  // Button interactions
  yesBtn.addEventListener('click', () => {
    yesBtn.style.transform = 'scale(1.5)';
    yesBtn.style.opacity = '0';
    setTimeout(() => {
      mainContent.style.display = 'none';
      giftMenu.style.display = 'flex';
      saveState();
    }, 500);
  });

  noBtn.addEventListener('click', () => {
    noClickCount++;
    
    if (noClickCount < noQuestions.length) {
      questionText.textContent = noQuestions[noClickCount];
      noBtn.style.transform = 'scale(0.9)';
    } else {
      noBtn.style.transform = 'scale(0.8)';
    }
    
    saveState();
  });

  // Gift cards
  document.querySelectorAll('.gift-card').forEach(card => {
    card.addEventListener('click', () => {
      const giftId = card.dataset.gift;
      showModal(giftId);
    });
  });
});

// Global close functions
window.closeModal = function(e) {
  if (!modal) return;
  if (e.target === modal || e.target.classList.contains('close-btn')) {
    modal.style.display = 'none';
    currentGiftId = null;
    document.querySelectorAll('.vinyl').forEach(vinyl => vinyl.classList.remove('playing'));
  }
};

window.closeModalFromGift1 = function(e) {
  if (e) e.stopPropagation();
  if (modal) {
    modal.style.display = 'none';
  }
  currentGiftId = null;
};

window.closeModalFromGift2 = function(e) {
  if (e) e.stopPropagation();
  if (modalContent) {
    document.querySelectorAll('.vinyl').forEach(vinyl => vinyl.classList.remove('playing'));
    modalContent.innerHTML = '';
    modal.style.display = 'none';
  }
  currentGiftId = null;
};

window.closeModalFromGift3 = function(e) {
  if (e) e.stopPropagation();
  if (modalContent) {
    modalContent.innerHTML = '';
    modal.style.display = 'none';
  }
  currentGiftId = null;
};
