from flask import Flask, request, jsonify, send_from_directory
import sqlite3
import requests
import os
import json
from datetime import datetime

app = Flask(__name__, static_folder='public', static_url_path='')

TELEGRAM_BOT_TOKEN = "8759952302:AAEgSq8jANBKzcpv-ludV0eG9cxfDOUMddE"
TELEGRAM_CHAT_ID_FILE = "chat_id.json"

def load_chat_id():
    """Load chat_id from file if exists, otherwise None"""
    if os.path.exists(TELEGRAM_CHAT_ID_FILE):
        try:
            with open(TELEGRAM_CHAT_ID_FILE, 'r', encoding='utf-8') as f:
                data = json.load(f)
                return data.get('chat_id')
        except:
            return None
    return None

def save_chat_id(chat_id):
    """Save chat_id to file"""
    with open(TELEGRAM_CHAT_ID_FILE, 'w', encoding='utf-8') as f:
        json.dump({'chat_id': chat_id}, f, ensure_ascii=False, indent=2)

def detect_chat_id():
    """Try to detect chat_id from latest updates"""
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/getUpdates"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            data = response.json()
            if data.get('ok') and data.get('result'):
                # Get latest message with text
                for update in reversed(data['result']):
                    message = update.get('message', {})
                    chat = message.get('chat', {})
                    if chat.get('type') in ['private', 'group', 'supergroup']:
                        chat_id = chat.get('id')
                        if chat_id:
                            save_chat_id(chat_id)
                            return chat_id
        return None
    except Exception as e:
        print(f"Error detecting chat_id: {e}")
        return None

def get_or_detect_chat_id():
    """Get saved chat_id or try to detect it"""
    chat_id = load_chat_id()
    if chat_id:
        return chat_id
    
    # Try to detect
    print("Chat ID not found. Trying to detect from latest Telegram updates...")
    chat_id = detect_chat_id()
    if chat_id:
        print(f"Detected chat_id: {chat_id}. Please send a message to your bot first!")
        return chat_id
    
    print("⚠️ Could not detect chat_id. Please send a message to your bot, then restart the server.")
    return None

TELEGRAM_CHAT_ID = get_or_detect_chat_id()

# Database setup
def init_db():
    # Delete existing database
    if os.path.exists('website.db'):
        os.remove('website.db')
    
    conn = sqlite3.connect('website.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS visits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ip_address TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            gift_id INTEGER,
            from_name TEXT,
            appointment_date TEXT,
            appointment_time TEXT,
            event_description TEXT,
            meeting_place TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def send_to_telegram(message):
    if not TELEGRAM_CHAT_ID:
        print(f"⚠️ Chat ID not set. Cannot send message: {message[:100]}...")
        return
    
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    try:
        response = requests.post(url, json={
            "chat_id": TELEGRAM_CHAT_ID,
            "text": message,
            "parse_mode": "HTML"
        }, timeout=5)
        if response.status_code != 200:
            print(f"❌ Telegram error: {response.text}")
    except Exception as e:
        print(f"❌ Telegram connection error: {e}")
        pass  # Не ломаем сайт, если Telegram недоступен

@app.route('/api/check-chat-id', methods=['GET'])
def check_chat_id():
    return jsonify({"configured": bool(TELEGRAM_CHAT_ID)})

@app.route('/')
def index():
    return send_from_directory('public', 'index.html')

@app.route('/css/<path:path>')
def send_css(path):
    return send_from_directory('public/css', path)

@app.route('/js/<path:path>')
def send_js(path):
    return send_from_directory('public/js', path)

@app.route('/api/track-visit', methods=['POST'])
def track_visit():
    ip = request.remote_addr
    conn = sqlite3.connect('website.db')
    cursor = conn.cursor()
    cursor.execute('INSERT INTO visits (ip_address) VALUES (?)', [ip])
    conn.commit()
    conn.close()
    return jsonify({"success": True})

@app.route('/api/submit-gift', methods=['POST'])
def submit_gift():
    data = request.json
    print(f"Received data: {data}")
    
    gift_id = data.get('giftId')
    from_name = data.get('fromName', 'Не указано')
    appointment_date = data.get('appointmentDate')
    appointment_time = data.get('appointmentTime')
    event_description = data.get('eventDescription')
    meeting_place = data.get('meetingPlace')

    conn = sqlite3.connect('website.db')
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO submissions (gift_id, from_name, appointment_date, appointment_time, event_description, meeting_place)
        VALUES (?, ?, ?, ?, ?, ?)
    ''', [gift_id, from_name, appointment_date, appointment_time, event_description, meeting_place])
    conn.commit()
    conn.close()

    # Send to Telegram
    message = f"""📦 <b>Новая заявка из подарка #3</b>

👤 От кого: {from_name}
📅 Дата: {appointment_date or 'Не указано'}
⏱️ Время: {appointment_time or 'Не указано'}
📝 Что сделать: {event_description or 'Не указано'}
📍 Место: {meeting_place or 'Не указано'}

🤖 <i>Послано автоматически с сайта</i>"""

    send_to_telegram(message)

    return jsonify({"success": True})

if __name__ == '__main__':
    init_db()
    print("Сервер запущен на http://localhost:5000")
    print(f"Telegram Chat ID: {'Настроен ✅' if TELEGRAM_CHAT_ID else 'Не настроен ⚠️'}")
    app.run(debug=True, host='0.0.0.0', port=5000)