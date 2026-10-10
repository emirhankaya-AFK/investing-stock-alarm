# Stock Alarm and Tracking Station with Mobile Notifications

[English](#english) | [Türkçe](#türkçe) | [Deutsch](#deutsch)

## English<a name="english"></a>

### Purpose
A private, ad‑free financial dashboard that tracks BIST, global equities, and crypto assets and sends a mobile push notification when a configured target level is reached.

### Verified Features
- Unlimited alarms with custom notes  
- Mobile notifications via ntfy.sh or Telegram  
- Browser‑generated alert sounds using the Web Audio API  
- Live price cards with visual direction indicators  
- Local JSON storage for alarms, history, and settings  

### Stack
- **Runtime:** Node.js (server.js)  
- **Frontend:** HTML (public/index.html), CSS (public/index.css), JavaScript (public/app.js)  
- **Data:** JSON files in the `data/` directory (db.json, watchlist.json)  
- **Package management:** npm (package.json, package-lock.json)  

### Setup & Usage
```bash
npm install
npm start
```
After the server starts, open `http://localhost:3000` in a browser.

### Testing
No explicit testing instructions are provided in the repository.

### Limitations
- Market data and alerts may be delayed or unavailable.  
- This software is not investment advice.

---

## Türkçe<a name="türkçe"></a>

### Amaç
BIST, küresel hisse senedi ve kripto varlıklarını izleyen, hedef seviye ulaşıldığında mobil push bildirim gönderen özel, reklamsız bir finans panosu.

### Doğrulanmış Özellikler
- Özelleştirilebilir notalarla sınırsız alarm  
- ntfy.sh veya Telegram üzerinden mobil bildirim  
- Web Audio API ile tarayıcı tarafından üretilen alarm sesleri  
- Yön göstergeli canlı fiyat kartları  
- Alarmlar, geçmiş ve ayarlar için yerel JSON depolama (data/db.json, data/watchlist.json)  

### Yığın
- **Çalışma Zamanı:** Node.js (server.js)  
- **Ön uç:** HTML (public/index.html), CSS (public/index.css), JavaScript (public/app.js)  
- **Veri:** `data/` klasöründeki JSON dosyaları  
- **Paket Yönetimi:** npm (package.json, package-lock.json)  

### Kurulum & Kullanım
```bash
npm install
npm start
```
Sunucu başlatıldıktan sonra tarayıcıda `http://localhost:3000` adresini açın.

### Test
Depoda açık talimatlı bir test süreci bulunmamaktadır.

### Sınırlamalar
- Piyasa verileri ve bildirimler gecikebilir veya kullanılamayabilir.  
- Bu yazılım yatırım tavsiyesi değildir.

---

## Deutsch<a name="deutsch"></a>

### Zweck
Eine private, werbefreie Finanz-Dashboard-Anwendung, die BIST, globale Aktien und Krypto-Assets überwacht und bei Erreichen eines konfigurierten Zielwerts eine mobile Push-Benachrichtigung sendet.

### Verifizierte Funktionen
- Unbegrenzte Alarme mit benutzerdefinierten Notizen  
- Mobile Benachrichtigungen über ntfy.sh oder Telegram  
- Browser‑generierte Alarmtöne mittels Web Audio API  
- Live‑Preiskarten mit Richtungsanzeigern  
- Lokale JSON‑Speicherung für Alarme, Verlauf und Einstellungen (data/db.json, data/watchlist.json)  

### Stack
- **Laufzeit:** Node.js (server.js)  
- **Frontend:** HTML (public/index.html), CSS (public/index.css), JavaScript (public/app.js)  
- **Daten:** JSON‑Dateien im `data/`‑Ordner  
- **Paketverwaltung:** npm (package.json, package-lock.json)  

### Einrichtung & Nutzung
```bash
npm install
npm start
```
Nach dem Start des Servers `http://localhost:3000` im Browser öffnen.

### Test
Im Repository sind keine expliziten Testanweisungen vorhanden.

### Einschränkungen
- Marktdata und Benachrichtigungen können verzögert oder nicht verfügbar sein.  
- Diese Software stellt keine Anlageberatung dar.
