# TDA Echo

İngilizceyi dinle, sonra sen söyle. TDA Echo, Türkçe konuşanlar için hazırlanmış, hesap gerektirmeyen bir telaffuz pratiği web uygulamasıdır: https://echo.tdasistan.com.tr

## Özellikler

- **Cümle cümle** veya **tüm metin** pratiği; kelime (tarayıcı desteklemiyorsa cümle) vurgulaması.
- **Yankı modu:** her cümleden sonra tekrar etmen için bekler. İstersen tek cümleyi döngüye al.
- **Söyle:** okuduğunu konuşma tanımayla karşılaştırır; kaçan kelimeleri işaretler ve Türkçe telaffuz ipucu verir.
- **Diyalog:** kafe, havalimanı, otel, iş görüşmesi, eczane, yol tarifi, alışveriş, telefonda randevu, tanışma ve işte sorun çözme sahneleri. Uygulama karşı rolü okur, sen kendi repliğini söylersin; istersen repliğini gizleyip Türkçesinden İngilizcesini kurarsın.
- Metinler ve diyaloglar **A1, A2, B1** olarak ayrılmıştır (seviyeler yaklaşıktır).
- **Bugünün çalışması:** dört kısa görevden oluşan günlük plan.
- Kulak testinde **sen söyle:** tarayıcı kelimeyi mi, benzerini mi duydu gösterir.
- **Dikte:** cümleyi dinle, yaz, kelime kelime kontrol et.
- İlerleme ve metinler için yedek indirme / geri yükleme.
- **Kaydet:** kendi sesini kaydedip örnekle art arda dinle.
- **Kulak testi:** think/sink, vest/west, ship/sheep, bed/bad, cup/cap, price/prize, bag/back gibi ses çiftleri.
- **Kelimelerim:** kaçırdığın kelimeler toplanır ve aralıklı tekrarla (bugün, 1 gün sonra, 3 gün sonra) çalışılır.
- Kendi metinlerini kaydetme, bağlantıyla paylaşma, Türkçe çeviri, kelime kartı (fonetik ve İngilizce tanım).
- Günlük hedef, seri ve 7 günlük grafik.
- Türkçe / İngilizce arayüz, açık / koyu tema, ana ekrana yüklenebilir (PWA).
- Klavye: Boşluk (dinle), R (söyle), ← → (cümle).

## Sorun bildirme

İlerleme sekmesindeki **Bir şey çalışmıyor mu?** bölümü cihaz özelliklerini ve son hata adlarını gösterir; kopyalanıp issue'ya eklenebilir.

## Dosyalar

| Dosya | Görev |
|---|---|
| `index.html` | Sayfa ve stiller |
| `app.js` | Uygulama mantığı ve hazır metinler |
| `dialog.js` | Diyalog senaryoları ve akışı |
| `sw.js` | Çevrimdışı önbellek |
| `manifest.webmanifest`, `icon-*.png` | Ana ekrana yükleme |
| `TDA_Logo.png` | Logo |
| `dmsans.woff`, `OFL-DMSans.txt` | DM Sans yazı tipi (SIL Open Font License 1.1) |
| `LICENSE` | Apache License 2.0 |

Derleme adımı ve harici kütüphane yoktur. Yazı tipi projeyle birlikte gelir; dışarıdan yüklenmez.

## Çalıştırma ve yayınlama

Dosyaları aynı klasörde tutup herhangi bir statik barındırıcıya yükle. Yerelde denemek için:

```
python3 -m http.server
```

Mikrofon, yükleme ve çevrimdışı özellikleri `https` veya `localhost` üzerinde çalışır. `sw.js` önce ağı dener; yayınladığın güncelleme çevrimiçi kullanıcılara hemen ulaşır. Yeni bir dosya eklersen `sw.js` içindeki `FILES` listesine yaz ve `CACHE` sürümünü artır.

## Gizlilik

- İlerleme, kelimeler, metinler ve ayarlar tarayıcıda (localStorage) kalır.
- Kendi metnini çevirince metin MyMemory'ye gider.
- Bir kelimeye dokununca yalnızca o kelime dictionaryapi.dev'e gider.
- "Söyle" sırasında ses, tarayıcının konuşma tanıma hizmetine gönderilebilir.
- "Kaydet" ile alınan ses cihazdan çıkmaz.
- Paylaşım bağlantısı metni adresin `#` bölümünde taşır; sunucuya gönderilmez.

## Sınırlar

Skor bir tahmindir, öğretmen değerlendirmesi değildir. Konuşma tanıma Firefox'ta desteklenmez. Ses ve vurgulama kalitesi cihaza ve tarayıcıya göre değişir. Telaffuz ipuçları kelimenin yazılışına bakarak seçilir.

## Lisans

Apache License 2.0
