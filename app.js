'use strict';
/* ---------- Content ---------- */
const s = (title, level, text, tr) => ({ title, level, text, tr });
const SAMPLES = {
  daily: [
    s('Small Moments, Strong Connections', 'B1', 'Small moments of conversation can make a day feel brighter. I like to start the morning by asking my family about their plans, then share a cup of tea before work. These simple routines help us stay connected, even when everyone is busy.', 'Küçük sohbet anları bir günü daha güzel hale getirebilir. Sabah güne aileme planlarını sorarak başlamayı, ardından işe gitmeden önce onlarla bir fincan çay içmeyi seviyorum. Bu basit alışkanlıklar, herkes meşgul olduğunda bile bağımızı korumamıza yardımcı oluyor.'),
    s('A Walk Through the Neighborhood', 'B1', 'Last Saturday, my friend and I explored a new neighborhood on foot. We found a quiet bookshop, tried a delicious pastry, and talked with a local artist about her work. The afternoon reminded me that a little curiosity can turn an ordinary day into a lovely adventure.', 'Geçen cumartesi arkadaşım ve ben yeni bir mahalleyi yürüyerek keşfettik. Sakin bir kitapçı bulduk, lezzetli bir hamur işi denedik ve yerel bir sanatçıyla eserleri hakkında konuştuk. O öğleden sonra, biraz merakın sıradan bir günü güzel bir maceraya dönüştürebileceğini hatırlattı.'),
    s('At the Café', 'A1', 'Hi, could I have a coffee with milk, please? Sure, would you like anything to eat? Just a slice of cake, thank you.', 'Merhaba, sütlü bir kahve alabilir miyim lütfen? Tabii, yiyecek bir şey ister misiniz? Sadece bir dilim pasta, teşekkür ederim.'),
    s('A Rainy Sunday', 'A2', 'It rained all Sunday, so we stayed at home. My brother made soup while I looked for an old board game. We laughed so much that we forgot about the weather.', 'Pazar günü bütün gün yağmur yağdı, bu yüzden evde kaldık. Ben eski bir kutu oyunu ararken kardeşim çorba yaptı. O kadar çok güldük ki havayı unuttuk.'),
    s('My Morning', 'A1', 'I get up at seven. I wash my face and drink a glass of water. Then I eat bread and cheese for breakfast.', 'Saat yedide kalkarım. Yüzümü yıkar ve bir bardak su içerim. Sonra kahvaltıda ekmek ve peynir yerim.'),
    s('My Family', 'A1', 'I have a small family. My mother is a teacher and my father is a driver. We have dinner together every evening.', 'Küçük bir ailem var. Annem öğretmen, babam şoför. Her akşam yemeği birlikte yeriz.')
  ],
  travel: [
    s('A Smooth Airport Journey', 'B1', 'At the airport, I keep my passport and boarding pass in an easy-to-reach pocket. After checking the departure screen, I find my gate and fill my water bottle before boarding. A little preparation helps me feel calm and enjoy the start of my journey.', 'Havalimanında pasaportumu ve biniş kartımı kolayca ulaşabileceğim bir cepte tutarım. Kalkış ekranını kontrol ettikten sonra kapımı bulur ve uçağa binmeden önce su şişemi doldururum. Biraz hazırlık yapmak sakin kalmama ve yolculuğumun başlangıcının tadını çıkarmama yardımcı olur.'),
    s('Discovering a New City', 'B1', 'When I arrive in a new city, I like to explore it slowly instead of rushing from one attraction to another. I ask local people for recommendations, try a dish I have never tasted, and take time to notice the streets around me. Those small discoveries often become my favorite travel memories.', 'Yeni bir şehre vardığımda, bir turistik yerden diğerine koşmak yerine şehri yavaşça keşfetmeyi severim. Yerel halka önerilerini sorar, daha önce tatmadığım bir yemeği dener ve çevremdeki sokakları fark etmek için zaman ayırırım. Bu küçük keşifler çoğu zaman en sevdiğim seyahat anılarına dönüşür.'),
    s('Asking for Directions', 'A2', 'Excuse me, how can I get to the train station? Go straight ahead and turn left at the bank. It is about five minutes on foot.', 'Affedersiniz, tren istasyonuna nasıl gidebilirim? Dümdüz gidin ve bankadan sola dönün. Yürüyerek yaklaşık beş dakika.'),
    s('A Missed Bus', 'A2', 'We missed the last bus to the village. Luckily, a kind shop owner called a taxi for us. While we waited, she told us about the best places to visit.', 'Köye giden son otobüsü kaçırdık. Neyse ki nazik bir dükkân sahibi bizim için taksi çağırdı. Beklerken bize gezilecek en güzel yerleri anlattı.'),
    s('At the Hotel', 'A1', 'This is my room. It has a big bed and a small window. The bathroom is very clean.', 'Burası benim odam. Büyük bir yatağı ve küçük bir penceresi var. Banyo çok temiz.')
  ],
  work: [
    s('A Job Interview', 'A2', 'Thank you for inviting me today. I enjoy solving problems and learning new skills. In my last project, I worked closely with a small team and we finished on time.', 'Bugün beni davet ettiğiniz için teşekkür ederim. Sorun çözmeyi ve yeni beceriler öğrenmeyi seviyorum. Son projemde küçük bir ekiple yakın çalıştım ve işi zamanında bitirdik.'),
    s('In a Meeting', 'B1', 'Could I add something here? I think we should test the idea with a few users first. After that, we can decide what to build next.', 'Buraya bir şey ekleyebilir miyim? Bence önce fikri birkaç kullanıcıyla denemeliyiz. Sonrasında sırada ne yapacağımıza karar verebiliriz.'),
    s('Explaining a Delay', 'B1', 'I need to let you know about a small delay. We found a problem during testing, and we want to fix it before the release. I will send you an update on Friday.', 'Küçük bir gecikmeyi haber vermem gerekiyor. Test sırasında bir sorun bulduk ve yayından önce düzeltmek istiyoruz. Cuma günü size son durumu göndereceğim.'),
    s('My Job', 'A1', 'I work in an office. I start at nine and finish at five. I like my job and my friends there.', 'Bir ofiste çalışıyorum. Dokuzda başlayıp beşte bitiriyorum. İşimi ve oradaki arkadaşlarımı seviyorum.')
  ],
  academic: [
    s('Building a Language Habit', 'B1', 'Learning a new language takes patience, but short and regular practice can make a real difference. Reading a page aloud helps learners notice rhythm, while listening to a speaker introduces natural pronunciation. Over time, these small steps build confidence and make it easier to express ideas clearly.', 'Yeni bir dil öğrenmek sabır ister; ancak kısa ve düzenli çalışmalar gerçekten fark yaratabilir. Bir sayfayı sesli okumak, öğrenenlerin ritmi fark etmesine yardımcı olurken bir konuşmacıyı dinlemek doğal telaffuzu tanıtır. Zamanla bu küçük adımlar özgüven kazandırır ve fikirleri açıkça ifade etmeyi kolaylaştırır.'),
    s('Why Good Questions Matter', 'B1', 'Good research often begins with a clear question. Students can compare reliable sources, look for patterns in the evidence, and explain how their findings support an answer. This process does more than collect information: it encourages careful thinking and helps people understand complex topics from several points of view.', 'İyi bir araştırma çoğu zaman açık bir soruyla başlar. Öğrenciler güvenilir kaynakları karşılaştırabilir, kanıtlardaki örüntüleri arayabilir ve bulgularının bir yanıtı nasıl desteklediğini açıklayabilir. Bu süreç yalnızca bilgi toplamakla kalmaz; dikkatli düşünmeyi teşvik eder ve insanların karmaşık konuları farklı bakış açılarından anlamasına yardımcı olur.'),
    s('Sleep and Memory', 'B1', 'Sleep plays an important role in learning. During the night, the brain sorts through the events of the day and strengthens useful memories. This is one reason why studying all night often gives poor results.', 'Uyku öğrenmede önemli bir rol oynar. Gece boyunca beyin günün olaylarını ayıklar ve işe yarar anıları güçlendirir. Bütün gece ders çalışmanın çoğu zaman kötü sonuç vermesinin bir nedeni budur.'),
    s('A Visit to the Library', 'A2', 'On Tuesday, I went to the library to study. It was quiet and warm inside. I borrowed two books about animals.', 'Salı günü ders çalışmak için kütüphaneye gittim. İçerisi sessiz ve sıcaktı. Hayvanlar hakkında iki kitap ödünç aldım.')
  ],
  drills: [
    s('TH sounds', 'B1', 'Three thin thieves thought about the thick, thorny thistle on Thursday.', 'Üç ince hırsız, perşembe günü kalın ve dikenli devedikenini düşündü.'),
    s('V and W', 'A2', 'Vivian will visit the village on Wednesday, while Victor wants a very warm vest.', 'Vivian çarşamba günü köyü ziyaret edecek; Victor ise çok sıcak tutan bir yelek istiyor.'),
    s('Short I and long EE', 'A2', "Did the ship sit on the sheep's seat? He will sleep, then slip into his big bed.", 'Gemi, koyunun koltuğuna mı oturdu? Uyuyacak, sonra da büyük yatağına süzülecek.'),
    s('Bad or bed', 'A1', 'The man said ten men sat on the sand. Dad left his red bag beside the bed.', 'Adam, on adamın kumun üzerinde oturduğunu söyledi. Babam kırmızı çantasını yatağın yanında bıraktı.'),
    s('Past tense -ed', 'A1', 'She walked home, opened the door, and started dinner. Then she called a friend and waited.', 'Eve yürüdü, kapıyı açtı ve akşam yemeğine başladı. Sonra bir arkadaşını aradı ve bekledi.'),
    s('R and L', 'A2', 'Larry rarely reads long letters. Laura loves red roses and yellow lilies. The road to the lake is really lovely.', 'Larry nadiren uzun mektup okur. Laura kırmızı gülleri ve sarı zambakları sever. Göle giden yol gerçekten çok güzel.'),
    s('Silent letters', 'B1', 'I know the knight will climb down and write an honest answer in an hour.', 'Şövalyenin aşağı ineceğini ve bir saat içinde dürüst bir cevap yazacağını biliyorum.')
  ]
};

const TIPS = {
  th: ['th: dil ucunu hafifçe dişlerinin arasına koy ve hava üfle. “t” ya da “s” deme.', 'th: put the tip of your tongue lightly between your teeth. Don’t say “t” or “s”.'],
  w: ['w: dudaklarını “u” der gibi yuvarla; dişlerin dudağına değmez.', 'w: round your lips as for “oo”; teeth don’t touch the lip.'],
  v: ['v: üst dişlerin alt dudağına hafifçe değsin.', 'v: let your top teeth touch your lower lip.'],
  ng: ['-ing: sondaki “g”yi ayrıca patlatma; ses genizden biter.', '-ing: don’t release a separate “g”; end in the nose.'],
  ed: ['-ed: çoğu kelimede ayrı hece değildir (walked ≈ “walkt”). t veya d’den sonra “ıd” okunur.', '-ed is usually not a new syllable (walked ≈ “walkt”), except after t or d.'],
  ee: ['“ship” sesi kısa ve gevşek; “sheep” sesi uzun, dudaklar gülümser gibi.', '“ship” is short and relaxed; “sheep” is long, with spread lips.'],
  ae: ['“bad” derken ağzını “bed”e göre daha fazla aç.', 'Open your mouth wider for “bad” than for “bed”.'],
  uh: ['“cup” sesi kısa ve ağzın yarı açık; “cap” için çeneyi daha çok indir, dudakları yana aç.', '“cup” is short with a half-open mouth; for “cap” drop the jaw further and spread the lips.'],
  z: ['z derken boğazın titrer, s derken titremez. Sondaki z’yi s yapma.', 'Your throat vibrates for z, not for s. Don’t turn a final z into s.'],
  end: ['Sondaki d ve g’yi t ve k’ye çevirme; önceki ünlüyü de biraz uzat.', 'Keep final d and g voiced, and hold the vowel before them a bit longer.']
};
const PAIRS = [
  { key: 'th', name: 'th / t / s', pairs: [['think', 'sink'], ['three', 'tree'], ['thin', 'tin'], ['thought', 'taught'], ['mouth', 'mouse']] },
  { key: 'w', name: 'v / w', pairs: [['vest', 'west'], ['vine', 'wine'], ['vet', 'wet'], ['verse', 'worse']] },
  { key: 'ee', name: 'ship / sheep', pairs: [['ship', 'sheep'], ['sit', 'seat'], ['live', 'leave'], ['fill', 'feel'], ['slip', 'sleep']] },
  { key: 'ae', name: 'bed / bad', pairs: [['bed', 'bad'], ['men', 'man'], ['pen', 'pan'], ['send', 'sand']] },
  { key: 'uh', name: 'cup / cap', pairs: [['cup', 'cap'], ['cut', 'cat'], ['hut', 'hat'], ['fun', 'fan']] },
  { key: 'z', name: 's / z', pairs: [['price', 'prize'], ['ice', 'eyes'], ['bus', 'buzz'], ['rice', 'rise']] },
  { key: 'end', name: 'bag / back', pairs: [['bag', 'back'], ['bed', 'bet'], ['card', 'cart'], ['ride', 'write']] }
];

/* ---------- Interface text: [Turkish, English] ---------- */
const L = {
  tagline: ['İngilizceyi dinle, sonra sen söyle.', 'Listen to English, then say it back.'],
  tabPractice: ['Pratik', 'Practice'], tabDialog: ['Diyalog', 'Dialogue'], tabEar: ['Kulak', 'Ear'], tabWords: ['Kelimeler', 'Words'], tabProgress: ['İlerleme', 'Progress'],
  modeDict: ['Dikte', 'Dictation'], dictLabel: ['Duyduğun cümleyi yaz', 'Type the sentence you hear'], dictCheck: ['Kontrol et', 'Check'], dictShow: ['Cevabı göster', 'Show answer'],
  dictScore: ['doğru yazıldı', 'typed correctly'], typeNow: ['Şimdi duyduğunu yaz.', 'Now type what you heard.'], bestShort: ['en iyi', 'best'],
  plan: ['Bugünün çalışması', 'Today’s practice'], planSay: ['3 kez “Söyle” ile oku', 'Read aloud 3 times with “Say it”'], planEar: ['5 kulak testi sorusu', '5 ear test questions'],
  planDict: ['1 dikte', '1 dictation'], planDlg: ['1 diyalog bitir', 'Finish 1 dialogue'], planDone: ['Bugünün çalışması tamam. Yarın görüşürüz.', 'Today’s practice is done. See you tomorrow.'],
  sayPairTitle: ['Şimdi sen söyle', 'Now you say it'], sayPairHelp: ['Bir kelimeye dokun ve söyle. Tek kelimede tarayıcı yanılabilir; birkaç kez dene.', 'Tap a word, then say it. Recognition can slip on single words, so try a few times.'],
  heardRight: ['Doğru duyuldu:', 'Heard correctly:'], heardOther: ['Tarayıcı şunu duydu:', 'The browser heard:'],
  exportData: ['Yedek indir', 'Download backup'], importData: ['Yedekten yükle', 'Restore backup'], importAsk: ['Bu cihazdaki ilerleme ve metinler yedektekilerle değiştirilsin mi?', 'Replace the progress and texts on this device with the backup?'],
  imported: ['Yedek yüklendi.', 'Backup restored.'], importFail: ['Bu dosya okunamadı.', 'Could not read that file.'],
  writeOwn: ['Kendi metnim', 'Write my own'], share: ['Paylaş', 'Share'], deleteText: ['Metni sil', 'Delete text'],
  yourText: ['İngilizce metnin', 'Your English text'], use: ['Kaydet ve çalış', 'Save and practice'], cancel: ['Vazgeç', 'Cancel'],
  modeSent: ['Cümle cümle', 'Sentence'], modeAll: ['Tüm metin', 'Whole text'], showTr: ['Türkçesini göster', 'Show Turkish'], hideTr: ['Türkçeyi gizle', 'Hide Turkish'],
  trNote: ['Makine çevirisi (MyMemory). Hata içerebilir.', 'Machine translation (MyMemory). May contain mistakes.'],
  close: ['Kapat', 'Close'], slow: ['Yavaş dinle', 'Hear slowly'], normal: ['Normal dinle', 'Hear normally'], addWord: ['Kelimelerime ekle', 'Add to my words'],
  matched: ['kelime eşleşti', 'of words matched'], heard: ['Tarayıcının duyduğu:', 'Your browser heard:'],
  disclaimer: ['Bu, konuşma tanımaya dayalı bir tahmindir; öğretmen notu değildir. Kırmızı kelimeye dokunup dinle.', "An estimate from speech recognition, not a teacher's grade. Tap a red word to hear it."],
  yourVoice: ['Senin kaydın', 'Your recording'], compare: ['Önce örneği, sonra beni çal', 'Play model, then me'],
  recNote: ['Kayıt bu cihazda kalır; sayfayı kapatınca silinir.', 'Stays on this device and is gone when you close the page.'],
  settings: ['Dinleme ayarları', 'Listening settings'], speed: ['Hız', 'Speed'], voice: ['Ses', 'Voice'], autoVoice: ['Otomatik (önce ABD İngilizcesi)', 'Automatic (US English first)'],
  echoMode: ['Yankı modu', 'Echo mode'], echoHelp: ['Her cümleden sonra tekrar etmen için bekler, sonra devam eder.', 'Pauses after each sentence so you can repeat it, then continues.'],
  loop: ['Cümleyi tekrarla', 'Repeat the sentence'], loopHelp: ['Cümle görünümünde, sen durdurana kadar çalar.', 'In sentence view, plays it until you stop.'],
  keys: ['Klavye: Boşluk dinletir, R söyleyişini kontrol eder, ok tuşları cümle değiştirir.', 'Keyboard: Space plays, R checks your speech, arrow keys change sentence.'],
  earTitle: ['Hangi kelimeyi duydun?', 'Which word did you hear?'], playWord: ['Kelimeyi dinlet', 'Play the word'], hearBoth: ['İkisini de dinle', 'Hear both'], correct: ['Doğru', 'Correct'],
  earNote: ['Bazı tarayıcı seslerinde fark zor duyulur. Dinleme ayarlarından başka bir ses dene.', 'Some browser voices make the difference hard to hear. Try another voice in the listening settings.'],
  wordsTitle: ['Çalışılacak kelimeler', 'Words to practice'],
  wordsHelp: ['Kaçırdığın kelimeler burada toplanır. Doğru söyledikçe tekrar aralığı uzar (1 gün, 3 gün); üç ayrı tekrarda doğruysa listeden çıkar.', 'Words you miss are saved here. Each correct answer spaces out the review (1 day, then 3); after three correct reviews the word leaves the list.'],
  dueToday: ['Bugün tekrar edilecek:', 'Due today:'], dueNow: ['bugün', 'due now'],
  drill: ['Bu kelimelerle çalış', 'Practice these words'],
  noWords: ['Henüz kelime yok. Pratik sekmesinde “Söyle” düğmesini kullan; kaçırdıkların burada görünür.', 'No words yet. Use “Say it” in Practice and missed words appear here.'],
  streak: ['gün seri', 'day streak'], today: ['bugün', 'today'], best: ['en iyi skor', 'best score'], goal: ['Günlük hedef', 'Daily goal'], week: ['Son 7 gün', 'Last 7 days'],
  localOnly: ['İlerlemen, kelimelerin ve metinlerin yalnızca bu tarayıcıda saklanır.', 'Progress, words and your texts are saved only in this browser.'],
  reset: ['İlerlemeyi sıfırla', 'Reset progress'], resetAsk: ['Seri, sayaçlar ve en iyi skor silinsin mi?', 'Delete your streak, counts and best score?'],
  privacy: ['Kendi metninin çevirisi MyMemory’ye, dokunduğun kelime dictionaryapi.dev’e gider. Söyleyiş kontrolünde ses, tarayıcının konuşma tanıma hizmetine gönderilebilir. Hassas metin kullanma.', "Translations of your own text go to MyMemory; a tapped word goes to dictionaryapi.dev. Speech check may send audio to your browser's speech service. Don't use sensitive text."],
  noAccount: ['Hesap gerekmez', 'No account required'], install: ['Yükle', 'Install'],
  theme: ['Temayı değiştir', 'Switch color theme'], category: ['Kategori', 'Category'], textPick: ['Metin', 'Text'], soundPick: ['Ses çifti', 'Sound pair'], prev: ['Önceki cümle', 'Previous sentence'], next: ['Sonraki cümle', 'Next sentence'],
  daily: ['Günlük konuşma', 'Daily conversation'], travel: ['Seyahat', 'Travel'], work: ['İş', 'Work'], academic: ['Akademik', 'Academic'], drills: ['Ses alıştırmaları', 'Sound drills'], custom: ['Metinlerim', 'My texts'],
  level: ['Seviye', 'Level'], allLevels: ['Her seviye', 'All levels'],
  echoChip: ['Yankı', 'Echo'], hearMissed: ['Kaçırdıklarımı dinlet', 'Hear missed words'], again: ['Tekrar söyle', 'Try again'], nextSentence: ['Sonraki cümle', 'Next sentence'],
  listen: ['Dinle', 'Listen'], stop: ['Durdur', 'Stop'], sayIt: ['Söyle', 'Say it'], recMe: ['Kaydet', 'Record me'], sentenceN: ['Cümle', 'Sentence'],
  speaking: ['Çalıyor…', 'Playing…'], yourTurn: ['Sıra sende, tekrar et.', 'Your turn, say it now.'], done: ['Bitti. Şimdi “Söyle” ile kendin dene.', 'Done. Now try it with “Say it”.'],
  noTTS: ['Bu tarayıcı seslendirmeyi desteklemiyor.', 'This browser does not support speech playback.'],
  ttsError: ['Ses çalınamadı. Başka bir ses seçip yeniden dene.', 'Could not play speech. Pick another voice and try again.'],
  noSR: ['Bu tarayıcıda konuşma tanıma yok. Chrome, Edge veya Safari dene; ya da “Kaydet” ile kendini dinle.', 'No speech recognition here. Try Chrome, Edge or Safari, or use “Record me”.'],
  listening: ['Dinliyorum… Metni sesli oku.', 'Listening… read it aloud.'],
  micBlocked: ['Mikrofon engelli. Tarayıcı ayarlarından izin verip yeniden dene.', 'Microphone is blocked. Allow it in your browser settings and try again.'],
  noSpeech: ['Ses duyulmadı. Mikrofona yaklaşıp yeniden dene.', 'No speech detected. Move closer and try again.'],
  recFail: ['Kayıt başarısız oldu. Yeniden dene.', 'Recording failed. Try again.'],
  recording: ['Kaydediyorum… Bitince “Durdur”a dokun.', 'Recording… tap “Stop” when done.'],
  great: ['Harika okudun. Hızı biraz artırabilirsin.', 'Great reading. Try a faster speed.'],
  good: ['İyi gidiyor. Kırmızı kelimeleri dinleyip yeniden söyle.', 'Good start. Listen to the red words and try again.'],
  retry: ['Hızı düşürüp bir kez daha dinle, sonra tekrar dene.', 'Slow it down, listen once more, then try again.'],
  emptyText: ['Bir İngilizce metin yaz.', 'Write some English text.'],
  notLatin: ['Lütfen Latin harfleriyle İngilizce yaz.', 'Please write in English.'],
  maybeNot: ['Bu İngilizce olmayabilir. Yine de İngilizce sesle okunur.', 'This may not be English. It will still be read with an English voice.'],
  looksOk: ['Hazır.', 'Ready.'],
  translating: ['Çevriliyor…', 'Translating…'], trFail: ['Çeviri şu an alınamadı. Biraz sonra yeniden dene.', 'Translation is unavailable right now. Try again shortly.'],
  silent: ['Ses başlamadı. Telefonun sesini ve İngilizce konuşma sesinin yüklü olduğunu kontrol edip yeniden dene.', 'No sound started. Check your volume and that an English voice is installed, then try again.'],
  inApp: ['Bu uygulama içi tarayıcıda ses ve mikrofon çalışmayabilir. Sayfayı Chrome veya Safari’de aç.', 'Sound and microphone may not work in this in-app browser. Open the page in Chrome or Safari.'],
  noVoice: ['Bu cihazda İngilizce ses bulunamadı. Telefon ayarlarındaki metin okuma bölümünden İngilizce ses yükle.', 'No English voice on this device. Install one in your phone’s text-to-speech settings.'],
  copyLink: ['Bağlantıyı kopyala', 'Copy link'],
  diag: ['Bir şey çalışmıyor mu?', 'Something not working?'],
  diagHelp: ['Bu raporu kopyalayıp geliştiriciye gönder. Metinlerini ve kayıtlarını içermez; yalnızca cihaz özellikleri ve hata adları vardır.', 'Copy this report and send it to the developer. It holds no texts or recordings, only device features and error names.'],
  diagCopy: ['Raporu kopyala', 'Copy report'], reportCopied: ['Rapor kopyalandı.', 'Report copied.'], reportFail: ['Kopyalanamadı. Metni elle seçip kopyala.', 'Could not copy. Select the text by hand.'],
  noDef: ['Tanım bulunamadı.', 'No definition found.'], loading: ['Yükleniyor…', 'Loading…'],
  added: ['Kelime eklendi.', 'Word added.'], copied: ['Bağlantı kopyalandı.', 'Link copied.'], copyFail: ['Bağlantı kopyalanamadı.', 'Could not copy the link.'],
  right: ['Doğru! Duyduğun:', 'Correct! You heard:'], wrong: ['Değil. Duyduğun:', 'Not quite. You heard:'],
  remove: ['Sil', 'Remove'], hear: ['Dinle', 'Hear'], missed: ['kez kaçtı', 'misses'],
  goalDone: ['Bugünkü hedef tamam.', 'Today’s goal is done.'], goalLeft: ['Hedefe kalan:', 'Left to reach your goal:']
};

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} },
  raw(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  setRaw(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
};
let lang = store.raw('tda-echo-lang') || (/^tr/i.test(navigator.language) ? 'tr' : 'en');
const t = key => L[key][lang === 'tr' ? 0 : 1];
const tip = key => TIPS[key][lang === 'tr' ? 0 : 1];
const pct = n => lang === 'tr' ? '%' + n : n + '%';
const synth = window.speechSynthesis;
const hush = () => { if (synth && (synth.speaking !== false || synth.pending !== false)) synth.cancel(); };
/* Recent problems, shown only in the device report on the Progress tab. */
const problems = [];
function note(what) { problems.push(`${new Date().toTimeString().slice(0, 8)} ${what}`); if (problems.length > 12) problems.shift(); }
addEventListener('error', e => note(`script: ${e.message} (${e.lineno})`));
addEventListener('unhandledrejection', e => note(`promise: ${e.reason?.message || e.reason}`));
let toastTimer;
function toast(msg) { const el = $('toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => el.hidden = true, 2500); }
function el(tag, props = {}, ...kids) { const node = Object.assign(document.createElement(tag), props); node.append(...kids); return node; }
const cleanWord = w => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').toLowerCase().replace(/’/g, "'");

/* ---------- State ---------- */
let custom = store.get('tda-echo-texts', []);
let current = SAMPLES.daily[0];
let mode = store.raw('tda-echo-mode') || 'sentence';
let sentences = [], words = [], at = 0;
const single = () => mode !== 'all';

/* ---------- Text model ---------- */
function splitSentences(text) {
  const out = [], re = /[^.!?]+(?:[.!?]+(?!\s|["”’')\]]|$)[^.!?]+)*[.!?]*["”’')\]]*\s*/g;
  let m;
  while ((m = re.exec(text))) {
    const part = m[0].trim();
    if (part) out.push({ start: m.index + m[0].indexOf(part), text: part });
    if (!m[0]) break;
  }
  for (let i = out.length - 2; i >= 0; i--) {
    if (!/\b(Mr|Mrs|Ms|Dr|Prof|St|vs|e\.g|i\.e)\.$/.test(out[i].text)) continue;
    out[i].text = text.slice(out[i].start, out[i + 1].start + out[i + 1].text.length);
    out.splice(i + 1, 1);
  }
  return out.length ? out : [{ start: 0, text }];
}
function setText(item) {
  stopAll();
  current = item;
  sentences = splitSentences(item.text);
  at = 0; words = [];
  const box = $('text'); box.textContent = '';
  sentences.forEach((sent, si) => {
    const span = el('span', { className: 'sent' });
    const re = /\S+/g; let m, last = 0;
    sent.first = words.length;
    while ((m = re.exec(sent.text))) {
      span.append(sent.text.slice(last, m.index));
      const w = el('span', { className: 'w', textContent: m[0] });
      w.dataset.w = words.length;
      words.push({ node: w, start: m.index, end: m.index + m[0].length, sentence: si, raw: m[0] });
      span.append(w); last = m.index + m[0].length;
    }
    span.append(sent.text.slice(last));
    sent.last = words.length - 1; sent.node = span;
    box.append(span, ' ');
  });
  $('result').hidden = true; $('wordCard').hidden = true; dropRecording();
  $('tr').hidden = true; $('status').textContent = '';
  resetDictation(); paint();
}
function clearMarks(all) { words.forEach(w => w.node.classList.remove('on', 'seg-on', ...(all ? ['ok', 'miss', 'said'] : ['said']))); }
function paint() {
  sentences.forEach((sent, i) => sent.node.classList.toggle('dim', single() && i !== at));
  const dictating = mode === 'dictation';
  $('text').classList.toggle('dictating', dictating);
  const masked = dictating && !sentences[at]?.node.classList.contains('revealed');
  $('text').setAttribute('aria-hidden', masked);
  words.forEach(w => w.node.tabIndex = !masked && (!single() || w.sentence === at) ? 0 : -1);
  $('dict').hidden = !dictating;
  $('mDict').setAttribute('aria-pressed', dictating);
  $('checkBtn').disabled = dictating; $('recBtn').disabled = dictating;
  $('echoBtn').hidden = dictating;
  $('mSent').setAttribute('aria-pressed', mode === 'sentence');
  $('mAll').setAttribute('aria-pressed', mode === 'all');
  const best = store.get('tda-echo-scores', {})[sentences[at]?.text];
  $('pos').textContent = single() ? `${t('sentenceN')} ${at + 1}/${sentences.length}` + (mode === 'sentence' && best != null ? ` (${t('bestShort')} ${pct(best)})` : '') : '';
  $('prevBtn').disabled = !single() || at === 0;
  $('nextBtn').disabled = !single() || at >= sentences.length - 1;
  $('bar').style.width = single() ? `${(at + 1) / sentences.length * 100}%` : '0%';
  $('trBtn').textContent = t($('tr').hidden ? 'showTr' : 'hideTr');
  $('trBtn').setAttribute('aria-expanded', !$('tr').hidden);
}
function goTo(i) {
  if (i < 0 || i >= sentences.length) return;
  stopAll(); at = i; clearMarks(true); paint(); $('result').hidden = true; $('status').textContent = ''; dropRecording(); resetDictation();
  if (!$('tr').hidden) translate();
}

/* ---------- Speaking ---------- */
let voices = [], playing = false, run = 0, timer, watch, utterance;
function loadVoices() {
  voices = synth ? synth.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang)) : [];
  const sel = $('voice'), saved = store.raw('tda-echo-voice');
  sel.textContent = '';
  sel.append(new Option(t('autoVoice'), ''), ...voices.map(v => new Option(`${v.name} (${v.lang})`, v.voiceURI)));
  if (voices.some(v => v.voiceURI === saved)) sel.value = saved;
  showNotice();
}
const inApp = /Instagram|FBAN|FBAV|Line\/|; wv\)/i.test(navigator.userAgent);
function showNotice() {
  const noEnglish = synth && synth.getVoices().length > 0 && !voices.length;
  const key = inApp ? 'inApp' : !synth ? 'noTTS' : noEnglish ? 'noVoice' : '';
  $('notice').hidden = !key;
  $('noticeText').textContent = key ? t(key) : '';
  $('noticeCopy').hidden = key !== 'inApp';
}
const pickVoice = () => voices.find(v => v.voiceURI === $('voice').value) || voices.find(v => /^en[-_]US/i.test(v.lang)) || voices[0];
const isApple = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
if (synth && isApple) addEventListener('click', () => { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }, { capture: true, once: true });
function makeUtterance(text, rate) {
  const u = new SpeechSynthesisUtterance(text), v = pickVoice();
  u.lang = v ? v.lang : 'en-US'; if (v) u.voice = v;
  u.rate = rate || Number($('speed').value);
  return u;
}
function say(text, rate, then) {
  if (!synth) return toast(t('noTTS'));
  stopAll();
  const id = run;
  utterance = makeUtterance(text, rate);
  if (then) utterance.onend = () => { if (id === run) then(); };
  synth.speak(utterance);
}
/* Long sentences are cut at commas because some browsers stop long utterances. */
function chunks(sent) {
  const max = Math.round(170 * Math.min(1, Number($('speed').value) || 1));
  if (sent.text.length <= max) return [{ offset: 0, text: sent.text }];
  const out = []; let from = 0;
  while (sent.text.length - from > max) {
    const piece = sent.text.slice(from, from + max);
    let cut = Math.max(piece.lastIndexOf(', '), piece.lastIndexOf('; '), piece.lastIndexOf(': '));
    if (cut < max / 3) cut = piece.lastIndexOf(' ');
    if (cut < 1) cut = max - 1;
    out.push({ offset: from, text: sent.text.slice(from, from + cut + 1) });
    from += cut + 1;
  }
  out.push({ offset: from, text: sent.text.slice(from) });
  return out;
}
let wakeLock = null;
async function keepAwake() {
  try {
    if (playing && !wakeLock) {
      const lock = await navigator.wakeLock?.request('screen');
      if (!lock) return;
      if (!playing || wakeLock) return lock.release();
      wakeLock = lock; lock.onrelease = () => { if (wakeLock === lock) wakeLock = null; };
    } else if (!playing && wakeLock) { const lock = wakeLock; wakeLock = null; await lock.release(); }
  } catch (_) {}
}
function setPlaying(on) {
  playing = on; keepAwake();
  $('listenBtn').classList.toggle('playing', on);
  $('listenIcon').setAttribute('href', on ? '#i-stop' : '#i-play');
  $('listenLabel').textContent = t(on ? 'stop' : 'listen');
}
function stopSpeech() {
  run++; clearTimeout(timer); clearTimeout(watch);
  hush();
  if (playing) { setPlaying(false); clearMarks(false); $('status').textContent = ''; }
}
function play() {
  if (!synth) return toast(t('noTTS'));
  stopAll(); clearMarks(true); setPlaying(true);
  $('result').hidden = true;
  speakSentence(single() ? at : 0, run);
}
function finish() {
  setPlaying(false); clearMarks(false);
  if (single()) paint(); else $('bar').style.width = '100%';
  $('status').textContent = t(mode === 'dictation' ? 'typeNow' : 'done');
  if (mode !== 'dictation') logPractice();
}
function speakSentence(si, id) {
  const sent = sentences[si], parts = chunks(sent);
  let k = 0, started = Date.now();
  clearMarks(false);
  if (single()) { const moved = at !== si; at = si; paint(); if (moved && !$('tr').hidden) translate(); }
  const next = () => {
    if (id !== run) return;
    if (k >= parts.length) return afterSentence(si, id, Date.now() - started);
    const part = parts[k++];
    utterance = makeUtterance(part.text);
    let boundary = false;
    utterance.onstart = () => {
      if (id !== run) return;
      clearTimeout(watch);
      if (k === 1) started = Date.now();
      $('status').textContent = t('speaking');
      if (!boundary) for (let i = sent.first; i <= sent.last; i++) words[i].node.classList.add('seg-on');
    };
    utterance.onboundary = e => {
      clearTimeout(watch);
      if (id !== run || (e.name && e.name !== 'word')) return;
      boundary = true;
      const pos = part.offset + e.charIndex;
      for (let i = sent.first; i <= sent.last; i++) {
        const w = words[i], c = w.node.classList;
        c.remove('seg-on');
        c.toggle('on', pos >= w.start && pos < w.end);
        c.toggle('said', w.end <= pos);
        if (mode === 'all' && pos >= w.start) $('bar').style.width = `${(i + 1) / words.length * 100}%`;
      }
    };
    utterance.onend = () => { clearTimeout(watch); next(); };
    utterance.onerror = e => {
      if (id !== run || e.error === 'canceled' || e.error === 'interrupted') return;
      note(`speech: ${e.error}`); stopSpeech(); $('status').textContent = t('ttsError');
    };
    synth.speak(utterance);
    clearTimeout(watch);
    watch = setTimeout(() => {
      if (id !== run || synth.speaking) return;
      note('speech: did not start'); stopSpeech(); $('status').textContent = t('silent');
    }, 6000);
  };
  next();
}
function afterSentence(si, id, ms) {
  clearMarks(false);
  const echo = mode !== 'dictation' && $('echo').checked, loop = mode === 'sentence' && $('loop').checked;
  const last = si === sentences.length - 1;
  const goOn = () => {
    if (id !== run) return;
    if (loop) return speakSentence(si, id);
    if (!last && (mode === 'all' || echo)) return speakSentence(si + 1, id);
    finish();
  };
  if (!echo) { timer = setTimeout(goOn, loop ? 700 : 150); return; }
  $('status').textContent = t('yourTurn');
  timer = setTimeout(goOn, Math.max(2000, ms * 1.25));
}

/* ---------- Speak and check ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer = null;
const NUMBERS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const TENS = { 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety' };
const expand = text => text.toLowerCase().replace(/’/g, "'").replace(/\b(can't|cannot)\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
  .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\b(it|that|what|there|here|where|he|she)'s\b/g, '$1 is').replace(/\bok\b/g, 'okay');
const tokens = text => (expand(text).replace(/'/g, '').match(/[\p{L}\p{N}]+/gu) || []).map(x => /^\d+$/.test(x) ? NUMBERS[+x] || TENS[+x] || x : x);
const COMMON = new Set('a an the to of and or in on at is am are was it i he she we they my me be so as'.split(' '));
function tipFor(word) {
  if (word.includes('th')) return 'th';
  if (/^w(?!r|ho)/.test(word)) return 'w';
  if (word.includes('v')) return 'v';
  if (word.length > 4 && word.endsWith('ing')) return 'ng';
  if (word.length > 4 && word.endsWith('ed') && !word.endsWith('eed')) return 'ed';
  return null;
}
/* Longest common subsequence, so one skipped word does not fail the rest. */
function compare(target, heard) {
  const a = [], owner = [];
  target.forEach((w, i) => tokens(w).forEach(x => { a.push(x); owner.push(i); }));
  const b = tokens(heard);
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const missed = new Set(), scored = new Set(owner);
  let i = 0, j = 0;
  while (i < a.length) {
    if (j < b.length && a[i] === b[j]) { i++; j++; }
    else if (j < b.length && dp[i][j + 1] > dp[i + 1][j]) j++;
    else { missed.add(owner[i]); i++; }
  }
  return { missed, scored, score: scored.size ? Math.round((scored.size - missed.size) / scored.size * 100) : 0 };
}
const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };
const isDue = x => !x.due || x.due <= inDays(0);
/* A word leaves the list after three correct answers on three separate review days. */
function updateBank(raws, missed, scored) {
  let bank = store.get('tda-echo-words', []);
  raws.forEach((raw, i) => {
    if (!scored.has(i)) return;
    const word = cleanWord(raw), entry = bank.find(x => x.w === word);
    if (missed.has(i)) {
      if (entry) { entry.n++; entry.ok = 0; entry.due = inDays(0); } else if (word.length > 1 && !COMMON.has(word)) bank.unshift({ w: word, n: 1, ok: 0, due: inDays(0) });
    } else if (entry && isDue(entry)) {
      if (++entry.ok >= 3) bank = bank.filter(x => x !== entry);
      else entry.due = inDays(entry.ok === 1 ? 1 : 3);
    }
  });
  store.set('tda-echo-words', bank.slice(0, 100));
}
function saveScore(text, score) {
  const all = store.get('tda-echo-scores', {});
  all[text] = Math.max(score, all[text] || 0);
  store.set('tda-echo-scores', Object.fromEntries(Object.entries(all).slice(-300)));
}
function showResult(heard, first, last) {
  const slice = words.slice(first, last + 1), raws = slice.map(w => w.raw);
  const { missed, scored, score } = compare(raws, heard);
  clearMarks(true);
  const tipKeys = new Set();
  slice.forEach((w, i) => {
    if (!scored.has(i)) return;
    const bad = missed.has(i), key = tipFor(cleanWord(w.raw));
    w.node.classList.add(bad ? 'miss' : 'ok');
    if (bad && key) tipKeys.add(key);
  });
  updateBank(raws, missed, scored);
  mark('say');
  if (mode === 'sentence') { saveScore(sentences[at].text, score); paint(); refreshTicks(); }
  $('score').textContent = pct(score);
  $('verdict').textContent = t(score >= 90 ? 'great' : score >= 60 ? 'good' : 'retry');
  $('heard').textContent = heard;
  lastMissed = [...new Set(slice.filter((w, i) => scored.has(i) && missed.has(i)).map(w => cleanWord(w.raw)))];
  $('missedBtn').hidden = !lastMissed.length;
  $('goNextBtn').hidden = !(mode === 'sentence' && at < sentences.length - 1);
  $('tips').replaceChildren(...[...tipKeys].slice(0, 2).map(k => el('p', { className: 'tip', textContent: tip(k) })));
  $('result').hidden = false;
  $('status').textContent = `${pct(score)} ${t('matched')}`;
  logPractice(score);
  $('result').scrollIntoView({ block: 'nearest' });
}
function setCheck(on) { $('checkBtn').classList.toggle('live', on); $('checkLabel').textContent = t(on ? 'stop' : 'sayIt'); }
/* Listens until the whole target was said, the speaker stays quiet, or stop is tapped. */
function recognise(target, onStatus, onEnd) {
  const rec = new SR(), android = /Android/i.test(navigator.userAgent);
  let heard = '', failed = false;
  const arm = ms => { clearTimeout(rec.quiet); rec.quiet = setTimeout(() => rec.halt(), ms); };
  rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true;
  rec.onresult = e => {
    const finals = []; let interim = '';
    for (const r of Array.from(e.results)) {
      const part = r[0].transcript.trim();
      if (!r.isFinal) { interim += ' ' + part; continue; }
      /* Some Android browsers repeat the growing sentence in every final result. */
      if (android && finals.length && part.toLowerCase().startsWith(finals[finals.length - 1].toLowerCase())) finals[finals.length - 1] = part;
      else finals.push(part);
    }
    heard = (finals.join(' ') + interim).trim();
    onStatus(heard || t('listening'));
    arm(3000);
    if (!interim && compare(target, heard).score === 100) rec.halt();
  };
  rec.onerror = e => {
    if (e.error === 'aborted') return;
    note(`recognition: ${e.error}`);
    failed = true;
    onStatus(t(e.error === 'not-allowed' ? 'micBlocked' : e.error === 'no-speech' ? 'noSpeech' : 'recFail'));
  };
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(rec.quiet); clearTimeout(rec.kill); recognizer = null; setCheck(false);
    if (!heard && !failed) onStatus(t('noSpeech'));
    onEnd(heard);
  };
  rec.onend = finish;
  rec.halt = () => {
    clearTimeout(rec.kill);
    rec.kill = setTimeout(() => {
      note('recognition: no end event');
      rec.onresult = rec.onend = rec.onerror = null;
      try { rec.abort(); } catch (_) {}
      finish();
    }, 2500);
    rec.stop();
  };
  try { rec.start(); recognizer = rec; arm(9000); onStatus(t('listening')); return true; }
  catch (e) { note(`recognition start: ${e.name}`); onStatus(t('recFail')); return false; }
}
function check() {
  if (recognizer) return recognizer.halt();
  if (mode === 'dictation') return;
  if (!SR) { $('status').textContent = t('noSR'); return; }
  stopAll(); clearMarks(true); $('result').hidden = true;
  const one = single();
  const first = one ? sentences[at].first : 0, last = one ? sentences[at].last : words.length - 1;
  const started = recognise(words.slice(first, last + 1).map(w => w.raw), msg => $('status').textContent = msg, heard => { if (heard) showResult(heard, first, last); });
  if (started) setCheck(true);
}
function abortCheck() {
  if (!recognizer) return;
  clearTimeout(recognizer.quiet); clearTimeout(recognizer.kill);
  recognizer.onresult = recognizer.onend = recognizer.onerror = null;
  recognizer.abort(); recognizer = null; setCheck(false);
  document.querySelectorAll('.say.live').forEach(b => b.classList.remove('live'));
}

/* ---------- Dictation ---------- */
function resetDictation() {
  $('dictInput').value = ''; $('dictResult').textContent = '';
  sentences.forEach(x => x.node.classList.remove('revealed'));
}
function checkDictation() {
  const typed = $('dictInput').value.trim();
  if (!typed) { $('dictInput').focus(); return; }
  stopSpeech();
  const sent = sentences[at], slice = words.slice(sent.first, sent.last + 1);
  const { missed, scored, score } = compare(slice.map(w => w.raw), typed);
  clearMarks(true); sent.node.classList.add('revealed'); paint();
  slice.forEach((w, i) => { if (scored.has(i)) w.node.classList.add(missed.has(i) ? 'miss' : 'ok'); });
  $('dictResult').textContent = `${pct(score)} ${t('dictScore')}`;
  mark('dict');
  logPractice();
}

/* ---------- Record yourself ---------- */
let recorder = null, recUrl = '', asking = false;
function setRec(on) { $('recBtn').classList.toggle('live', on); $('recLabel').textContent = t(on ? 'stop' : 'recMe'); }
function dropRecording() {
  if (recUrl) URL.revokeObjectURL(recUrl);
  recUrl = ''; $('audio').removeAttribute('src'); $('mine').hidden = true;
}
function cancelRecording() {
  if (!recorder) return;
  recorder.onstop = null;
  recorder.stream.getTracks().forEach(x => x.stop());
  recorder = null; setRec(false);
}
async function record() {
  if (recorder) return recorder.stop();
  if (asking) return;
  if (!navigator.mediaDevices || !window.MediaRecorder) { $('status').textContent = t('recFail'); return; }
  stopAll(); dropRecording(); asking = true;
  const id = run;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (id !== run) { stream.getTracks().forEach(x => x.stop()); return; }
    const data = [], rec = new MediaRecorder(stream);
    rec.ondataavailable = e => data.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach(x => x.stop());
      recorder = null; setRec(false);
      recUrl = URL.createObjectURL(new Blob(data, { type: rec.mimeType }));
      $('audio').src = recUrl; $('mine').hidden = false; $('status').textContent = '';
      $('mine').scrollIntoView({ block: 'nearest' });
    };
    rec.start(); recorder = rec; setRec(true); $('status').textContent = t('recording');
  } catch (e) { note(`recording: ${e.name}`); $('status').textContent = t(e.name === 'NotAllowedError' ? 'micBlocked' : 'recFail'); }
  finally { asking = false; }
}
function stopAll() { stopSpeech(); abortCheck(); cancelRecording(); $('audio').pause(); if (typeof pauseDialogue === 'function') pauseDialogue(); }

/* ---------- Word card ---------- */
const dictionary = {};
let cardWord = '';
async function openWord(raw) {
  const w = cleanWord(raw); if (!w) return;
  cardWord = w;
  say(w, 0.75);
  $('wordCard').hidden = false; $('wcWord').textContent = w; $('wcIpa').textContent = '';
  $('wcDef').textContent = t('loading');
  const key = tipFor(w); $('wcTip').hidden = !key; if (key) $('wcTip').textContent = tip(key);
  $('wordCard').scrollIntoView({ block: 'nearest' });
  if (!dictionary[w]) {
    try {
      const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w));
      if (!r.ok && r.status !== 404) throw new Error();
      const d = r.ok ? (await r.json())[0] : null;
      const m = d?.meanings?.[0];
      dictionary[w] = { ipa: d?.phonetic || d?.phonetics?.find(p => p.text)?.text || '', def: m?.definitions?.[0] ? `(${m.partOfSpeech}) ${m.definitions[0].definition}` : '' };
    } catch (_) { if (cardWord === w) $('wcDef').textContent = t('noDef'); return; }
  }
  if (cardWord !== w) return;
  $('wcIpa').textContent = dictionary[w].ipa;
  $('wcDef').textContent = dictionary[w].def || t('noDef');
}

/* ---------- Translation ---------- */
const translations = {};
async function fetchTranslation(text) {
  if (translations[text]) return translations[text];
  const r = await fetch('https://api.mymemory.translated.net/get?langpair=en|tr&q=' + encodeURIComponent(text));
  if (!r.ok) throw new Error();
  const d = await r.json(), out = d?.responseData?.translatedText;
  if (!out || Number(d.responseStatus) !== 200) throw new Error();
  return translations[text] = out;
}
async function translate() {
  const item = current, i = at, m = mode, box = $('trText');
  const stale = () => item !== current || i !== at || m !== mode;
  $('trNote').hidden = !!item.tr;
  if (item.tr) {
    const parts = splitSentences(item.tr);
    box.textContent = m !== 'all' && parts.length === sentences.length ? parts[i].text : item.tr;
    return;
  }
  box.textContent = t('translating');
  try {
    const source = m !== 'all' ? [sentences[i]] : sentences;
    const out = [];
    for (const sent of source) for (const part of chunks(sent)) out.push(await fetchTranslation(part.text));
    if (!stale()) box.textContent = out.join(' ');
  } catch (_) { if (!stale()) box.textContent = t('trFail'); }
}

/* ---------- Picking and editing text ---------- */
const titleOf = text => text.length > 34 ? text.slice(0, 34).trim() + '…' : text;
function fillPickers(cat, index) {
  const level = $('level').value;
  const fits = (c, x) => c === 'custom' || !level || x.level === level;
  const listOf = c => c === 'custom' ? custom : SAMPLES[c];
  const cats = [...Object.keys(SAMPLES), 'custom'].filter(c => listOf(c).some(x => fits(c, x)));
  if (!cats.includes(cat)) { cat = cats[0]; index = 0; }
  $('cat').replaceChildren(...cats.map(c => new Option(t(c), c)));
  $('cat').value = cat;
  const list = listOf(cat), shown = [...list.keys()].filter(i => fits(cat, list[i]));
  if (!shown.includes(index)) index = shown[0];
  $('item').replaceChildren(...shown.map(i => new Option('', i)));
  $('item').value = index;
  refreshTicks();
  $('deleteBtn').hidden = cat !== 'custom';
  return list[index];
}
function refreshTicks() {
  const cat = $('cat').value, list = cat === 'custom' ? custom : SAMPLES[cat] || [], scores = store.get('tda-echo-scores', {});
  for (const option of $('item').options) {
    const x = list[option.value];
    const done = splitSentences(x.text).every(p => scores[p.text] >= 80);
    option.text = (done ? '✓ ' : '') + (x.title ? `${x.title} (${x.level})` : titleOf(x.text));
  }
}
function fillLevels() {
  const keep = store.raw('tda-echo-level') || '';
  $('level').replaceChildren(new Option(t('allLevels'), ''), ...['A1', 'A2', 'B1'].map(x => new Option(x, x)));
  $('level').value = keep;
}
function choose(cat, index) {
  const item = fillPickers(cat, index);
  store.set('tda-echo-last', [$('cat').value, Number($('item').value)]);
  setText(item);
}
const TR_WORDS = new Set('bir ve ama çünkü için değil nasıl nerede neden çok teşekkür merhaba günaydın lütfen istiyorum bugün yarın evet hayır ben bu ne mi'.split(' '));
function validate(text) {
  const list = text.toLocaleLowerCase('en').match(/\p{L}+/gu) || [];
  if (!list.length) return { ok: false, msg: t('emptyText') };
  if (list.some(w => /[^\p{Script=Latin}\p{M}]/u.test(w))) return { ok: false, msg: t('notLatin') };
  const hits = list.filter(w => TR_WORDS.has(w) || /[ğış]/.test(w)).length;
  return { ok: true, msg: t(hits >= 2 && hits / list.length > 0.25 ? 'maybeNot' : 'looksOk') };
}
function onInput() {
  const v = validate($('input').value);
  $('valid').textContent = v.msg; $('useBtn').disabled = !v.ok;
  $('count').textContent = `${$('input').value.length} / 500`;
}
function saveCustom(text) {
  custom = [{ text }, ...custom.filter(x => x.text !== text)].slice(0, 20);
  store.set('tda-echo-texts', custom);
  choose('custom', 0);
}
async function share() {
  const url = location.origin + location.pathname + '#t=' + encodeURIComponent(current.text);
  try {
    if (navigator.share) await navigator.share({ title: 'TDA Echo', url });
    else { await navigator.clipboard.writeText(url); toast(t('copied')); }
  } catch (e) { if (e.name !== 'AbortError') toast(t('copyFail')); }
}
function readHash() {
  if (!location.hash.startsWith('#t=')) return false;
  let text = '';
  try { text = decodeURIComponent(location.hash.slice(3)).trim().slice(0, 500); } catch (_) {}
  history.replaceState(null, '', location.pathname + location.search);
  if (!validate(text).ok) return false;
  showTab('practice'); saveCustom(text); return true;
}

/* ---------- Ear test ---------- */
let pair = null, answer = '', answered = true, hits = 0, tries = 0;
const set = () => PAIRS[$('pairSet').value];
function newPair() {
  const list = set().pairs;
  pair = list[Math.floor(Math.random() * list.length)];
  answer = pair[Math.floor(Math.random() * 2)];
  answered = false;
  pair.forEach((w, i) => { const b = $('choice' + i); b.textContent = w; b.className = ''; b.disabled = false; });
  $('pairFeedback').textContent = '';
  labelSayButtons();
}
function resetEar() {
  pair = null; answered = true; hits = tries = 0;
  $('pairScore').textContent = '0 / 0'; $('pairFeedback').textContent = '';
  $('pairTip').textContent = tip(set().key);
  set().pairs[0].forEach((w, i) => { const b = $('choice' + i); b.textContent = w; b.className = ''; b.disabled = true; });
  labelSayButtons();
}
function guess(i) {
  if (answered) return;
  answered = true; tries++;
  const ok = pair[i] === answer; if (ok) hits++;
  $('choice' + pair.indexOf(answer)).className = 'right';
  if (!ok) $('choice' + i).className = 'wrong';
  $('pairFeedback').textContent = `${t(ok ? 'right' : 'wrong')} ${answer}`;
  $('pairScore').textContent = `${hits} / ${tries}`;
  mark('ear');
  if (tries % 5 === 0) logPractice();
}

/* ---------- Words and progress ---------- */
function renderWords() {
  const bank = store.get('tda-echo-words', []).sort((a, b) => (a.due || '').localeCompare(b.due || ''));
  $('dueCount').textContent = bank.length ? `${t('dueToday')} ${bank.filter(isDue).length} / ${bank.length}` : '';
  $('noWords').hidden = bank.length > 0; $('drillBtn').hidden = !bank.length;
  $('wordList').replaceChildren(...bank.map(x => el('li', { className: 'word' },
    el('b', { textContent: x.w, lang: 'en' }),
    el('span', { className: 'small muted', textContent: `${x.n ? `${x.n} ${t('missed')}, ` : ''}${isDue(x) ? t('dueNow') : new Date(x.due + 'T12:00').toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'short' })}` }),
    el('button', { textContent: t('hear'), onclick: () => say(x.w, 0.75) }),
    el('button', { className: 'plain', textContent: t('remove'), onclick: () => { store.set('tda-echo-words', bank.filter(y => y.w !== x.w)); renderWords(); } }))));
}
function drill() {
  const bank = store.get('tda-echo-words', []), due = bank.filter(isDue);
  const text = (due.length ? due : bank).slice(0, 12).map(x => x.w[0].toUpperCase() + x.w.slice(1) + '.').join(' ').slice(0, 500);
  showTab('practice'); setMode('sentence');
  setText({ text });
  $('item').selectedIndex = -1; $('deleteBtn').hidden = true;
}
const dayKey = d => d.toLocaleDateString('en-CA');
const loadStats = () => store.get('tda-echo-stats', null) || { days: {}, best: null };
function logPractice(score) {
  const st = loadStats(), k = dayKey(new Date());
  st.days[k] = (st.days[k] || 0) + 1;
  if (score != null && (st.best == null || score > st.best)) st.best = score;
  store.set('tda-echo-stats', st);
  if (st.days[k] === Number($('goal').value)) toast(t('goalDone'));
  renderStats();
}
function renderStats() {
  const st = loadStats(), now = st.days[dayKey(new Date())] || 0, goal = Number($('goal').value);
  let streak = 0; const d = new Date();
  if (!st.days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (st.days[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
  $('stStreak').textContent = streak; $('stToday').textContent = now;
  $('stBest').textContent = st.best == null ? '–' : pct(st.best);
  $('goalBar').style.width = Math.min(100, now / goal * 100) + '%';
  $('goalText').textContent = now >= goal ? t('goalDone') : `${t('goalLeft')} ${goal - now}`;
  const days = [...Array(7)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return x; });
  const max = Math.max(goal, ...days.map(x => st.days[dayKey(x)] || 0));
  $('week').replaceChildren(...days.map(x => {
    const n = st.days[dayKey(x)] || 0;
    const bar = el('i'); bar.style.height = (n / max * 70) + '%';
    return el('div', {}, el('span', { textContent: n }), bar, el('span', { className: 'muted', textContent: x.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { weekday: 'short' }) }));
  }));
}

/* ---------- Today's plan ---------- */
const PLAN = [['say', 3, 'planSay'], ['ear', 5, 'planEar'], ['dict', 1, 'planDict'], ['dlg', 1, 'planDlg']];
function loadPlan() {
  const p = store.get('tda-echo-plan', null), day = dayKey(new Date());
  return p && p.day === day ? p : { day, say: 0, ear: 0, dict: 0, dlg: 0 };
}
function mark(key) {
  const p = loadPlan(), goal = PLAN.find(x => x[0] === key)[1];
  if (p[key] >= goal) return;
  p[key]++; store.set('tda-echo-plan', p); renderPlan();
  if (PLAN.every(([k, n]) => p[k] >= n)) toast(t('planDone'));
}
function renderPlan() {
  const p = loadPlan(), done = PLAN.filter(([k, n]) => p[k] >= n).length;
  $('planCount').textContent = `${done}/${PLAN.length}`;
  $('planList').replaceChildren(...PLAN.map(([key, goal, label]) => el('li', {},
    el('button', { className: p[key] >= goal ? 'done' : '', onclick: () => openTask(key) },
      el('span', { textContent: (p[key] >= goal ? '✓ ' : '') + t(label) }),
      el('span', { className: 'muted', textContent: `${Math.min(p[key] || 0, goal)}/${goal}` })))));
}
function openTask(key) {
  $('plan').open = false;
  if (key === 'ear') return showTab('ear');
  if (key === 'dlg') return showTab('dialog');
  setMode(key === 'dict' ? 'dictation' : 'sentence');
  $('text').scrollIntoView({ block: 'center' });
}

/* ---------- Say a sound pair ---------- */
function sayPair(i) {
  if (recognizer) return recognizer.halt();
  stopAll();
  const chosen = pair || set().pairs[0], word = chosen[i], other = chosen[1 - i], button = $('say' + i), out = $('sayFeedback');
  const started = recognise([word], msg => out.textContent = msg, heard => {
    button.classList.remove('live');
    if (!heard) return;
    const got = tokens(heard);
    if (got.includes(word)) out.textContent = `${t('heardRight')} ${word}`;
    else if (got.includes(other)) out.textContent = `${t('heardOther')} ${other}. ${tip(set().key)}`;
    else out.textContent = `${t('heard')} ${heard}`;
    logPractice();
  });
  if (started) button.classList.add('live');
}
function labelSayButtons() {
  const chosen = pair || set().pairs[0];
  chosen.forEach((w, i) => { $('say' + i).textContent = w; $('say' + i).classList.remove('live'); });
  $('sayFeedback').textContent = '';
  $('sayBox').hidden = !SR;
}

/* ---------- Backup ---------- */
const BACKUP = {
  'tda-echo-texts': v => Array.isArray(v) && v.every(x => typeof x?.text === 'string' && x.text.length <= 500),
  'tda-echo-words': v => Array.isArray(v) && v.every(x => typeof x?.w === 'string' && Number.isFinite(x.n) && Number.isFinite(x.ok)),
  'tda-echo-stats': v => v && typeof v.days === 'object' && v.days !== null && Object.values(v.days).every(Number.isFinite) && (v.best === null || Number.isFinite(v.best)),
  'tda-echo-scores': v => v && typeof v === 'object' && Object.values(v).every(Number.isFinite)
};
function exportData() {
  const data = {};
  for (const key in BACKUP) { const v = store.get(key, null); if (v) data[key] = v; }
  const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  el('a', { href: url, download: 'tda-echo-yedek.json' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function importData(file) {
  try {
    const data = JSON.parse(await file.text());
    const good = Object.keys(BACKUP).filter(k => k in data && BACKUP[k](data[k]));
    if (!good.length) throw new Error();
    if (!confirm(t('importAsk'))) return;
    good.forEach(k => store.set(k, data[k]));
    custom = store.get('tda-echo-texts', []);
    choose('daily', 0); renderStats(); renderWords(); toast(t('imported'));
  } catch (_) { toast(t('importFail')); }
}

/* ---------- Device report ---------- */
function deviceReport() {
  const yes = x => x ? 'var' : 'yok';
  return [
    'TDA Echo v11',
    `Tarayıcı: ${navigator.userAgent}`,
    `Ekran: ${innerWidth}x${innerHeight}, dil: ${navigator.language}`,
    `Sesli okuma: ${yes(synth)}, İngilizce ses sayısı: ${voices.length}`,
    `Seçili ses: ${pickVoice()?.name || 'yok'}`,
    `Konuşma tanıma: ${yes(SR)}`,
    `Ses kaydı: ${yes(navigator.mediaDevices && window.MediaRecorder)}`,
    `Uygulama içi tarayıcı: ${inApp ? 'evet' : 'hayır'}`,
    `Son sorunlar: ${problems.length ? '\n' + problems.join('\n') : 'yok'}`
  ].join('\n');
}

/* ---------- Quick controls and next steps ---------- */
const SPEEDS = [0.7, 0.85, 1, 1.15];
let lastMissed = [];
function syncQuick() {
  $('speedVal').textContent = Number($('speed').value) + '×';
  $('speedBtn').textContent = `${t('speed')} ${Number($('speed').value)}×`;
  $('echoBtn').setAttribute('aria-pressed', $('echo').checked);
}
function setSpeed(value) { $('speed').value = value; store.setRaw('tda-echo-speed', $('speed').value); syncQuick(); }
function setEcho(on) { $('echo').checked = on; store.setRaw('tda-echo-echo', on ? '1' : '0'); syncQuick(); }
function hearWords(list, i = 0) {
  say(list[i], 0.75, () => { if (i + 1 < list.length) timer = setTimeout(() => hearWords(list, i + 1), 450); });
}

/* ---------- Shell ---------- */
function showTab(name) {
  stopAll();
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === name));
  ['practice', 'dialog', 'ear', 'words', 'progress'].forEach(v => $('v-' + v).hidden = v !== name);
  $('dock').hidden = name !== 'practice';
  if (name === 'words') renderWords();
  if (name === 'progress') { renderStats(); $('diag').open = false; }
  if (name === 'practice') renderPlan();
  scrollTo(0, 0);
}
function setMode(m) {
  stopAll(); mode = m; store.setRaw('tda-echo-mode', m);
  clearMarks(true); $('result').hidden = true; $('status').textContent = ''; dropRecording(); resetDictation();
  paint(); if (!$('tr').hidden) translate();
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach(n => n.textContent = t(n.dataset.i));
  document.querySelectorAll('[data-ia]').forEach(n => n.setAttribute('aria-label', t(n.dataset.ia)));
  $('langBtn').textContent = lang === 'tr' ? 'EN' : 'TR';
  setPlaying(playing); setCheck(false); setRec(false); syncQuick();
  fillLevels();
  if ($('cat').value) {
    const drilling = $('item').selectedIndex < 0;
    fillPickers($('cat').value, Number($('item').value));
    if (drilling) $('item').selectedIndex = -1;
  }
  $('pairSet').replaceChildren(...PAIRS.map((p, i) => new Option(p.name, i)));
  resetEar(); loadVoices(); renderStats(); renderWords(); renderPlan();
  if (typeof fillDialogueMenus === 'function') { fillDialogueMenus(); renderDialogue(); }
  if (sentences.length) { paint(); $('status').textContent = ''; $('result').hidden = true; }
}

document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => showTab(b.dataset.tab));
$('langBtn').onclick = () => { stopAll(); const i = $('pairSet').value; lang = lang === 'tr' ? 'en' : 'tr'; store.setRaw('tda-echo-lang', lang); applyLang(); $('pairSet').value = i; resetEar(); };
$('themeBtn').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next; store.setRaw('tda-echo-theme', next); themeColor();
};
const themeColor = () => document.querySelector('meta[name=theme-color]').content = document.documentElement.dataset.theme === 'dark' ? '#070d1c' : '#ffffff';
$('cat').onchange = () => choose($('cat').value, 0);
$('level').onchange = () => { store.setRaw('tda-echo-level', $('level').value); choose($('cat').value, Number($('item').value)); };
$('item').onchange = () => choose($('cat').value, Number($('item').value));
$('editBtn').onclick = () => { stopAll(); $('editor').hidden = false; $('input').value = $('cat').value === 'custom' ? current.text : ''; onInput(); $('input').focus(); };
$('cancelBtn').onclick = () => $('editor').hidden = true;
$('input').oninput = onInput;
$('useBtn').onclick = () => { const text = $('input').value.trim().replace(/\s+/g, ' '); if (!validate(text).ok) return; $('editor').hidden = true; saveCustom(text); };
$('deleteBtn').onclick = () => { custom.splice(Number($('item').value), 1); store.set('tda-echo-texts', custom); choose(custom.length ? 'custom' : 'daily', 0); };
$('shareBtn').onclick = share;
$('noticeCopy').onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast(t('copied')); } catch (_) { toast(t('copyFail')); } };
$('mSent').onclick = () => setMode('sentence');
$('mAll').onclick = () => setMode('all');
$('mDict').onclick = () => setMode('dictation');
$('dictCheck').onclick = checkDictation;
$('dictShow').onclick = () => { sentences[at].node.classList.add('revealed'); paint(); };
$('dictInput').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); checkDictation(); } };
$('trBtn').onclick = () => { $('tr').hidden = !$('tr').hidden; paint(); if (!$('tr').hidden) translate(); };
$('text').onclick = e => {
  const node = e.target.closest('.w'); if (!node) return;
  const w = words[node.dataset.w];
  if (mode === 'dictation' && !sentences[w.sentence].node.classList.contains('revealed') && !node.matches('.ok,.miss')) return;
  if (mode === 'sentence' && w.sentence !== at) goTo(w.sentence);
  openWord(w.raw);
};
$('text').onkeydown = e => { if (e.key === 'Enter' && e.target.matches('.w')) e.target.click(); };
$('wcClose').onclick = () => $('wordCard').hidden = true;
$('wcSlow').onclick = () => say(cardWord, 0.6);
$('wcNorm').onclick = () => say(cardWord, 1);
$('wcAdd').onclick = () => {
  const bank = store.get('tda-echo-words', []);
  if (!bank.some(x => x.w === cardWord)) store.set('tda-echo-words', [{ w: cardWord, n: 0, ok: 0 }, ...bank].slice(0, 100));
  toast(t('added'));
};
$('listenBtn').onclick = () => playing ? stopSpeech() : play();
$('checkBtn').onclick = check;
$('recBtn').onclick = record;
$('prevBtn').onclick = () => goTo(at - 1);
$('nextBtn').onclick = () => goTo(at + 1);
$('compareBtn').onclick = () => {
  const parts = (single() ? [sentences[at]] : sentences).flatMap(chunks);
  const next = i => say(parts[i].text, 0, () => i + 1 < parts.length ? next(i + 1) : $('audio').play());
  next(0);
};
$('speed').oninput = () => setSpeed($('speed').value);
$('speedBtn').onclick = () => setSpeed(SPEEDS.find(v => v > Number($('speed').value) + 0.001) || SPEEDS[0]);
$('echoBtn').onclick = () => { setEcho(!$('echo').checked); if ($('echo').checked) toast(t('echoHelp')); };
$('missedBtn').onclick = () => hearWords(lastMissed);
$('againBtn').onclick = check;
$('goNextBtn').onclick = () => { goTo(at + 1); scrollTo(0, 0); };
$('voice').onchange = () => store.setRaw('tda-echo-voice', $('voice').value);
['echo', 'loop'].forEach(id => { $(id).checked = store.raw('tda-echo-' + id) === '1'; $(id).onchange = () => { store.setRaw('tda-echo-' + id, $(id).checked ? '1' : '0'); syncQuick(); }; });
$('pairSet').onchange = () => { stopAll(); resetEar(); };
$('pairPlay').onclick = () => { if (answered) newPair(); say(answer, 0.85); };
$('choice0').onclick = () => guess(0);
$('choice1').onclick = () => guess(1);
$('pairBoth').onclick = () => { const p = pair || set().pairs[0]; say(p[0], 0.8, () => { timer = setTimeout(() => say(p[1], 0.8), 450); }); };
$('drillBtn').onclick = drill;
$('diag').ontoggle = () => { if ($('diag').open) $('diagText').textContent = deviceReport(); };
$('diagCopy').onclick = async () => {
  $('diagText').textContent = deviceReport();
  try { await navigator.clipboard.writeText($('diagText').textContent); toast(t('reportCopied')); } catch (_) { toast(t('reportFail')); }
};
$('say0').onclick = () => sayPair(0);
$('say1').onclick = () => sayPair(1);
$('exportBtn').onclick = exportData;
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = e => { if (e.target.files[0]) importData(e.target.files[0]); e.target.value = ''; };
$('goal').onchange = () => { store.setRaw('tda-echo-goal', $('goal').value); renderStats(); };
$('resetBtn').onclick = () => { if (confirm(t('resetAsk'))) { store.set('tda-echo-stats', { days: {}, best: null }); store.set('tda-echo-scores', {}); store.set('tda-echo-plan', null); renderPlan(); renderStats(); refreshTicks(); paint(); } };

document.addEventListener('keydown', e => {
  if ($('v-practice').hidden || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select,button,summary,audio')) return;
  if (e.code === 'Space') { e.preventDefault(); $('listenBtn').click(); }
  else if (e.code === 'KeyR') check();
  else if (e.code === 'ArrowLeft') goTo(at - 1);
  else if (e.code === 'ArrowRight') goTo(at + 1);
});

let installEvent;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; $('installBtn').hidden = false; });
$('installBtn').onclick = async () => { await installEvent.prompt(); $('installBtn').hidden = true; };
addEventListener('hashchange', readHash);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); });
for (const ms of [800, 2500]) setTimeout(() => { if (synth && !voices.length) loadVoices(); }, ms);
if (synth) synth.addEventListener?.('voiceschanged', loadVoices);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});

$('speed').value = store.raw('tda-echo-speed') || 1;
$('goal').value = store.raw('tda-echo-goal') || 5;
if (innerWidth < 900) $('settings').open = false;
themeColor();
/* Runs after dialog.js has loaded, so its labels are translated too. */
addEventListener('DOMContentLoaded', () => {
  applyLang();
  if (!readHash()) { const [c, i] = store.get('tda-echo-last', ['daily', 0]); choose(c, i); }
});
