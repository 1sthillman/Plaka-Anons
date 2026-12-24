# 🔊 Market Anons Paneli

Türk marketleri için profesyonel araç plakası anons sistemi. Gerçek Türkçe ses kayıtlarıyla, modern arayüzle müşterilerinize anında ulaşın.

[![Demo](https://img.shields.io/badge/Demo-Live-success)](https://GITHUB_USERNAME.github.io/market-anons)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## ✨ Özellikler

### 🎯 Temel Özellikler
- **🚗 Türk Plaka Formatı**: Gerçek plaka gibi görünen özel giriş alanı
- **🔊 Türkçe Ses Desteği**: Gömülü profesyonel Türkçe ses kayıtları
- **📱 Responsive Tasarım**: Mobil, tablet ve masaüstünde mükemmel görünüm
- **🌓 Karanlık Mod**: Otomatik sistem teması desteği
- **⚡ Hızlı ve Hafif**: Saf HTML/JS, hiç bağımlılık yok

### 🎨 Kullanıcı Arayüzü
- Animasyonlu plaka giriş şeridi
- Görsel ses dalgası efekti
- Önceden tanımlı anons mesajları
- Özel mesaj oluşturma
- Klavye kısayolları (Enter ile anons)

### 🔧 Teknik Özellikler
- Offline çalışma (tüm varlıklar gömülü)
- Modern CSS Grid/Flexbox
- Base64 ile gömülü ses dosyaları
- Tarayıcı uyumluluğu testi
- Hata yönetimi ve kullanıcı bildirimleri

---

## 🚀 Hızlı Başlangıç

### Yerel Kullanım

1. **Dosyayı İndirin**
   ```bash
   git clone https://github.com/GITHUB_USERNAME/market-anons.git
   cd market-anons
   ```

2. **Tarayıcıda Açın**
   - `index.html` dosyasını çift tıklayın
   - veya localhost sunucusu kullanın:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (http-server)
   npx http-server
   ```

3. **Kullanmaya Başlayın**
   - Plaka giriniz (örn: 34ABC123)
   - Anons mesajını seçin veya yazın
   - "Anons Yap" butonuna tıklayın

### Canlı Demo

🔗 [https://GITHUB_USERNAME.github.io/market-anons](https://GITHUB_USERNAME.github.io/market-anons)

---

## 📖 Kullanım Kılavuzu

### Plaka Girişi

Türk araç plakası formatında giriş yapın:
- **İl Kodu**: 01-81 arası (örn: 34, 06, 35)
- **Harf Kodu**: 1-3 harf (örn: ABC, A, XY)
- **Numara**: 1-4 rakam (örn: 1234, 123, 12)

**Örnekler:**
```
✅ Geçerli: 34ABC123, 06A1234, 35XY789
❌ Geçersiz: 00A123, 82B456, ABC1234
```

### Anons Mesajları

#### Önceden Tanımlı Mesajlar
1. 🚗 Aracınız çıkışa hazırlanıyor
2. ⚠️ Aracınız yolda
3. 🏁 Aracınız hazır

#### Özel Mesaj
Kendi mesajınızı "Özel Mesaj" seçeneğiyle yazabilirsiniz.

### Klavye Kısayolları

| Kısayol | Açıklama |
|---------|----------|
| `Enter` | Anons yap |
| `Esc` | Plaka alanını temizle |
| `Tab` | Alanlar arasında geçiş |

---

## 🎨 Görsel Örnekler

### Arayüz Önizleme

```
┌─────────────────────────────────────┐
│   🔊 Market Anons Paneli            │
├─────────────────────────────────────┤
│                                     │
│   ┌───────────────────────────┐    │
│   │  🚗  34  │ ABC │ 123      │    │
│   └───────────────────────────┘    │
│                                     │
│   📋 Anons Mesajı                   │
│   ┌─────────────────────────────┐  │
│   │ Aracınız çıkışa hazırlanıyor│  │
│   └─────────────────────────────┘  │
│                                     │
│   ┌─────────────────────────────┐  │
│   │   🔊 ANONS YAP              │  │
│   └─────────────────────────────┘  │
│                                     │
│   ┌───┬───┬───┬───┬───┐           │
│   │ ▁ │ ▃ │ ▅ │ ▃ │ ▁ │ 🎵        │
│   └───┴───┴───┴───┴───┘           │
└─────────────────────────────────────┘
```

---

## 🛠️ Teknik Detaylar

### Teknoloji Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Ses**: Web Audio API, Base64 encoded MP3
- **Font**: Barlow (Google Fonts, embedded)
- **Stil**: CSS Grid, Flexbox, Custom Properties

### Tarayıcı Desteği

| Tarayıcı | Versiyon |
|----------|----------|
| Chrome | 90+ ✅ |
| Firefox | 88+ ✅ |
| Safari | 14+ ✅ |
| Edge | 90+ ✅ |

### Performans

- **İlk Yükleme**: ~200KB (tüm varlıklar dahil)
- **TTS Gecikmesi**: <100ms
- **Bellek Kullanımı**: ~15MB

---

## 📁 Proje Yapısı

```
market-anons/
├── index.html              # Ana HTML dosyası (tüm özellikler)
├── README.md               # Bu dosya
├── LICENSE                 # MIT Lisansı
├── docs/                   # Dokümantasyon
│   ├── USAGE.md           # Detaylı kullanım kılavuzu
│   ├── API.md             # JavaScript API dokümantasyonu
│   └── CUSTOMIZATION.md   # Özelleştirme rehberi
└── screenshots/           # Ekran görüntüleri
    ├── desktop.png
    ├── mobile.png
    └── dark-mode.png
```

---

## 🔧 Özelleştirme

### Renk Teması Değiştirme

CSS değişkenlerini düzenleyin:

```css
:root {
  --primary-color: #2196F3;    /* Ana renk */
  --success-color: #4CAF50;    /* Başarı rengi */
  --warning-color: #FF9800;    /* Uyarı rengi */
  --danger-color: #f44336;     /* Hata rengi */
}
```

### Yeni Ses Ekleme

JavaScript bölümünde ses sözlüğünü genişletin:

```javascript
const sounds = {
  "yeniMesaj": "data:audio/mpeg;base64,...",
  // ... diğer sesler
};
```

### Plaka Formatı Değiştirme

`plateInput` event listener'ında regex'i düzenleyin:

```javascript
const plateRegex = /^(0[1-9]|[1-7][0-9]|8[01])([A-Z]{1,3})(\d{1,4})$/;
```

---

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen aşağıdaki adımları izleyin:

1. Bu repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/YeniOzellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/YeniOzellik`)
5. Pull Request oluşturun

### Geliştirme Kuralları

- ✅ Kod formatı: 2 boşluk girinti
- ✅ Commit mesajları: Türkçe, açıklayıcı
- ✅ Yeni özellik = yeni test
- ✅ Responsive tasarıma uygun

---

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

```
MIT License

Copyright (c) 2024

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 🐛 Bilinen Sorunlar

- [ ] Safari'de ses gecikmesi (iOS 14-)
- [ ] Eski Android tarayıcılarda (8.0-) font yükleme
- [ ] Internet Explorer desteği yok (EOL)

---

## 🗺️ Yol Haritası

### v2.0 (Planlanan)
- [ ] 🎙️ Mikrofon ile özel mesaj kaydı
- [ ] 💾 Favori plaka ve mesaj kaydetme
- [ ] 📊 Anons istatistikleri
- [ ] 🌍 Çoklu dil desteği
- [ ] 🔗 API entegrasyonu

### v3.0 (Araştırma)
- [ ] 🤖 AI destekli anons önerileri
- [ ] ☁️ Bulut senkronizasyonu
- [ ] 📱 Native mobil uygulama
- [ ] 🔔 Push notification desteği

---

## 📞 İletişim

- **GitHub**: [@GITHUB_USERNAME](https://github.com/GITHUB_USERNAME)
- **Issues**: [Sorun Bildir](https://github.com/GITHUB_USERNAME/market-anons/issues)
- **Discussions**: [Tartışmalar](https://github.com/GITHUB_USERNAME/market-anons/discussions)

---

## 🙏 Teşekkürler

- [Google Fonts](https://fonts.google.com/) - Barlow font ailesi
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) - Ses desteği
- Tüm katkıda bulunanlara ❤️

---

## ⭐ Yıldız Verin!

Projeyi beğendiyseniz bir yıldız bırakmayı unutmayın! ⭐

---

**Made with ❤️ for Turkish Markets**
