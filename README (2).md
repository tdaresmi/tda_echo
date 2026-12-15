# TDA Echo

TDA Echo, İngilizce metinleri dinleyerek takip etme ve telaffuz pratiği yapma amacıyla hazırlanmış tek sayfalı bir web uygulamasıdır. Depoda `index.html`, `TDA_Logo.png` ve Apache License 2.0 dosyası bulunur.

## Özellikler

- Günlük konuşma, seyahat ve akademik gibi hazır örnek kategorilerinden paragraf seçme veya kendi İngilizce metnini girme.
- En fazla 500 karakterlik metinle çalışma.
- Tarayıcının yerleşik konuşma senteziyle metni dinleme; hızı 0,65×–1,25× aralığında ayarlama, durdurma ve baştan başlatma.
- Ses ilerlerken sözcükleri karaoke tarzında vurgulama. Tarayıcı ayrıntılı kelime zamanlaması sağlamazsa vurgulama tüm cümle düzeyine düşebilir.
- Metnin Türkçe çevirisini isteme.
- Ses seçici: tarayıcıdaki İngilizce sesler arasından seçim; tercih hatırlanır.
- Herhangi bir kelimeye dokunarak tek başına dinleme ve (varsa) fonetik yazılışını görme.
- “Speak and check”: metni sesli oku; tarayıcının konuşma tanıması kelime kelime karşılaştırılır, kaçırılan kelimeler kırmızı işaretlenir.
- Türkçe konuşanlar için “Sound drills” kategorisi (TH, V/W, kısa I / uzun EE).
- Günlük seri, bugünkü pratik sayısı ve en iyi skor (yalnızca cihazda, localStorage).
- Açık/koyu tema (sayfa yüklenirken yanıp sönmeden); Ctrl/Cmd + Enter ile dinleme.

## Çalıştırma

1. Depoyu indir veya klonla.
2. `index.html` ile `TDA_Logo.png` dosyalarını aynı klasörde tut.
3. `index.html` dosyasını internet bağlantısı olan güncel bir tarayıcıda aç.

Uygulama arayüz stilini Tailwind CDN’inden alır. Konuşma, tarayıcının `SpeechSynthesis` API’sine ve cihazda kullanılabilir İngilizce seslere bağlıdır; seslerin adı ve niteliği işletim sistemine ve tarayıcıya göre değişebilir. Türkçe çeviri için İngilizce metin MyMemory Translate API’sine gönderilir; bu özellik internet ve üçüncü taraf hizmetin erişilebilir olmasını gerektirir.

## Gizlilik notu

Çeviri düğmesini kullandığında yazdığın İngilizce metin çeviri hizmetine gönderilir. Hassas veya kişisel metinleri çevirmeden önce bu durumu göz önünde bulundur. Seslendirme için uygulama tarayıcıdaki yerleşik konuşma sentezini kullanır. Bir kelimeye dokunduğunda yalnızca o kelime fonetik yazılış için dictionaryapi.dev’e gönderilir. “Speak and check” kullanırken mikrofon sesi, tarayıcının konuşma tanıma hizmetine (örneğin Chrome’da Google’a) işlenmek üzere gönderilebilir.

## Yayınlama

Tek sayfalı uygulama, `index.html` ve logo dosyası birlikte tutularak statik web barındırıcısında yayımlanabilir. Depoda Apache License 2.0 bulunur; yeniden dağıtımda lisansın bildirim ve koşullarını koru. Üçüncü taraf hizmet ve bileşenler kendi koşullarına tabi olabilir.

## Sınırlar

TDA Echo dil eğitimi için yardımcı bir araçtır; resmî bir telaffuz puanı veya profesyonel öğretmen değerlendirmesi sağlamaz; “Speak and check” yüzdesi tarayıcının konuşma tanıma çıktısına dayanan bir tahmindir. Konuşma tanıma Firefox’ta desteklenmez. Kelime vurgulamasının hassasiyeti tarayıcının verdiği konuşma zamanlama bilgisine bağlıdır.
