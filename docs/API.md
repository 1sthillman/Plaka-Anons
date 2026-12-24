# 🔧 JavaScript API Dokümantasyonu

Market Anons Paneli'nin JavaScript API referansı.

---

## 📑 İçindekiler

1. [Genel Bakış](#genel-bakış)
2. [Veri Yapıları](#veri-yapıları)
3. [Fonksiyonlar](#fonksiyonlar)
4. [Event Listeners](#event-listeners)
5. [Örnekler](#örnekler)
6. [Özelleştirme](#özelleştirme)

---

## Genel Bakış

Uygulama, vanilla JavaScript ile yazılmıştır ve şu ana bileşenlere sahiptir:

- 🔊 **Text-to-Speech (TTS) Sistemi**: Plaka ve mesaj okuma
- 🎵 **Ses Yönetimi**: Base64 encoded ses dosyaları
- ✅ **Validasyon**: Plaka formatı kontrolü
- 🎨 **UI Yönetimi**: Görsel geri bildirim

---

## Veri Yapıları

### Ses Sözlüğü

```javascript
const sounds = {
  // Sayılar (0-9)
  "0": "data:audio/mpeg;base64,...",
  "1": "data:audio/mpeg;base64,...",
  // ... 2-9
  
  // Harfler (A-Z)
  "A": "data:audio/mpeg;base64,...",
  "B": "data:audio/mpeg;base64,...",
  // ... C-Z
  
  // Kelimeler
  "plakalı": "data:audio/mpeg;base64,...",
  "aracınız": "data:audio/mpeg;base64,...",
  "hazır": "data:audio/mpeg;base64,...",
  "yolda": "data:audio/mpeg;base64,...",
  "çıkışa_hazırlanıyor": "data:audio/mpeg;base64,...",
  
  // Efekt sesleri
  "ding": "data:audio/mpeg;base64,...",
  "error": "data:audio/mpeg;base64,...",
  "success": "data:audio/mpeg;base64,..."
};
```

**Kullanım:**
```javascript
// Ses çalma
const audio = new Audio(sounds["A"]);
audio.play();
```

### Plaka Objesi

```javascript
const plateObject = {
  ilKodu: "34",      // 2 haneli il kodu (01-81)
  harfler: "ABC",    // 1-3 harf (A-Z)
  numaralar: "123"   // 1-4 rakam (0-9999)
};
```

### Mesaj Tipleri

```javascript
const messageTypes = {
  HAZIRLANYOR: "cikisa_hazirlaniyor",
  YOLDA: "yolda",
  HAZIR: "hazir",
  CUSTOM: "custom"
};
```

---

## Fonksiyonlar

### 1. validatePlate()

Plaka formatını doğrular.

**Syntax:**
```javascript
validatePlate(plateString)
```

**Parametreler:**
- `plateString` (string): Kontrol edilecek plaka metni

**Dönüş Değeri:**
- `true`: Plaka geçerli
- `false`: Plaka geçersiz

**Plaka Format Kuralları:**
```regex
/^(0[1-9]|[1-7][0-9]|8[01])([A-Z]{1,3})(\d{1,4})$/
```

**Örnek:**
```javascript
validatePlate("34ABC123");  // true
validatePlate("34abc123");  // true (otomatik büyük harfe çevrilir)
validatePlate("00ABC123");  // false (il kodu geçersiz)
validatePlate("82ABC123");  // false (il kodu geçersiz)
validatePlate("ABC123");    // false (il kodu eksik)
```

**Validasyon Mantığı:**
```javascript
function validatePlate(plate) {
  // Temizleme
  plate = plate.trim().toUpperCase().replace(/[^0-9A-Z]/g, '');
  
  // İl kodu kontrolü (01-81)
  const ilKodu = parseInt(plate.substring(0, 2));
  if (ilKodu < 1 || ilKodu > 81) return false;
  
  // Format kontrolü
  const regex = /^(0[1-9]|[1-7][0-9]|8[01])([A-Z]{1,3})(\d{1,4})$/;
  return regex.test(plate);
}
```

---

### 2. parsePlate()

Plaka string'ini bileşenlerine ayırır.

**Syntax:**
```javascript
parsePlate(plateString)
```

**Parametreler:**
- `plateString` (string): Parse edilecek plaka

**Dönüş Değeri:**
```javascript
{
  ilKodu: string,    // "34"
  harfler: string,   // "ABC"
  numaralar: string, // "123"
  full: string       // "34ABC123"
}
```

**Örnek:**
```javascript
const plate = parsePlate("34ABC123");
console.log(plate.ilKodu);    // "34"
console.log(plate.harfler);   // "ABC"
console.log(plate.numaralar); // "123"
console.log(plate.full);      // "34ABC123"
```

**İmplementasyon:**
```javascript
function parsePlate(plate) {
  plate = plate.trim().toUpperCase().replace(/[^0-9A-Z]/g, '');
  
  const match = plate.match(/^(\d{2})([A-Z]{1,3})(\d{1,4})$/);
  if (!match) return null;
  
  return {
    ilKodu: match[1],
    harfler: match[2],
    numaralar: match[3],
    full: plate
  };
}
```

---

### 3. playSequence()

Ses dizisini sırayla çalar.

**Syntax:**
```javascript
playSequence(soundKeys, callback)
```

**Parametreler:**
- `soundKeys` (array): Çalınacak seslerin key'leri
- `callback` (function, optional): Tamamlandığında çağrılacak fonksiyon

**Örnek:**
```javascript
// "3 4 A B C 1 2 3" seslerini çal
playSequence(
  ["3", "4", "A", "B", "C", "1", "2", "3"],
  () => console.log("Plaka okundu")
);

// Mesaj oluşturma
const sequence = [
  ...plateParts,     // Plaka sesleri
  "plakalı",
  "aracınız",
  "hazır"
];
playSequence(sequence);
```

**İmplementasyon:**
```javascript
function playSequence(keys, callback) {
  let index = 0;
  
  function playNext() {
    if (index >= keys.length) {
      if (callback) callback();
      return;
    }
    
    const audio = new Audio(sounds[keys[index]]);
    audio.onended = () => {
      index++;
      setTimeout(playNext, 200); // 200ms delay
    };
    audio.onerror = () => {
      console.error(`Ses çalma hatası: ${keys[index]}`);
      index++;
      playNext();
    };
    audio.play().catch(e => {
      console.error("Audio play error:", e);
      index++;
      playNext();
    });
  }
  
  playNext();
}
```

---

### 4. announceMessage()

Plaka ve mesaj anonsu yapar.

**Syntax:**
```javascript
announceMessage(plateString, messageType, customMessage)
```

**Parametreler:**
- `plateString` (string): Anons edilecek plaka
- `messageType` (string): Mesaj tipi (hazirlanyor|yolda|hazir|custom)
- `customMessage` (string, optional): Özel mesaj metni

**Dönüş Değeri:**
- `Promise<void>`

**Örnek:**
```javascript
// Standart mesaj
await announceMessage("34ABC123", "hazir");

// Özel mesaj
await announceMessage("34ABC123", "custom", "Lütfen kasaya gelebilir misiniz");
```

**İmplementasyon:**
```javascript
async function announceMessage(plate, messageType, customText) {
  // Plaka parse
  const parsed = parsePlate(plate);
  if (!parsed) {
    throw new Error("Geçersiz plaka formatı");
  }
  
  // Ses dizisi oluştur
  const sequence = [
    // İl kodu
    ...parsed.ilKodu.split(''),
    
    // Harfler
    ...parsed.harfler.split(''),
    
    // Numaralar
    ...parsed.numaralar.split(''),
    
    // "plakalı"
    "plakalı",
    
    // "aracınız"
    "aracınız"
  ];
  
  // Mesaj ekle
  if (messageType === "custom") {
    // TTS ile özel mesaj
    sequence.push(() => speakCustomMessage(customText));
  } else {
    // Önceden tanımlı mesaj
    sequence.push(messageType);
  }
  
  // Çal
  return playSequence(sequence);
}
```

---

### 5. speakCustomMessage()

TTS ile özel mesaj okur.

**Syntax:**
```javascript
speakCustomMessage(text, options)
```

**Parametreler:**
- `text` (string): Okunacak metin
- `options` (object, optional): TTS ayarları

**Options:**
```javascript
{
  lang: "tr-TR",      // Dil
  rate: 1.0,          // Hız (0.1-10)
  pitch: 1.0,         // Perde (0-2)
  volume: 1.0         // Ses seviyesi (0-1)
}
```

**Örnek:**
```javascript
// Varsayılan ayarlarla
speakCustomMessage("Lütfen kasaya gelebilir misiniz");

// Özel ayarlarla
speakCustomMessage("Acele edin", {
  rate: 1.2,
  pitch: 1.1,
  volume: 0.9
});
```

**İmplementasyon:**
```javascript
function speakCustomMessage(text, options = {}) {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      reject(new Error("TTS desteklenmiyor"));
      return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = options.lang || 'tr-TR';
    utterance.rate = options.rate || 1.0;
    utterance.pitch = options.pitch || 1.0;
    utterance.volume = options.volume || 1.0;
    
    utterance.onend = resolve;
    utterance.onerror = reject;
    
    speechSynthesis.speak(utterance);
  });
}
```

---

### 6. showNotification()

Kullanıcıya bildirim gösterir.

**Syntax:**
```javascript
showNotification(message, type, duration)
```

**Parametreler:**
- `message` (string): Bildirim metni
- `type` (string): Bildirim tipi (success|error|warning|info)
- `duration` (number, optional): Görünme süresi (ms, default: 3000)

**Örnek:**
```javascript
showNotification("Anons başarılı!", "success");
showNotification("Plaka formatı hatalı", "error", 5000);
showNotification("Ses çalamıyor", "warning");
```

**İmplementasyon:**
```javascript
function showNotification(message, type = 'info', duration = 3000) {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    animation: slideIn 0.3s ease-out;
    z-index: 10000;
  `;
  
  // Renk
  const colors = {
    success: '#4CAF50',
    error: '#f44336',
    warning: '#FF9800',
    info: '#2196F3'
  };
  notification.style.backgroundColor = colors[type] || colors.info;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-in';
    setTimeout(() => notification.remove(), 300);
  }, duration);
}
```

---

## Event Listeners

### Plaka Input Event

```javascript
document.getElementById('plateInput').addEventListener('input', function(e) {
  let value = e.target.value.toUpperCase();
  
  // Sadece harf ve rakam
  value = value.replace(/[^0-9A-Z]/g, '');
  
  // Max uzunluk: 2 (il) + 3 (harf) + 4 (numara) = 9
  if (value.length > 9) {
    value = value.substring(0, 9);
  }
  
  e.target.value = value;
  
  // Realtime validasyon
  if (value.length >= 5) {
    const isValid = validatePlate(value);
    e.target.classList.toggle('valid', isValid);
    e.target.classList.toggle('invalid', !isValid);
  }
});
```

### Mesaj Select Event

```javascript
document.getElementById('messageSelect').addEventListener('change', function(e) {
  const customMessageDiv = document.getElementById('customMessage');
  
  if (e.target.value === 'custom') {
    customMessageDiv.style.display = 'block';
    document.getElementById('customMessageText').focus();
  } else {
    customMessageDiv.style.display = 'none';
  }
});
```

### Anons Button Event

```javascript
document.getElementById('announceBtn').addEventListener('click', async function() {
  const plate = document.getElementById('plateInput').value;
  const messageType = document.getElementById('messageSelect').value;
  const customText = document.getElementById('customMessageText').value;
  
  // Validasyon
  if (!validatePlate(plate)) {
    showNotification("Lütfen geçerli bir plaka giriniz", "error");
    return;
  }
  
  if (!messageType) {
    showNotification("Lütfen bir mesaj seçin", "error");
    return;
  }
  
  if (messageType === 'custom' && !customText) {
    showNotification("Lütfen özel mesaj yazın", "error");
    return;
  }
  
  // Butonu devre dışı bırak
  this.disabled = true;
  this.textContent = "Anons yapılıyor...";
  
  try {
    // Anons yap
    await announceMessage(plate, messageType, customText);
    showNotification("Anons başarılı!", "success");
  } catch (error) {
    console.error("Anons hatası:", error);
    showNotification("Anons yapılamadı: " + error.message, "error");
  } finally {
    // Butonu etkinleştir
    this.disabled = false;
    this.textContent = "🔊 ANONS YAP";
  }
});
```

### Klavye Kısayolları

```javascript
document.addEventListener('keydown', function(e) {
  // Enter: Anons yap
  if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey) {
    const announceBtn = document.getElementById('announceBtn');
    if (!announceBtn.disabled) {
      announceBtn.click();
    }
    e.preventDefault();
  }
  
  // Esc: Temizle
  if (e.key === 'Escape') {
    document.getElementById('plateInput').value = '';
    document.getElementById('plateInput').focus();
  }
});
```

---

## Örnekler

### Örnek 1: Basit Anons

```javascript
// Basit anons fonksiyonu
async function quickAnnounce(plate) {
  try {
    await announceMessage(plate, "hazir");
    console.log("✅ Anons tamamlandı");
  } catch (error) {
    console.error("❌ Hata:", error);
  }
}

// Kullanım
quickAnnounce("34ABC123");
```

### Örnek 2: Toplu Anons

```javascript
// Birden fazla plaka için anons
async function bulkAnnounce(plates, messageType) {
  for (const plate of plates) {
    await announceMessage(plate, messageType);
    // Anonslar arası bekleme
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
}

// Kullanım
const plates = ["34ABC123", "06DEF456", "35XYZ789"];
bulkAnnounce(plates, "yolda");
```

### Örnek 3: Özel Ses Dizisi

```javascript
// Özel ses kombinasyonu
function playCustomSequence() {
  const sequence = [
    "ding",           // Dikkat sesi
    ...parsePlate("34ABC123").ilKodu.split(''),
    ...parsePlate("34ABC123").harfler.split(''),
    ...parsePlate("34ABC123").numaralar.split(''),
    "plakalı",
    "aracınız",
    "hazır",
    "success"         // Başarı sesi
  ];
  
  playSequence(sequence, () => {
    console.log("Özel anons tamamlandı");
  });
}

playCustomSequence();
```

### Örnek 4: Validasyon Wrapper

```javascript
// Validasyon ve anons wrapper
async function safeAnnounce(plate, message, customText) {
  // Plaka kontrolü
  if (!validatePlate(plate)) {
    throw new Error(`Geçersiz plaka: ${plate}`);
  }
  
  // Mesaj kontrolü
  const validMessages = ['hazirlanyor', 'yolda', 'hazir', 'custom'];
  if (!validMessages.includes(message)) {
    throw new Error(`Geçersiz mesaj tipi: ${message}`);
  }
  
  // Custom mesaj kontrolü
  if (message === 'custom') {
    if (!customText || customText.trim().length === 0) {
      throw new Error("Özel mesaj boş olamaz");
    }
    if (customText.length > 100) {
      throw new Error("Özel mesaj çok uzun (max 100 karakter)");
    }
  }
  
  // Anons yap
  return announceMessage(plate, message, customText);
}

// Kullanım
try {
  await safeAnnounce("34ABC123", "custom", "Lütfen kasaya gelin");
} catch (error) {
  console.error("Hata:", error.message);
}
```

---

## Özelleştirme

### Yeni Ses Ekleme

```javascript
// 1. Ses dosyasını Base64'e çevir
// Online araçlar: https://www.base64encode.org/

// 2. Sounds objesine ekle
sounds["yeni_ses"] = "data:audio/mpeg;base64,YOUR_BASE64_HERE";

// 3. Kullan
playSequence(["yeni_ses"]);
```

### TTS Ayarlarını Değiştirme

```javascript
// Global TTS ayarları
const ttsConfig = {
  lang: 'tr-TR',
  rate: 1.0,    // 0.5 = yavaş, 1.5 = hızlı
  pitch: 1.0,   // 0.5 = alçak, 1.5 = yüksek
  volume: 1.0   // 0.5 = düşük, 1.0 = yüksek
};

// Kullanım
function speak(text) {
  return speakCustomMessage(text, ttsConfig);
}
```

### Özel Validasyon Kuralları

```javascript
// Özel plaka formatı
function validateCustomPlate(plate) {
  // Örnek: Sadece İstanbul plakaları
  const istanbulCodes = ['34', '06']; // vs...
  const parsed = parsePlate(plate);
  
  if (!parsed) return false;
  
  return istanbulCodes.includes(parsed.ilKodu);
}

// Kullanım
if (validateCustomPlate("34ABC123")) {
  console.log("İstanbul plakası");
}
```

---

## Hata Yönetimi

### Try-Catch Blokları

```javascript
async function safeExecute() {
  try {
    await announceMessage("34ABC123", "hazir");
  } catch (error) {
    if (error.name === 'NotAllowedError') {
      showNotification("Ses izni verilmedi", "error");
    } else if (error.name === 'NotSupportedError') {
      showNotification("Tarayıcı desteklemiyor", "error");
    } else {
      showNotification("Bilinmeyen hata: " + error.message, "error");
    }
  }
}
```

### Hata Logging

```javascript
function logError(context, error) {
  const errorData = {
    timestamp: new Date().toISOString(),
    context: context,
    message: error.message,
    stack: error.stack
  };
  
  console.error("Error Log:", errorData);
  
  // Opsiyonel: Sunucuya gönder
  // fetch('/api/log-error', {
  //   method: 'POST',
  //   body: JSON.stringify(errorData)
  // });
}

// Kullanım
try {
  await announceMessage("34ABC123", "hazir");
} catch (error) {
  logError("announceMessage", error);
}
```

---

## Performans İpuçları

### Audio Önbellekleme

```javascript
// Audio objelerini önbellekle
const audioCache = {};

function getCachedAudio(key) {
  if (!audioCache[key]) {
    audioCache[key] = new Audio(sounds[key]);
  }
  return audioCache[key].cloneNode();
}

// Kullanım
const audio = getCachedAudio("A");
audio.play();
```

### Debounce

```javascript
// Input debounce
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Kullanım
const debouncedValidation = debounce((plate) => {
  if (validatePlate(plate)) {
    showNotification("Plaka geçerli", "success");
  }
}, 500);

plateInput.addEventListener('input', (e) => {
  debouncedValidation(e.target.value);
});
```

---

**Son Güncelleme:** 2024
**Versiyon:** 1.0.0
