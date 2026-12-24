'use strict';
/* Dialogue practice: the app reads one role, you speak the other. */
const DIALOGUES = [
  { name: ['Kafede sipariş', 'Ordering at a café'], level: 'A2', roles: [['Garson', 'Barista'], ['Müşteri', 'Customer']], lines: [
    [0, 'Hi there! What can I get for you?', 'Merhaba! Size ne verebilirim?'],
    [1, 'Could I have a small coffee with milk, please?', 'Küçük bir sütlü kahve alabilir miyim lütfen?'],
    [0, 'Sure. Anything to eat?', 'Tabii. Yiyecek bir şey ister misiniz?'],
    [1, 'Yes, I would like a cheese sandwich.', 'Evet, peynirli sandviç istiyorum.'],
    [0, 'Is that for here or to go?', 'Burada mı yiyeceksiniz, paket mi?'],
    [1, 'For here, please.', 'Burada, lütfen.'],
    [0, 'Great. Please pay over there.', 'Harika. Ödemeyi şurada yapabilirsiniz.'],
    [1, 'No problem. Thank you very much.', 'Sorun değil. Çok teşekkür ederim.']] },
  { name: ['Havalimanında', 'At the airport'], level: 'A2', roles: [['Görevli', 'Agent'], ['Yolcu', 'Passenger']], lines: [
    [0, 'Good morning. May I see your passport, please?', 'Günaydın. Pasaportunuzu görebilir miyim lütfen?'],
    [1, 'Here is my passport and my ticket.', 'Pasaportum ve biletim burada.'],
    [0, 'Are you checking any bags today?', 'Bugün bagaj verecek misiniz?'],
    [1, 'Just one suitcase.', 'Sadece bir valiz.'],
    [0, 'Would you like a window seat or an aisle seat?', 'Cam kenarı mı koridor mu istersiniz?'],
    [1, 'A window seat, if possible.', 'Mümkünse cam kenarı.'],
    [0, 'Here is your boarding pass. Have a nice flight.', 'Biniş kartınız burada. İyi uçuşlar.'],
    [1, 'Thank you. Where is the security check?', 'Teşekkürler. Güvenlik kontrolü nerede?']] },
  { name: ['Otele giriş', 'Checking in at a hotel'], level: 'A2', roles: [['Resepsiyonist', 'Receptionist'], ['Misafir', 'Guest']], lines: [
    [0, 'Welcome. Do you have a reservation?', 'Hoş geldiniz. Rezervasyonunuz var mı?'],
    [1, 'Yes, I booked a room for two nights.', 'Evet, iki gecelik bir oda ayırtmıştım.'],
    [0, 'Breakfast is served from seven to ten.', 'Kahvaltı yediden ona kadar.'],
    [1, 'Great. Is there free internet?', 'Harika. Ücretsiz internet var mı?'],
    [0, 'Yes, the password is on your key card.', 'Evet, şifre oda kartınızın üzerinde.'],
    [1, 'Perfect. Thank you for your help.', 'Mükemmel. Yardımınız için teşekkürler.']] },
  { name: ['İş görüşmesi', 'Job interview'], level: 'B1', roles: [['Görüşmeci', 'Interviewer'], ['Aday', 'Candidate']], lines: [
    [0, 'Please tell me a little about yourself.', 'Lütfen biraz kendinizden bahsedin.'],
    [1, 'I am a software developer and I enjoy building useful tools.', 'Yazılım geliştiriciyim ve faydalı araçlar yapmayı seviyorum.'],
    [0, 'What are your strengths?', 'Güçlü yönleriniz neler?'],
    [1, 'I learn quickly and I work well in a team.', 'Hızlı öğrenirim ve ekip içinde iyi çalışırım.'],
    [0, 'Why do you want to work here?', 'Neden burada çalışmak istiyorsunuz?'],
    [1, 'I like your products and I want to help them grow.', 'Ürünlerinizi beğeniyorum ve büyümelerine katkı sağlamak istiyorum.'],
    [0, 'Do you have any questions for us?', 'Bize sormak istediğiniz bir şey var mı?'],
    [1, 'Yes. What does a normal day look like?', 'Evet. Sıradan bir gün nasıl geçiyor?']] },
  { name: ['Eczanede', 'At the pharmacy'], level: 'A2', roles: [['Eczacı', 'Pharmacist'], ['Müşteri', 'Customer']], lines: [
    [0, 'Hello. How can I help you?', 'Merhaba. Nasıl yardımcı olabilirim?'],
    [1, 'I have a headache and a sore throat.', 'Başım ve boğazım ağrıyor.'],
    [0, 'When did it start?', 'Ne zaman başladı?'],
    [1, 'It started yesterday evening.', 'Dün akşam başladı.'],
    [0, 'Are you allergic to any medicine?', 'Herhangi bir ilaca alerjiniz var mı?'],
    [1, 'No, I am not.', 'Hayır, yok.'],
    [0, 'Please see a doctor if it does not get better.', 'Geçmezse lütfen bir doktora görünün.'],
    [1, 'I will. Thank you very much.', 'Görüneceğim. Çok teşekkür ederim.']] },
  { name: ['Yol tarifi', 'Asking for directions'], level: 'A1', roles: [['Yoldan geçen', 'Passer-by'], ['Turist', 'Visitor']], lines: [
    [1, 'Excuse me, is there a bank near here?', 'Affedersiniz, buralarda bir banka var mı?'],
    [0, 'Yes, there is one next to the post office.', 'Evet, postanenin yanında bir tane var.'],
    [1, 'How can I get there?', 'Oraya nasıl gidebilirim?'],
    [0, 'Go straight and take the second street on the right.', 'Düz gidin ve sağdaki ikinci sokağa girin.'],
    [1, 'Is it far from here?', 'Buradan uzak mı?'],
    [0, 'No, it is about a five minute walk.', 'Hayır, yürüyerek beş dakika kadar.'],
    [1, 'Thank you. Have a nice day.', 'Teşekkürler. İyi günler.']] },
  { name: ['Kıyafet alışverişi', 'Shopping for clothes'], level: 'A2', roles: [['Satıcı', 'Shop assistant'], ['Müşteri', 'Customer']], lines: [
    [0, 'Hello. Are you looking for anything special?', 'Merhaba. Özel bir şey mi arıyorsunuz?'],
    [1, 'I am looking for a warm jacket.', 'Kalın bir mont arıyorum.'],
    [0, 'What size do you wear?', 'Kaç beden giyiyorsunuz?'],
    [1, 'Medium, I think. Can I try it on?', 'Sanırım orta beden. Deneyebilir miyim?'],
    [0, 'Of course. The fitting room is over there.', 'Tabii. Deneme kabini şurada.'],
    [1, 'It fits well. How much is it?', 'Tam oldu. Ne kadar?'],
    [0, 'It is forty dollars today.', 'Bugün kırk dolar.'],
    [1, 'Great, I will take it.', 'Harika, alıyorum.']] },
  { name: ['Telefonda randevu', 'Booking by phone'], level: 'B1', roles: [['Görevli', 'Receptionist'], ['Arayan', 'Caller']], lines: [
    [0, 'Good afternoon. How may I help you?', 'İyi günler. Nasıl yardımcı olabilirim?'],
    [1, 'I would like to make an appointment.', 'Randevu almak istiyorum.'],
    [0, 'Is Friday morning good for you?', 'Cuma sabahı size uygun mu?'],
    [1, 'I am afraid I am busy then. What about the afternoon?', 'Maalesef o saatte doluyum. Öğleden sonra olur mu?'],
    [0, 'We have a free time at three.', 'Saat üçte boşluğumuz var.'],
    [1, 'Three is perfect for me.', 'Üç benim için çok uygun.'],
    [0, 'Could you tell me your name, please?', 'Adınızı söyler misiniz lütfen?'],
    [1, 'Sure. My name is Deniz.', 'Tabii. Adım Deniz.']] },
  { name: ['Tanışma', 'Meeting someone'], level: 'A1', roles: [['Ali', 'Ali'], ['Sen', 'You']], lines: [
    [0, 'Hello! My name is Ali. What is your name?', 'Merhaba! Benim adım Ali. Senin adın ne?'],
    [1, 'Hi Ali. My name is Ece.', 'Merhaba Ali. Benim adım Ece.'],
    [0, 'Where are you from?', 'Nerelisin?'],
    [1, 'I am from Turkey.', 'Türkiyeliyim.'],
    [0, 'What do you do?', 'Ne iş yapıyorsun?'],
    [1, 'I am a student.', 'Öğrenciyim.'],
    [0, 'Nice to meet you.', 'Tanıştığımıza memnun oldum.'],
    [1, 'Nice to meet you too.', 'Ben de memnun oldum.']] },
  { name: ['İşte bir sorun', 'A problem at work'], level: 'B1', roles: [['Ekip arkadaşı', 'Colleague'], ['Sen', 'You']], lines: [
    [0, 'Do you have a minute? The new page is not loading.', 'Bir dakikan var mı? Yeni sayfa açılmıyor.'],
    [1, 'Sure. When did you first notice it?', 'Tabii. İlk ne zaman fark ettin?'],
    [0, 'About an hour ago, right after the update.', 'Yaklaşık bir saat önce, güncellemeden hemen sonra.'],
    [1, 'In that case, we should undo the update first.', 'O halde önce güncellemeyi geri almalıyız.'],
    [0, 'Good idea. Should I tell the rest of the team?', 'İyi fikir. Ekibin geri kalanına haber vereyim mi?'],
    [1, 'Yes, please. I will look for the cause in the meantime.', 'Evet, lütfen. Bu sırada ben de nedenini araştıracağım.']] }
];
Object.assign(L, {
  dlgPick: ['Senaryo', 'Scene'], dlgRole: ['Senin rolün', 'Your role'], dlgHide: ['Repliğimi gizle: Türkçesinden İngilizcesini söyleyeyim', 'Hide my line: I say it in English from the Turkish'],
  dlgStart: ['Diyaloğu başlat', 'Start dialogue'], dlgRestart: ['Baştan başla', 'Start again'], dlgResume: ['Devam et', 'Resume'],
  dlgSay: ['Repliğimi söyle', 'Say my line'], dlgModel: ['Örneği dinle', 'Hear it'], dlgSkip: ['Sonraki', 'Next'], dlgSaid: ['Söyledim, devam', 'I said it, continue'],
  dlgSwap: ['Rolleri değiştir', 'Swap roles'], dlgEnd: ['Diyalog bitti.', 'Dialogue finished.'], dlgAvg: ['Ortalama eşleşme:', 'Average match:'],
  dlgYou: ['Sen', 'You'], dlgTurn: ['Sıra sende.', 'Your turn.'],
  dlgHideNote: ['Gizli modda skor örnek cümleye göredir; farklı ama doğru bir ifade düşük puan alabilir.', 'With the line hidden, the score compares against the model sentence, so other correct wording can score low.']
});

let dlg = null, dlgToken = 0, dlgPaused = false, dlgNote = '';
const pick = pair => pair[lang === 'tr' ? 0 : 1];

/* Cancels anything pending; the learner resumes with a button. */
function pauseDialogue() {
  dlgToken++;
  if (dlg && !dlg.done) { dlgPaused = true; renderDialogue(); }
}
function dlgSpeak(text, partner, then) {
  const id = dlgToken;
  if (!synth) { if (then) setTimeout(() => id === dlgToken && then(), 1500); return; }
  hush();
  utterance = makeUtterance(text);
  if (partner) {
    const other = voices.find(v => v !== pickVoice() && /^en[-_](US|GB)/i.test(v.lang));
    if (other) { utterance.voice = other; utterance.lang = other.lang; } else utterance.pitch = 0.8;
  }
  if (then) utterance.onend = utterance.onerror = e => {
    if (id !== dlgToken || e?.error === 'canceled' || e?.error === 'interrupted') return;
    then();
  };
  synth.speak(utterance);
}
function startDialogue() {
  stopAll();
  dlg = { scene: DIALOGUES[$('dlgScene').value], role: Number($('dlgRole').value), line: 0, scores: {}, done: false, mine: false };
  dlgPaused = false;
  runLine();
}
function runLine() {
  dlgNote = '';
  const line = dlg.scene.lines[dlg.line];
  if (!line) {
    dlg.done = true; dlg.mine = false;
    if (!SR || Object.keys(dlg.scores).length) { logPractice(); mark('dlg'); }
    renderDialogue(); return;
  }
  dlg.mine = line[0] === dlg.role;
  renderDialogue();
  if (!dlg.mine) {
    const id = dlgToken;
    setTimeout(() => { if (id === dlgToken) dlgSpeak(line[1], true, advance); }, 250);
  }
}
function advance() { dlgToken++; dlg.line++; runLine(); }
function resumeDialogue() { dlgPaused = false; dlgToken++; runLine(); }
function sayLine() {
  if (recognizer) return recognizer.halt();
  dlgToken++;
  hush();
  const id = dlgToken, index = dlg.line, raws = dlg.scene.lines[index][1].split(/\s+/);
  const started = recognise(raws, msg => { dlgNote = msg; const n = $('dlgNote'); if (n) n.textContent = msg; }, heard => {
    if (id !== dlgToken) return;
    if (heard) {
      const { missed, scored, score } = compare(raws, heard);
      updateBank(raws, missed, scored);
      dlg.scores[index] = { score, missed, heard };
      logPractice(score);
      dlgNote = `${pct(score)} ${t('matched')}`;
      if (score >= 80) setTimeout(() => id === dlgToken && advance(), 1600);
    }
    renderDialogue();
  });
  if (started) renderDialogue();
}
function bubble(line, i) {
  const [who, en, tr] = line, mine = who === dlg.role, result = dlg.scores[i];
  const current = i === dlg.line && !dlg.done;
  const hidden = mine && $('dlgHide').checked && current && !result && !dlg.revealed?.has(i);
  const text = el('p', { className: 'line', lang: hidden ? 'tr' : 'en' });
  if (hidden) text.textContent = tr;
  else if (result) en.split(/\s+/).forEach((w, k) => text.append(el('span', { className: result.missed.has(k) ? 'bad' : 'good', textContent: w }), ' '));
  else text.textContent = en;
  return el('li', { className: 'bubble' + (mine ? ' mine' : '') + (current ? ' now' : '') },
    el('span', { className: 'small muted', textContent: (mine ? t('dlgYou') + ': ' : '') + pick(dlg.scene.roles[who]) + (result ? `, ${pct(result.score)}` : '') }),
    text,
    ...(hidden ? [] : [el('p', { className: 'small muted', textContent: tr, lang: 'tr' })]));
}
function renderDialogue() {
  const chat = $('dlgChat'), actions = $('dlgActions');
  chat.replaceChildren(); actions.replaceChildren();
  $('dlgSetup').open = !dlg;
  $('dlgStart').textContent = t(dlg ? 'dlgRestart' : 'dlgStart');
  if (!dlg) return;
  dlg.scene.lines.slice(0, dlg.line + 1).forEach((line, i) => chat.append(bubble(line, i)));
  const button = (key, onclick, primary) => el('button', { textContent: t(key), onclick, className: primary ? 'primary' : '' });
  const note = el('p', { id: 'dlgNote', className: 'small muted', textContent: dlgNote || (dlg.mine && !dlgPaused ? t('dlgTurn') : '') });
  note.setAttribute('role', 'status');
  if (dlg.done) {
    const values = Object.values(dlg.scores).map(x => x.score);
    const avg = values.length ? ` ${t('dlgAvg')} ${pct(Math.round(values.reduce((a, b) => a + b, 0) / values.length))}` : '';
    note.textContent = t('dlgEnd') + avg;
    actions.append(note, button('dlgSwap', () => { $('dlgRole').value = 1 - dlg.role; startDialogue(); }, true), button('dlgRestart', startDialogue));
  } else if (dlgPaused) {
    actions.append(note, button('dlgResume', resumeDialogue, true));
  } else if (dlg.mine) {
    const listening = !!recognizer, buttons = [];
    if (SR) buttons.push(button(listening ? 'stop' : 'dlgSay', sayLine, true));
    buttons.push(button('dlgModel', () => {
      abortCheck(); dlgToken++;
      (dlg.revealed ||= new Set()).add(dlg.line);
      renderDialogue(); dlgSpeak(dlg.scene.lines[dlg.line][1], false);
    }));
    buttons.push(button(SR ? 'dlgSkip' : 'dlgSaid', () => { abortCheck(); advance(); }, !SR));
    actions.append(note, ...buttons);
  } else {
    actions.append(note, button('dlgSkip', () => { hush(); advance(); }));
  }
  if (!$('v-dialog').hidden) actions.scrollIntoView({ block: 'nearest' });
}
function fillDialogueMenus() {
  const scene = $('dlgScene').value || 0, role = $('dlgRole').value || 1;
  $('dlgScene').replaceChildren(...DIALOGUES.map((d, i) => new Option(`${pick(d.name)} (${d.level})`, i)));
  $('dlgScene').value = scene;
  $('dlgRole').replaceChildren(...DIALOGUES[scene].roles.map((r, i) => new Option(pick(r), i)));
  $('dlgRole').value = role;
}
$('dlgScene').onchange = () => { stopAll(); dlg = null; fillDialogueMenus(); renderDialogue(); };
$('dlgRole').onchange = () => { stopAll(); dlg = null; renderDialogue(); };
$('dlgStart').onclick = startDialogue;
$('dlgHide').onchange = () => { if (dlg) renderDialogue(); };
