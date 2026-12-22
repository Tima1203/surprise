// Gift 3: Letter
function showGift3() {
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <div class="letter-container">
      <h2 style="font-size: 2.5rem; margin-bottom: 20px; text-align: center;">Моё новогоднее пожелание 💌</h2>
      <div class="letter-content">
        <p><strong>Дорогой(ая) [Имя],</strong></p>
        <p>С наступающим Новым годом! 🎄✨</p>
        <p>Пусть этот год будет наполнен:</p>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>Счастьем и здоровьем</li>
          <li>Любовью и теплом близких</li>
          <li>Невероятными приключениями</li>
          <li>Реализацией самых смелых мечт</li>
          <li>И пусть каждый день приносит повод для улыбки! 😊</li>
        </ul>
        <p>Спасибо, что ты есть в моей жизни! Пусть наша любовь будет такой же яркой и тёплой, как и это волшебное время года. 🎅❤️</p>
        <p style="text-align: right; margin-top: 20px;">С любовью, <br>Твой [Имя]</p>
      </div>

      <button id="appointment-btn" class="send-btn">📅 Назначить встречу</button>
      <div id="appointment-form-container" style="display: none; margin-top: 20px;">
        <h3 style="font-size: 2rem; margin-bottom: 20px;">Составим план встречи 🗓️</h3>
        <form id="appointment-form" class="appointment-form">
          <div class="form-group">
            <label for="from-name">От кого:</label>
            <input type="text" id="from-name" placeholder="Напиши как тебя зовут" required>
          </div>
          <div class="form-group">
            <label for="appointment-date">Дата встречи:</label>
            <input type="date" id="appointment-date" required>
          </div>
          <div class="form-group">
            <label for="appointment-time">Время:</label>
            <input type="time" id="appointment-time" required>
          </div>
          <div class="form-group">
            <label for="event-description">Что хотим сделать:</label>
            <textarea id="event-description" placeholder="Например: погулять в парке, посмотреть на огни, сходить в кино..."></textarea>
          </div>
          <div class="form-group">
            <label for="meeting-place">Куда сходим:</label>
            <input type="text" id="meeting-place" placeholder="Напишите место вручную...">
          </div>
          <button type="submit" class="send-btn">Отправить</button>
        </form>
      </div>
    </div>
    <div style="margin-top: 30px;">
      <button class="btn" style="font-size: 1.5rem; padding: 15px 40px;" onclick="closeModalFromGift3(event)">⬅ Вернуться</button>
    </div>
  `;

  setupAppointmentForm();
}

function setupAppointmentForm() {
  // Setup appointment button toggle
  const appointmentBtn = document.getElementById('appointment-btn');
  const appointmentFormContainer = document.getElementById('appointment-form-container');
  
  if (appointmentBtn && appointmentFormContainer) {
    appointmentBtn.addEventListener('click', () => {
      appointmentFormContainer.style.display = 
        appointmentFormContainer.style.display === 'none' ? 'block' : 'none';
      appointmentBtn.textContent = 
        appointmentFormContainer.style.display === 'block' ? '❌ Отменить' : '📅 Назначить встречу';
    });
  }

  const form = document.getElementById('appointment-form');
  if (!form) return;

  const today = new Date().toISOString().split('T')[0];
  document.getElementById('appointment-date').min = today;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const fromName = document.getElementById('from-name').value.trim();
    const appointmentDate = document.getElementById('appointment-date').value;
    const appointmentTime = document.getElementById('appointment-time').value;
    const eventDescription = document.getElementById('event-description').value.trim();
    const meetingPlace = document.getElementById('meeting-place').value.trim();

    // Validate required fields
    if (!fromName || !appointmentDate || !appointmentTime) {
      alert('Пожалуйста, заполните обязательные поля: от кого, дату и время!');
      return;
    }

    console.log('From name:', fromName);
    console.log('Appointment date:', appointmentDate);
    console.log('Appointment time:', appointmentTime);

    // Send to server
    try {
      const response = await fetch('/api/submit-gift', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          giftId: 3,
          fromName: fromName,
          appointmentDate: appointmentDate,
          appointmentTime: appointmentTime,
          eventDescription: eventDescription,
          meetingPlace: meetingPlace
        })
      });

      console.log('Response status:', response.status);
      
      if (response.ok) {
        const mail = document.getElementById('mail');
        mail.classList.add('active');
        
        setTimeout(() => {
          mail.classList.remove('active');
          alert('Письмо отправлено! Мы встретимся! 🎄❤️');
        }, 3000);
      } else {
        const errorText = await response.text();
        console.error('Server error response:', errorText);
        alert('Ошибка при отправке: ' + errorText);
      }
    } catch (err) {
      console.error('Ошибка отправки:', err);
      alert('Ошибка при отправке. Проверьте интернет и попробуйте позже. ' + err.message);
    }
  });
}