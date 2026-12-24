# 📖 Kullanım Kılavuzu

Market Anons Paneli'nin detaylı kullanım rehberi.

---

## 📑 İçindekiler

1. [Temel Kullanım](#temel-kullanım)
2. [Plaka Girişi](#plaka-girişi)
3. [Anons Mesajları](#anons-mesajları)
4. [Ses Ayarları](#ses-ayarları)
5. [Klavye Kısayolları](#klavye-kısayolları)
6. [Hata Mesajları](#hata-mesajları)
7. [İpuçları](#ipuçları)

---

## Temel Kullanım

### Adım 1: Plaka Girişi

Market Anons Paneli'nde plaka girişi üç bölümden oluşur:

1. **İl Kodu** (2 rakam)
   - 01 ile 81 arası
   - Örnekler: 34 (İstanbul), 06 (Ankara), 35 (İzmir)

2. **Harf Grubu** (1-3 harf)
   - A-Z arası Türk alfabesi harfleri
   - Örnekler: ABC, A, XY, DEF

3. **Numara** (1-4 rakam)
   - 1 ile 9999 arası
   - Örnekler: 1234, 123, 12, 1

### Adım 2: Mesaj Seçimi

Açılır menüden bir mesaj seçin:

```
┌─────────────────────────────────┐
│ ▼ Anons mesajını seçin          │
├─────────────────────────────────┤
│ 🚗 Aracınız çıkışa hazırlanıyor │
│ ⚠️ Aracınız yolda               │
│ 🏁 Aracınız hazır               │
│ ✏️ Özel mesaj                   │
└─────────────────────────────────┘
```

**Özel Mesaj:** "Özel mesaj" seçildiğinde yeni bir metin alanı açılır.

### Adım 3: Anons Yapma

"🔊 ANONS YAP" butonuna tıklayın veya `Enter` tuşuna basın.

---

## Plaka Girişi

### Geçerli Format Örnekleri

```
✅ 34ABC123   - Standart plaka
✅ 06A1234    - Tek harf
✅ 35XY789    - İki harf
✅ 01DEF1     - En küçük il kodu, 1 rakam
✅ 81Z9999    - En büyük il kodu, max rakam
```

### Geçersiz Format Örnekleri

```
❌ 00A123     - İl kodu 00 olamaz
❌ 82B456     - İl kodu 81'den büyük olamaz
❌ ABC1234    - İl kodu eksik
❌ 341234     - Harf eksik
❌ 34AB       - Numara eksik
❌ 34ÇB123    - Türkçe özel karakter (Ç, Ğ, İ, Ö, Ş, Ü) kullanılamaz
❌ 34abc123   - Küçük harf kullanılamaz
```

### Otomatik Düzeltme

Sistem bazı yaygın hataları otomatik düzeltir:

- **Küçük harfler → Büyük harfler**: `34abc123` → `34ABC123`
- **Boşluklar temizlenir**: `34 ABC 123` → `34ABC123`
- **Özel karakterler kaldırılır**: `34-ABC-123` → `34ABC123`

---

## Anons Mesajları

### Önceden Tanımlı Mesajlar

#### 1. 🚗 Aracınız çıkışa hazırlanıyor
**Ne zaman kullanılır:** Aracın paketten yeni çıkacağı zaman
```
Okunuş: "34 ABC 1 2 3 plakalı aracınız çıkışa hazırlanıyor"
Süre: ~5 saniye
```

#### 2. ⚠️ Aracınız yolda
**Ne zaman kullanılır:** Aracın paketten çıkıp yolda olduğu zaman
```
Okunuş: "34 ABC 1 2 3 plakalı aracınız yolda"
Süre: ~4 saniye
```

#### 3. 🏁 Aracınız hazır
**Ne zaman kullanılır:** Aracın teslim noktasında hazır olduğu zaman
```
Okunuş: "34 ABC 1 2 3 plakalı aracınız hazır"
Süre: ~4 saniye
```

### Özel Mesaj Kullanımı

1. Açılır menüden "✏️ Özel mesaj" seçin
2. Belirecek metin alanına mesajınızı yazın
3. Karakter sınırı: 100 karakter
4. Önerilen mesaj uzunluğu: 10-50 karakter

**Özel Mesaj Örnekleri:**
```
✅ "Lütfen kasaya gelebilir misiniz"
✅ "Arabanız kasada bekliyor"
✅ "Ön kapıdan aracınızı alabilirsiniz"
❌ "Çok uzun mesajlar anlaşılmayabilir ve dinleyici için sıkıcı olabilir çünkü..." (Çok uzun)
```

---

## Ses Ayarları

### Ses Seviyesi

Tarayıcınızın ses ayarlarından veya sistem ses ayarlarından kontrol edilir.

**Önerilen Ayarlar:**
- Market içi kullanım: %70-80
- Test amaçlı: %30-50
- Sessiz ortam: %40-60

### Ses Kalitesi

Tüm sesler yüksek kaliteli MP3 formatında gömülüdür:
- Bitrate: 128kbps
- Sample Rate: 44.1kHz
- Mono kanal

### Ses Problemleri

**Ses çıkmıyorsa:**

1. Tarayıcı ses ayarlarını kontrol edin
2. Sistem sesini kontrol edin
3. Tarayıcı izinlerini kontrol edin
4. Sayfayı yenileyin (F5)
5. Farklı tarayıcı deneyin

**Ses kısıksa:**
- Tarayıcı sesini artırın
- Sistem sesini artırın
- Hoparlör/Kulaklık bağlantısını kontrol edin

**Ses kekemeliyor:**
- İnternet bağlantınızı kontrol edin (ilk yüklemede)
- Tarayıcı önbelleğini temizleyin
- Sisteminizi yeniden başlatın

---

## Klavye Kısayolları

### Temel Kısayollar

| Tuş | İşlev | Açıklama |
|-----|-------|----------|
| `Enter` | Anons yap | Plaka veya mesaj alanındayken anons başlatır |
| `Esc` | Temizle | Plaka alanını temizler |
| `Tab` | İleri | Bir sonraki alana geç |
| `Shift + Tab` | Geri | Bir önceki alana geç |

### Plaka Alanı Kısayolları

Plaka alanında aktifken:

| Tuş Kombinasyonu | İşlev |
|------------------|-------|
| `Ctrl + A` | Tümünü seç |
| `Ctrl + C` | Kopyala |
| `Ctrl + V` | Yapıştır |
| `Backspace` | Son karakteri sil |
| `Delete` | Tümünü sil |

### Mesaj Alanı Kısayolları

Özel mesaj alanında:

| Tuş Kombinasyonu | İşlev |
|------------------|-------|
| `Ctrl + A` | Tümünü seç |
| `Ctrl + X` | Kes |
| `Ctrl + C` | Kopyala |
| `Ctrl + V` | Yapıştır |
| `Ctrl + Z` | Geri al |

---

## Hata Mesajları

### Plaka Hataları

```
❌ "Lütfen geçerli bir plaka giriniz"
Sebep: Plaka formatı yanlış
Çözüm: Format örneği: 34ABC123
```

```
❌ "İl kodu 01-81 arasında olmalıdır"
Sebep: İl kodu geçersiz (00 veya 82+)
Çözüm: Geçerli Türk il kodları: 01-81
```

```
❌ "Plaka boş olamaz"
Sebep: Hiç karakter girilmemiş
Çözüm: Plaka girin
```

### Mesaj Hataları

```
❌ "Lütfen bir anons mesajı seçin"
Sebep: Mesaj seçilmemiş
Çözüm: Açılır menüden mesaj seçin
```

```
❌ "Özel mesaj boş olamaz"
Sebep: Özel mesaj seçili ama metin yazılmamış
Çözüm: Metin alanına mesaj yazın
```

```
❌ "Mesaj çok uzun (max 100 karakter)"
Sebep: Özel mesaj 100 karakterden fazla
Çözüm: Mesajı kısaltın
```

### Ses Hataları

```
❌ "Ses çalma hatası. Lütfen tekrar deneyin"
Sebep: Tarayıcı ses çalamıyor
Çözüm: 
  1. Ses izinlerini kontrol edin
  2. Sayfayı yenileyin
  3. Farklı tarayıcı deneyin
```

---

## İpuçları

### Hızlı Kullanım

1. **Plakayı yapıştırın**: Panodan plaka kopyalayıp yapıştırabilirsiniz
2. **Enter ile onaylayın**: Fare kullanmadan işlem yapın
3. **Tab ile geçiş**: Hızlı alan değiştirme

### Sık Kullanılan Plakalar

Sık kullandığınız plakaları:
- Metin dosyasına kaydedin
- Kopyala-yapıştır ile kullanın
- Tarayıcı otomatik doldurma özelliği devreye girecektir

### Özel Mesaj İpuçları

**Etkili mesajlar:**
```
✅ Kısa ve öz: "Lütfen kasaya gelebilir misiniz"
✅ Nazik: "Aracınız hazır, iyi günler"
✅ Bilgilendirici: "Ön kapıdan teslim alabilirsiniz"
```

**Kaçınılması gerekenler:**
```
❌ Çok uzun: "Sayın müşterimiz, aracınız şu an için..."
❌ Karmaşık: "Lütfen önce kasaya sonra ön kapıya..."
❌ Gereksiz detay: "Aracınız paketlendi, kontrol edildi..."
```

### Performans İpuçları

1. **İlk kullanımda bekleyin**: Sesler yüklenirken 2-3 saniye sürebilir
2. **Önbellek kullanın**: İkinci kullanımdan sonra anında çalışır
3. **Sayfa açık kalsın**: Yeni sekme açmak yerine mevcut sayfayı kullanın

---

## Sıkça Sorulan Sorular (SSS)

### Genel Sorular

**S: Offline çalışır mı?**
C: Evet, tüm sesler sayfa içine gömülüdür. İlk yüklemeden sonra internet gerekmez.

**S: Mobil cihazlarda çalışır mı?**
C: Evet, responsive tasarım sayesinde tüm cihazlarda çalışır.

**S: Hangi tarayıcılarda çalışır?**
C: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ desteklenir.

### Teknik Sorular

**S: Sesler nerede saklanıyor?**
C: Sesler Base64 formatında HTML dosyası içine gömülüdür.

**S: İnternet gerekir mi?**
C: İlk yükleme için evet, sonrasında offline çalışır.

**S: Ses dosyalarını değiştirebilir miyim?**
C: Evet, JavaScript kodundaki Base64 string'leri değiştirebilirsiniz.

### Kullanım Sorular

**S: Aynı anda birden fazla anons yapabilir miyim?**
C: Hayır, bir anons bitene kadar yeni anons başlatılamaz.

**S: Anons süresini değiştirebilir miyim?**
C: Ses dosyalarının süresini değiştirerek ayarlayabilirsiniz.

**S: Özel sesler ekleyebilir miyim?**
C: Evet, yeni ses dosyalarını Base64'e çevirip ekleyebilirsiniz.

---

## Destek

Sorun yaşıyorsanız:

1. 📖 Bu dökümanı okuyun
2. 🐛 [Issues](https://github.com/GITHUB_USERNAME/market-anons/issues) sayfasından benzer sorunları arayın
3. 💬 Yeni issue oluşturun
4. 📧 Proje sahibiyle iletişime geçin

---

**Son Güncelleme:** 2024
