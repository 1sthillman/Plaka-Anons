# 🎨 Özelleştirme Rehberi

Market Anons Paneli'ni kendi ihtiyaçlarınıza göre nasıl özelleştirebileceğinizi öğrenin.

---

## 📑 İçindekiler

1. [Renk Teması](#renk-teması)
2. [Font ve Tipografi](#font-ve-tipografi)
3. [Ses Dosyaları](#ses-dosyaları)
4. [Plaka Formatı](#plaka-formatı)
5. [Anons Mesajları](#anons-mesajları)
6. [UI Bileşenleri](#ui-bileşenleri)

---

## Renk Teması

### CSS Değişkenlerini Düzenleme

`index.html` dosyasındaki `<style>` bölümünde CSS değişkenlerini bulun:

```css
:root {
  /* Ana Renkler */
  --primary-color: #2196F3;      /* Mavi - Ana renk */
  --primary-dark: #1976D2;       /* Koyu mavi - Hover */
  --primary-light: #64B5F6;      /* Açık mavi - Focus */
  
  /* Durum Renkleri */
  --success-color: #4CAF50;      /* Yeşil - Başarı */
  --warning-color: #FF9800;      /* Turuncu - Uyarı */
  --danger-color: #f44336;       /* Kırmızı - Hata */
  --info-color: #00BCD4;         /* Cyan - Bilgi */
  
  /* Arka Plan */
  --bg-primary: #ffffff;         /* Beyaz - Ana arka plan */
  --bg-secondary: #f5f5f5;       /* Açık gri - İkincil */
  --bg-tertiary: #e0e0e0;        /* Gri - Üçüncül */
  
  /* Metin Renkleri */
  --text-primary: #212121;       /* Koyu gri - Ana metin */
  --text-secondary: #757575;     /* Gri - İkincil metin */
  --text-disabled: #bdbdbd;      /* Açık gri - Devre dışı */
  
  /* Gölgeler */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
  --shadow-md: 0 4px 8px rgba(0,0,0,0.15);
  --shadow-lg: 0 8px 16px rgba(0,0,0,0.2);
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
}
```

### Karanlık Mod Renkleri

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #121212;
    --bg-secondary: #1e1e1e;
    --bg-tertiary: #2a2a2a;
    
    --text-primary: #ffffff;
    --text-secondary: #b0b0b0;
    --text-disabled: #6a6a6a;
    
    --shadow-sm: 0 2px 4px rgba(0,0,0,0.3);
    --shadow-md: 0 4px 8px rgba(0,0,0,0.4);
    --shadow-lg: 0 8px 16px rgba(0,0,0,0.5);
  }
}
```

### Özel Tema Örnekleri

#### 1. Yeşil Tema (Eko Market)

```css
:root {
  --primary-color: #4CAF50;      /* Yeşil */
  --primary-dark: #388E3C;
  --primary-light: #81C784;
  --success-color: #8BC34A;
  --bg-secondary: #E8F5E9;
}
```

#### 2. Turuncu Tema (Modern Market)

```css
:root {
  --primary-color: #FF9800;      /* Turuncu */
  --primary-dark: #F57C00;
  --primary-light: #FFB74D;
  --success-color: #FFC107;
  --bg-secondary: #FFF3E0;
}
```

#### 3. Mor Tema (Premium Market)

```css
:root {
  --primary-color: #9C27B0;      /* Mor */
  --primary-dark: #7B1FA2;
  --primary-light: #BA68C8;
  --success-color: #AB47BC;
  --bg-secondary: #F3E5F5;
}
```

---

## Font ve Tipografi

### Font Değiştirme

Mevcut font: **Barlow** (Google Fonts, gömülü)

Yeni font eklemek için:

```css
/* 1. Font Import */
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');

/* 2. Font Kullanımı */
:root {
  --font-primary: 'Roboto', sans-serif;
  --font-secondary: 'Barlow', sans-serif;
}

body {
  font-family: var(--font-primary);
}
```

### Font Boyutları

```css
:root {
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-md: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 20px;
  --font-size-2xl: 24px;
  --font-size-3xl: 30px;
  --font-size-4xl: 36px;
}

/* Kullanım */
.title {
  font-size: var(--font-size-3xl);
}

.button {
  font-size: var(--font-size-md);
}
```

### Font Kalınlıkları

```css
:root {
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

---

## Ses Dosyaları

### Yeni Ses Ekleme

#### Adım 1: Ses Dosyasını Hazırlayın

Önerilen format:
- Format: MP3
- Bitrate: 128kbps
- Sample Rate: 44.1kHz
- Kanal: Mono
- Süre: 0.5-2 saniye

#### Adım 2: Base64'e Çevirin

Online araçlar:
- https://www.base64encode.org/
- https://base64.guru/converter/encode/audio

Veya komut satırı:
```bash
# Linux/Mac
base64 -i ses.mp3 -o ses.txt

# Windows PowerShell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("ses.mp3")) > ses.txt
```

#### Adım 3: JavaScript'e Ekleyin

```javascript
const sounds = {
  // Mevcut sesler...
  
  // Yeni sesleriniz
  "yeni_ses": "data:audio/mpeg;base64,YOUR_BASE64_HERE",
  "diger_ses": "data:audio/mpeg;base64,YOUR_BASE64_HERE"
};
```

### Ses Değiştirme

Mevcut bir sesi değiştirmek için:

```javascript
// Eski
sounds["A"] = "data:audio/mpeg;base64,ESKI_BASE64";

// Yeni
sounds["A"] = "data:audio/mpeg;base64,YENI_BASE64";
```

### Ses Grubu Ekleme

```javascript
// Örnek: İngilizce sesler
const soundsEN = {
  "0": "data:audio/mpeg;base64,...",
  "1": "data:audio/mpeg;base64,...",
  // ...
  "plate": "data:audio/mpeg;base64,...",
  "ready": "data:audio/mpeg;base64,..."
};

// Kullanım
function announceInEnglish(plate) {
  const sequence = [
    // Plaka parse
    ...parsePlate(plate).ilKodu.split('').map(d => soundsEN[d]),
    soundsEN["plate"],
    soundsEN["ready"]
  ];
  playSequence(sequence);
}
```

---

## Plaka Formatı

### Mevcut Format

```javascript
// Türk plaka formatı: 34ABC123
const plateRegex = /^(0[1-9]|[1-7][0-9]|8[01])([A-Z]{1,3})(\d{1,4})$/;
```

### Özel Format Tanımlama

#### Örnek 1: Sadece İstanbul (34)

```javascript
function validateIstanbulPlate(plate) {
  const regex = /^(34)([A-Z]{1,3})(\d{1,4})$/;
  return regex.test(plate);
}
```

#### Örnek 2: Farklı Ülke Formatı

```javascript
// Almanya: B-AB-1234
function validateGermanPlate(plate) {
  const regex = /^([A-Z]{1,3})-([A-Z]{1,2})-(\d{1,4})$/;
  return regex.test(plate);
}

// Parse
function parseGermanPlate(plate) {
  const match = plate.match(/^([A-Z]{1,3})-([A-Z]{1,2})-(\d{1,4})$/);
  if (!match) return null;
  
  return {
    city: match[1],      // B (Berlin)
    letters: match[2],   // AB
    numbers: match[3],   // 1234
    full: plate
  };
}
```

#### Örnek 3: Basit Format

```javascript
// Basit: ABC123
function validateSimplePlate(plate) {
  const regex = /^([A-Z]{3})(\d{3})$/;
  return regex.test(plate);
}
```

### Plaka UI Değiştirme

HTML bölümünü düzenleyin:

```html
<!-- Türk Plakası (Mevcut) -->
<div class="plate-input">
  <input type="text" id="plateInput" placeholder="34ABC123" maxlength="9">
</div>

<!-- Almanya Plakası -->
<div class="plate-input">
  <input type="text" id="city" placeholder="B" maxlength="3">
  <span>-</span>
  <input type="text" id="letters" placeholder="AB" maxlength="2">
  <span>-</span>
  <input type="text" id="numbers" placeholder="1234" maxlength="4">
</div>

<!-- Basit Plaka -->
<div class="plate-input">
  <input type="text" id="plateInput" placeholder="ABC123" maxlength="6">
</div>
```

---

## Anons Mesajları

### Yeni Mesaj Ekleme

#### HTML'de Seçenek Ekleme

```html
<select id="messageSelect">
  <option value="">Anons mesajını seçin</option>
  <option value="cikisa_hazirlaniyor">🚗 Aracınız çıkışa hazırlanıyor</option>
  <option value="yolda">⚠️ Aracınız yolda</option>
  <option value="hazir">🏁 Aracınız hazır</option>
  
  <!-- Yeni mesajlar -->
  <option value="bekliyor">⏰ Aracınız sizi bekliyor</option>
  <option value="teslime_hazir">📦 Teslime hazır</option>
  <option value="1_dakika">🕐 1 dakika içinde hazır</option>
  
  <option value="custom">✏️ Özel mesaj</option>
</select>
```

#### JavaScript'te Ses Ekleme

```javascript
// Yeni kelimeler için ses ekle
sounds["bekliyor"] = "data:audio/mpeg;base64,...";
sounds["teslime_hazır"] = "data:audio/mpeg;base64,...";
sounds["1_dakika"] = "data:audio/mpeg;base64,...";
sounds["içinde"] = "data:audio/mpeg;base64,...";

// Mesaj oluşturma
function buildMessage(messageType) {
  const baseSequence = [...plateSequence, "plakalı", "aracınız"];
  
  switch(messageType) {
    case "bekliyor":
      return [...baseSequence, "bekliyor"];
    
    case "teslime_hazir":
      return [...baseSequence, "teslime_hazır"];
    
    case "1_dakika":
      return [...baseSequence, "1_dakika", "içinde", "hazır"];
    
    default:
      return baseSequence;
  }
}
```

### Çoklu Dil Desteği

```javascript
const messages = {
  tr: {
    cikisa_hazirlaniyor: ["plakalı", "aracınız", "çıkışa_hazırlanıyor"],
    yolda: ["plakalı", "aracınız", "yolda"],
    hazir: ["plakalı", "aracınız", "hazır"]
  },
  en: {
    cikisa_hazirlaniyor: ["plate", "your_vehicle", "preparing"],
    yolda: ["plate", "your_vehicle", "on_way"],
    hazir: ["plate", "your_vehicle", "ready"]
  }
};

// Kullanım
function announce(plate, messageType, lang = 'tr') {
  const sequence = [
    ...parsePlate(plate),
    ...messages[lang][messageType]
  ];
  playSequence(sequence);
}
```

---

## UI Bileşenleri

### Logo Ekleme

```html
<div class="logo-container">
  <img src="logo.png" alt="Market Logo">
  <h1>Market Anons Paneli</h1>
</div>
```

```css
.logo-container {
  text-align: center;
  margin-bottom: var(--spacing-lg);
}

.logo-container img {
  max-width: 150px;
  margin-bottom: var(--spacing-sm);
}
```

### Yeni Buton Ekleme

```html
<div class="button-group">
  <button id="announceBtn" class="btn btn-primary">🔊 ANONS YAP</button>
  <button id="testBtn" class="btn btn-secondary">🔊 TEST</button>
  <button id="clearBtn" class="btn btn-outline">🗑️ TEMİZLE</button>
</div>
```

```css
.button-group {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: var(--primary-color);
  color: white;
}

.btn-secondary {
  background: var(--success-color);
  color: white;
}

.btn-outline {
  background: transparent;
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
}
```

### İstatistik Paneli

```html
<div class="stats-panel">
  <div class="stat-item">
    <span class="stat-value" id="totalAnnouncements">0</span>
    <span class="stat-label">Toplam Anons</span>
  </div>
  <div class="stat-item">
    <span class="stat-value" id="todayAnnouncements">0</span>
    <span class="stat-label">Bugün</span>
  </div>
  <div class="stat-item">
    <span class="stat-value" id="lastPlate">-</span>
    <span class="stat-label">Son Plaka</span>
  </div>
</div>
```

```css
.stats-panel {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.stat-item {
  text-align: center;
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
}

.stat-value {
  display: block;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--primary-color);
}

.stat-label {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-top: var(--spacing-xs);
}
```

```javascript
// İstatistik güncelleme
let totalAnnouncements = 0;
let todayAnnouncements = 0;
let lastPlate = '';

function updateStats(plate) {
  totalAnnouncements++;
  todayAnnouncements++;
  lastPlate = plate;
  
  document.getElementById('totalAnnouncements').textContent = totalAnnouncements;
  document.getElementById('todayAnnouncements').textContent = todayAnnouncements;
  document.getElementById('lastPlate').textContent = lastPlate;
  
  // LocalStorage'a kaydet
  localStorage.setItem('stats', JSON.stringify({
    total: totalAnnouncements,
    today: todayAnnouncements,
    last: lastPlate,
    date: new Date().toDateString()
  }));
}
```

### Favori Plakalar

```html
<div class="favorites-section">
  <h3>⭐ Favori Plakalar</h3>
  <div id="favoritesList"></div>
  <button id="addFavoriteBtn" class="btn btn-outline">+ Favorilere Ekle</button>
</div>
```

```javascript
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

function addToFavorites(plate) {
  if (!favorites.includes(plate)) {
    favorites.push(plate);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderFavorites();
  }
}

function renderFavorites() {
  const list = document.getElementById('favoritesList');
  list.innerHTML = favorites.map(plate => `
    <div class="favorite-item">
      <span>${plate}</span>
      <button onclick="usePlate('${plate}')">Kullan</button>
      <button onclick="removeFavorite('${plate}')">×</button>
    </div>
  `).join('');
}

function usePlate(plate) {
  document.getElementById('plateInput').value = plate;
}

function removeFavorite(plate) {
  favorites = favorites.filter(p => p !== plate);
  localStorage.setItem('favorites', JSON.stringify(favorites));
  renderFavorites();
}
```

---

## Responsive Tasarım

### Mobil Optimizasyonu

```css
/* Tablet ve altı */
@media (max-width: 768px) {
  .container {
    padding: var(--spacing-md);
    max-width: 100%;
  }
  
  .plate-input {
    font-size: var(--font-size-2xl);
  }
  
  button {
    width: 100%;
    padding: 16px;
    font-size: var(--font-size-lg);
  }
  
  .stats-panel {
    grid-template-columns: 1fr;
  }
}

/* Mobil */
@media (max-width: 480px) {
  :root {
    --font-size-3xl: 24px;
    --font-size-2xl: 20px;
  }
  
  .plate-input {
    padding: var(--spacing-sm);
  }
}
```

---

## Örnek Özelleştirmeler

### Market Zinciri Teması

```css
/* CarrefourSA teması */
:root {
  --primary-color: #0057A0;      /* Carrefour mavisi */
  --success-color: #E20714;      /* Carrefour kırmızısı */
  --bg-secondary: #F0F8FF;
}

/* Migros teması */
:root {
  --primary-color: #FF6600;      /* Migros turuncusu */
  --success-color: #FFB800;
  --bg-secondary: #FFF5E6;
}

/* BİM teması */
:root {
  --primary-color: #004990;      /* BİM mavisi */
  --success-color: #FFD700;      /* Sarı */
  --bg-secondary: #E6F2FF;
}
```

---

**Son Güncelleme:** 2024
