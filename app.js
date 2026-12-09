// ¡Hablemos! – Spanisch für Kolumbien. Reines Browser-JS, keine Server, alles bleibt auf dem Handy.
'use strict';
(() => {
const I = window.INHALT;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const SPEICHER = 'hablemos.v1';
const EINST_STANDARD = { tempo: 0.9, laut: true, erkennung: 'es-CO', stimme: '' };

// ---------- Speicher ----------
const S = Object.assign({ fortschritt: {}, tage: {}, konflikt: false }, JSON.parse(localStorage.getItem(SPEICHER) || '{}'));
S.einst = Object.assign({}, EINST_STANDARD, S.einst);
const speichern = () => localStorage.setItem(SPEICHER, JSON.stringify(S));
// Handys (Android/iPhone) können Mikrofon-Aufnahme und Spracherkennung nicht gleichzeitig.
const MOBIL = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const getrennt = () => MOBIL || S.konflikt;
const ERK_SPRACHEN = ['es-CO', 'es-US', 'es-MX', 'es-419', 'es-ES'];
const datum = (plusTage = 0) => { const d = new Date(); d.setDate(d.getDate() + plusTage); return d.toLocaleDateString('sv'); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lautHtml = l => String(l).split(/⟦|⟧/).map((t, i) => i % 2 ? esc(t) : esc(t).replace(/[A-ZÄÖÜ]+/g, m => `<b>${m}</b>`)).join('');

// ---------- Profil: Name, Land, Beruf … in die Sätze einsetzen ----------
const P = I.profil;
const JOKER = new Set(); // Namens-Wörter: die Spracherkennung schreibt Namen oft falsch
I.themen.forEach(t => t.karten.forEach((k, i) => { k.id = `${t.id}-${i}`; }));
function personalisiere() {
  const pr = S.profil; if (!pr) return;
  const land = P.laender[pr.land] || P.laender[0];
  const beruf = pr.beruf >= 0 ? P.berufe[pr.beruf] : null;
  const da = P.dauer[pr.dauer] || P.dauer[3];
  const w = pr.frau ? 1 : 0;
  const name = (pr.name || '').trim() || 'Amigo';
  woerter(name).forEach(t => JOKER.add(t));
  const werte = {
    es: { name, land: land[2], beruf: beruf ? beruf[2 + w] : '', dauer: da[0], tranquilo: w ? 'tranquila' : 'tranquilo' },
    l: { name: '⟦' + name + '⟧', land: land[3], beruf: beruf ? beruf[4 + w] : '', dauer: da[1] },
    de: { name, land: land[1], beruf: beruf ? beruf[w] : '', dauer: da[2] },
  };
  const ersetze = o => ['es', 'l', 'de'].forEach(f => { if (o[f]) o[f] = o[f].replace(/\{(\w+)\}/g, (m, x) => werte[f][x] !== undefined ? werte[f][x] : m); });
  I.themen.forEach(t => { t.karten = t.karten.filter(k => beruf || !k.es.includes('{beruf}')); t.karten.forEach(ersetze); });
  I.gespraeche.forEach(g => g.schritte.forEach(ersetze));
}
personalisiere();

// ---------- Karten ----------
const KARTEN = [];
I.themen.forEach(t => t.karten.forEach(k => KARTEN.push(Object.assign({ thema: t }, k))));
const LAUT_THEMA = { id: 'laute', titel: 'Aussprache' };
I.laute.forEach(l => l.beispiele.forEach((k, i) => Object.assign(k, { id: `laut-${l.id}-${i}`, thema: LAUT_THEMA })));

// Leitner-Kästchen: je besser, desto später wieder.
const ABSTAND = [0, 1, 2, 4, 8, 16, 30];
function bewerte(id, score) {
  const p = S.fortschritt[id] || { box: 0, faellig: datum(), n: 0, best: 0 };
  p.n++; p.best = Math.max(p.best, score);
  if (score >= 0.85) p.box = Math.min(6, p.box + 1);
  else if (score >= 0.6) p.box = Math.max(1, p.box);
  else p.box = 1;
  p.faellig = score < 0.6 ? datum() : datum(ABSTAND[p.box]);
  S.fortschritt[id] = p;
  S.tage[datum()] = (S.tage[datum()] || 0) + 1;
  speichern();
}
function serie() {
  let n = 0, i = S.tage[datum()] ? 0 : -1;
  while (S.tage[datum(i)]) { n++; i--; }
  return n;
}
function tagestraining() {
  const heute = datum();
  const faellig = KARTEN.filter(k => S.fortschritt[k.id] && S.fortschritt[k.id].faellig <= heute)
    .sort((a, b) => S.fortschritt[a.id].faellig.localeCompare(S.fortschritt[b.id].faellig)).slice(0, 12);
  const neu = KARTEN.filter(k => !S.fortschritt[k.id]).slice(0, faellig.length ? 4 : 8);
  return faellig.concat(neu);
}

// ---------- Vorlesen ----------
let stimmen = [];
function ladeStimmen() {
  stimmen = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang));
  const rang = v => {
    const l = v.lang.replace('_', '-').toLowerCase();
    return ['es-co', 'es-us', 'es-mx', 'es-419'].indexOf(l) >= 0 ? ['es-co', 'es-us', 'es-mx', 'es-419'].indexOf(l) : l === 'es-es' ? 9 : 5;
  };
  stimmen.sort((a, b) => rang(a) - rang(b) || (b.localService - a.localService));
}
function stimme() { return stimmen.find(v => v.voiceURI === S.einst.stimme) || stimmen[0] || null; }
if ('speechSynthesis' in window) { ladeStimmen(); speechSynthesis.onvoiceschanged = ladeStimmen; }

function sprich(text, langsam = false) {
  return new Promise(fertig => {
    if (!('speechSynthesis' in window)) return fertig();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/…/g, ', '));
    const v = stimme();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-US';
    u.rate = langsam ? 0.6 : S.einst.tempo;
    // Android feuert «onend» nicht immer – Sicherheitsnetz.
    const t = setTimeout(fertig, 1500 + text.length * 110 / u.rate);
    u.onend = u.onerror = () => { clearTimeout(t); fertig(); };
    speechSynthesis.speak(u);
  });
}

// ---------- Vergleich: was wurde gehört? ----------
const EINER = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciseis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidos', 'veintitres', 'veinticuatro', 'veinticinco', 'veintiseis', 'veintisiete', 'veintiocho', 'veintinueve'];
const ZEHNER = { 3: 'treinta', 4: 'cuarenta', 5: 'cincuenta', 6: 'sesenta', 7: 'setenta', 8: 'ochenta', 9: 'noventa' };
const HUNDERT = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function zahlWort(n) {
  if (n < 30) return EINER[n];
  if (n < 100) return ZEHNER[Math.floor(n / 10)] + (n % 10 ? ' y ' + EINER[n % 10] : '');
  if (n === 100) return 'cien';
  if (n < 1000) return HUNDERT[Math.floor(n / 100)] + (n % 100 ? ' ' + zahlWort(n % 100) : '');
  if (n < 1000000) { const t = Math.floor(n / 1000); return (t === 1 ? 'mil' : zahlWort(t) + ' mil') + (n % 1000 ? ' ' + zahlWort(n % 1000) : ''); }
  return String(n);
}
function woerter(s) {
  s = s.toLowerCase().replace(/(\d)[.,'’ ](?=\d{3}\b)/g, '$1').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ').replace(/\d+/g, m => ' ' + zahlWort(+m) + ' ');
  return s.split(/\s+/).filter(Boolean).map(w => w === 'un' || w === 'una' ? 'uno' : w.replace(/^h(?=[aeiou])/, ''));
}
function aehnlich(a, b) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
  // Levenshtein ≤ 1
  let i = 0, j = 0, fehler = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++fehler > 1) return false;
    if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
  }
  return fehler + (a.length - i) + (b.length - j) <= 1;
}
function bewerteText(ziel, gehoert) {
  const roh = ziel.split(/\s+/), tok = [], besitzer = [];
  roh.forEach((w, i) => woerter(w).forEach(t => { tok.push(t); besitzer.push(i); }));
  const h = woerter(gehoert);
  // Längste gemeinsame Folge (unscharf)
  const dp = Array.from({ length: tok.length + 1 }, () => new Array(h.length + 1).fill(0));
  for (let i = tok.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--)
    dp[i][j] = aehnlich(tok[i], h[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array(tok.length).fill(false);
  for (let i = 0, j = 0; i < tok.length && j < h.length;) {
    if (aehnlich(tok[i], h[j]) && dp[i][j] === dp[i + 1][j + 1] + 1) { ok[i] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  tok.forEach((t, i) => { if (JOKER.has(t)) ok[i] = true; });
  const treffer = ok.filter(Boolean).length;
  const zuviel = Math.max(0, h.length - treffer);
  const score = tok.length ? Math.max(0, (treffer - zuviel * 0.25) / tok.length) : 0;
  const wliste = roh.map((w, i) => ({ w, ok: besitzer.every((b, x) => b !== i || ok[x]) }));
  return { score: Math.min(1, score), woerter: wliste, gehoert };
}
function vergleiche(ziele, texte) {
  let best = { score: 0, woerter: ziele[0].split(/\s+/).map(w => ({ w, ok: false })), gehoert: texte[0] || '' };
  ziele.forEach(z => texte.forEach(t => { const r = bewerteText(z, t); if (r.score > best.score) best = r; }));
  return best;
}

// ---------- Mikrofon: Aufnahme + Spracherkennung ----------
let aktiv = null;
async function starteSprechen({ ziele, status, fertig, nurAufnahme = false }) {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const s = { chunks: [], texte: [], zu: false };
  aktiv = s;
  const mitErkennung = !!SR && !nurAufnahme;

  const abschluss = async fehlerText => {
    if (s.zu) return; s.zu = true; clearTimeout(s.timer);
    if (s.rec && s.rec.state !== 'inactive') await new Promise(r => { s.rec.onstop = r; s.rec.stop(); });
    if (s.stream) s.stream.getTracks().forEach(t => t.stop());
    const url = s.chunks.length ? URL.createObjectURL(new Blob(s.chunks, { type: s.rec.mimeType || 'audio/webm' })) : null;
    aktiv = null;
    const v = mitErkennung && s.texte.length ? vergleiche(ziele, s.texte) : null;
    fertig(Object.assign({ score: null, woerter: null, gehoert: '' }, v, { url, fehler: v ? null : fehlerText }));
  };
  s.stop = () => {
    if (s.erk) { try { s.erk.stop(); } catch (e) { /* schon aus */ } setTimeout(() => abschluss(), 2500); }
    else abschluss();
  };

  if (window.MediaRecorder && navigator.mediaDevices && (!mitErkennung || !getrennt())) {
    try {
      s.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const rec = new MediaRecorder(s.stream);
      rec.ondataavailable = e => { if (s.rec === rec && e.data && e.data.size) s.chunks.push(e.data); };
      s.rec = rec; rec.start();
    } catch (e) {
      if (!mitErkennung) return abschluss('Das Mikrofon ist nicht erlaubt. Tippe oben in der Adresszeile auf das Schloss und erlaube das Mikrofon.');
    }
  }
  if (s.zu) return;
  if (!mitErkennung) {
    status('🔴 Aufnahme läuft … sprich, dann tippe auf «Fertig»');
    s.timer = setTimeout(() => s.stop(), 15000);
    return;
  }
  const neueErkennung = () => {
    const r = new SR();
    r.lang = S.einst.erkennung; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onstart = () => status('🔴 Ich höre zu … sprich jetzt');
    r.onresult = e => {
      let zwischen = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) for (let a = 0; a < res.length; a++) s.texte.push(res[a].transcript);
        else zwischen += res[0].transcript;
      }
      if (zwischen) status('… ' + zwischen);
    };
    const umstellen = () => {
      // Gerät kann Aufnahme + Erkennung nicht gleichzeitig → ab jetzt getrennt, sofort nochmal.
      s.nochmal = true; S.konflikt = true; speichern();
      const rec = s.rec; s.rec = null; s.chunks = [];
      try { rec.stop(); } catch (x) { /* egal */ }
      if (s.stream) s.stream.getTracks().forEach(t => t.stop());
      s.neustart = true;
      status('🔁 Ich habe umgestellt. Sprich bitte gleich nochmal …');
    };
    r.onerror = e => {
      s.code = e.error;
      if ((e.error === 'audio-capture' || e.error === 'no-speech') && s.rec && !s.nochmal) return umstellen();
      if (e.error === 'language-not-supported' && !s.sprachWechsel) {
        const naechste = ERK_SPRACHEN[ERK_SPRACHEN.indexOf(S.einst.erkennung) + 1];
        if (naechste) { S.einst.erkennung = naechste; speichern(); s.neustart = true; return; }
      }
      s.fehler = {
        'no-speech': 'Ich habe nichts gehört. Tippe und sprich gleich los.',
        'not-allowed': 'Das Mikrofon ist nicht erlaubt. Tippe oben in der Adresszeile auf das Schloss und erlaube das Mikrofon.',
        'service-not-allowed': 'Die Spracherkennung ist in diesem Browser nicht erlaubt.',
        'network': 'Die Spracherkennung braucht Internet.',
        'audio-capture': 'Kein Mikrofon gefunden.',
        'aborted': 'Abgebrochen.',
        'language-not-supported': 'Dein Handy kennt keine spanische Spracherkennung. Installiere in der Google-App unter Spracheingabe «Español».',
      }[e.error] || 'Fehler bei der Spracherkennung.';
    };
    r.onend = () => {
      if (s.neustart) { s.neustart = false; s.erk = neueErkennung(); try { s.erk.start(); } catch (x) { abschluss('Spracherkennung konnte nicht starten.'); } return; }
      if (!s.texte.length && s.rec && !s.nochmal && !s.fehler) { umstellen(); s.neustart = false; s.erk = neueErkennung(); try { s.erk.start(); } catch (x) { abschluss('Spracherkennung konnte nicht starten.'); } return; }
      if (!s.texte.length) { S.letzterFehler = `${new Date().toLocaleString('de-CH')} · ${s.code || 'kein Ergebnis'} · ${S.einst.erkennung} · ${s.rec ? 'mit' : 'ohne'} Aufnahme`; speichern(); }
      abschluss((s.fehler || 'Ich habe nichts verstanden. Versuch es nochmal.') + ` (Code: ${s.code || 'leer'})`);
    };
    return r;
  };
  s.erk = neueErkennung();
  try { s.erk.start(); } catch (e) { return abschluss('Die Spracherkennung konnte nicht starten.'); }
  s.timer = setTimeout(() => s.stop(), 15000);
}

function spieleAb(url) {
  return new Promise(fertig => { const a = new Audio(url); a.onended = a.onerror = fertig; a.play().catch(fertig); });
}

function urteil(score) {
  if (score >= 0.85) return ['gut', '¡Perfecto! 🎉 Das versteht jeder Kolumbianer.'];
  if (score >= 0.6) return ['mittel', '¡Bien! 👍 Fast. Die roten Wörter nochmal.'];
  return ['schlecht', 'Noch nicht ganz 💪 Hör dir das Original langsam an (🐢) und versuch es nochmal.'];
}

// Baustein «Nachsprechen»: Knopf, Status, Ergebnis mit Vergleich.
function sprechBlock(ziele, { onErgebnis, knopfText = '🗣️ Nachsprechen' } = {}) {
  const box = document.createElement('div');
  box.innerHTML = `<button class="gross mikro">${knopfText}</button><div class="status"></div><div class="resultat"></div>`;
  const knopf = box.querySelector('.mikro'), status = box.querySelector('.status'), res = box.querySelector('.resultat');
  let eigeneAufnahme = null;
  const starte = nurAufnahme => {
    if (aktiv) { aktiv.stop(); return; }
    knopf.classList.add('aktiv'); knopf.textContent = '⏹️ Fertig';
    status.textContent = '⏳ Mikrofon wird eingeschaltet …';
    if (!nurAufnahme) res.innerHTML = '';
    starteSprechen({
      ziele, nurAufnahme, status: t => { status.textContent = t; },
      fertig: r => {
        knopf.classList.remove('aktiv'); knopf.textContent = '🗣️ Nochmal sprechen';
        status.textContent = r.fehler || '';
        if (r.url) eigeneAufnahme = r.url;
        if (nurAufnahme) { zeigeAbspielen(); if (!SR && onErgebnis) onErgebnis(r); return; }
        if (r.score !== null) {
          const [klasse, text] = urteil(r.score);
          res.innerHTML = `<div class="woerter">${r.woerter.map(w => `<span class="${w.ok ? 'w-ok' : 'w-nein'}">${esc(w.w)}</span>`).join(' ')}</div>
            <div class="urteil ${klasse}">${text}</div><div class="gehoert">Verstanden habe ich: «${esc(r.gehoert)}»</div>`;
        } else res.innerHTML = '';
        zeigeAbspielen();
        if (onErgebnis) onErgebnis(r);
      },
    });
  };
  function zeigeAbspielen() {
    let reihe = res.querySelector('.knopfreihe');
    if (!reihe) { reihe = document.createElement('div'); reihe.className = 'knopfreihe'; reihe.style.marginTop = '10px'; res.appendChild(reihe); }
    if (eigeneAufnahme) {
      reihe.innerHTML = '<button data-a="o">▶️ Original</button><button data-a="i">▶️ Ich</button><button data-a="b">🔁 Beide</button>';
    } else if (SR && getrennt() && window.MediaRecorder) {
      reihe.innerHTML = '<button data-a="auf">🎙️ Mich aufnehmen und anhören</button>';
    } else reihe.innerHTML = '';
    reihe.onclick = async e => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === 'o') sprich(ziele[0]);
      if (a === 'i') spieleAb(eigeneAufnahme);
      if (a === 'b') { await sprich(ziele[0]); await new Promise(r => setTimeout(r, 400)); await spieleAb(eigeneAufnahme); }
      if (a === 'auf') starte(true);
    };
  }
  knopf.onclick = () => starte(!SR);
  return box;
}

// ---------- Navigation ----------
const inhalt = document.getElementById('inhalt');
const titelEl = document.getElementById('titel');
const zurueckEl = document.getElementById('zurueck');
let stapel = [];
let ansichtNr = 0;
function zeige(ansicht, arg, neu = true) {
  ansichtNr++;
  if (aktiv) aktiv.stop();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (neu) { stapel.push([ansicht, arg]); if (stapel.length > 1) history.pushState({ t: stapel.length }, ''); }
  zurueckEl.hidden = stapel.length <= 1;
  inhalt.innerHTML = '';
  window.scrollTo(0, 0);
  ANSICHTEN[ansicht](arg);
}
function tab(name) {
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('an', b.dataset.tab === name));
  const tiefe = stapel.length - 1;
  stapel = [];
  if (tiefe > 0) { ignoriereZurueck = true; history.go(-tiefe); }
  zeige(name);
}
let ignoriereZurueck = false;
window.addEventListener('popstate', () => {
  if (ignoriereZurueck) { ignoriereZurueck = false; return; }
  if (stapel.length > 1) { stapel.pop(); const [a, arg] = stapel[stapel.length - 1]; zeige(a, arg, false); }
});
zurueckEl.onclick = () => history.back();
document.querySelectorAll('nav button').forEach(b => b.onclick = () => tab(b.dataset.tab));
document.getElementById('einst-knopf').onclick = () => zeige('einstellungen');
const titel = t => { titelEl.textContent = t; };
const html = s => { const d = document.createElement('div'); d.innerHTML = s; return d; };

function anteilGelernt(karten) {
  return karten.length ? karten.filter(k => S.fortschritt[k.id] && S.fortschritt[k.id].box >= 2).length / karten.length : 0;
}

// ---------- Ansichten ----------
const ANSICHTEN = {
  heute() {
    titel('¡Hablemos! 🇨🇴');
    const liste = tagestraining();
    const gelernt = KARTEN.filter(k => S.fortschritt[k.id]).length;
    const sicher = KARTEN.filter(k => S.fortschritt[k.id] && S.fortschritt[k.id].box >= 3).length;
    const tipp = I.themen.find(t => t.id === 'kolumbien').karten[new Date().getDate() % 10];
    const n = serie();
    if (!SR) inhalt.appendChild(html(`<div class="fehlt">ℹ️ Dieser Browser kann keine Sprache erkennen. Du kannst dich aufnehmen und selber vergleichen. Für die automatische Prüfung öffne die App in <b>Chrome</b>.</div>`));
    inhalt.appendChild(html(`
      <div class="karte">
        <div class="frage">Heute dran</div>
        <p style="margin:6px 0 4px">${liste.length ? `${liste.length} Sätze, etwa ${Math.max(3, Math.round(liste.length * 0.7))} Minuten.` : 'Alles erledigt für heute! 🎉 Morgen geht\'s weiter, oder übe frei unter «Themen».'}</p>
      </div>`));
    if (liste.length) {
      const b = html('<button class="gross gelb">▶️ Tagestraining starten</button>').firstChild;
      b.onclick = () => zeige('uebung', { karten: liste, titel: 'Tagestraining', abfrage: true });
      inhalt.appendChild(b);
    }
    inhalt.appendChild(html(`
      <div class="stats">
        <div class="karte"><div class="gross-zahl">${n}</div><small>${n === 1 ? 'Tag' : 'Tage'} am Stück 🔥</small></div>
        <div class="karte"><div class="gross-zahl">${gelernt}</div><small>Sätze geübt</small></div>
        <div class="karte"><div class="gross-zahl">${sicher}</div><small>sitzen sicher</small></div>
      </div>
      <div class="karte">
        <div class="frage">Kolumbianisch des Tages</div>
        <div class="es" style="font-size:24px">${esc(tipp.es)}</div>
        <div class="laut">${lautHtml(tipp.l)}</div><div class="de" style="margin-bottom:0">${esc(tipp.de)}</div>
      </div>`));
    const tippKarte = inhalt.lastElementChild.lastElementChild;
    tippKarte.style.cursor = 'pointer'; tippKarte.onclick = () => sprich(tipp.es);
    const neu = html('<button class="gross leise">🔤 Zuerst: Aussprache in 5 Minuten</button>').firstChild;
    neu.onclick = () => zeige('laute');
    if (gelernt < 5) inhalt.appendChild(neu);
  },

  themen() {
    titel('Themen');
    const kurs = html(`<button class="liste-eintrag"><span class="emo">🔤</span><span class="txt">Aussprache-Grundkurs<small>${I.laute.length} Regeln, die für Deutschsprachige anders sind</small></span></button>`).firstChild;
    kurs.onclick = () => zeige('laute');
    inhalt.appendChild(kurs);
    I.themen.forEach(t => {
      const a = anteilGelernt(t.karten);
      const b = html(`<button class="liste-eintrag"><span class="emo">${t.emoji}</span><span class="txt">${esc(t.titel)}<small>${t.karten.length} Sätze</small><div class="balken"><i style="width:${Math.round(a * 100)}%"></i></div></span></button>`).firstChild;
      b.onclick = () => zeige('thema', t.id);
      inhalt.appendChild(b);
    });
  },

  thema(id) {
    const t = I.themen.find(x => x.id === id);
    const karten = KARTEN.filter(k => k.thema === t);
    titel(t.emoji + ' ' + t.titel);
    const los = html('<button class="gross gelb">▶️ Alle der Reihe nach üben</button>').firstChild;
    los.onclick = () => zeige('uebung', { karten, titel: t.titel });
    inhalt.appendChild(los);
    karten.forEach((k, i) => {
      const p = S.fortschritt[k.id];
      const b = html(`<button class="liste-eintrag"><span class="txt"><b>${esc(k.es)}</b><small>${esc(k.de)}</small></span><span>${p ? (p.box >= 3 ? '✅' : p.box >= 2 ? '🟡' : '🔁') : ''}</span></button>`).firstChild;
      b.onclick = () => zeige('uebung', { karten, titel: t.titel, start: i });
      inhalt.appendChild(b);
    });
  },

  laute() {
    titel('🔤 Aussprache-Grundkurs');
    inhalt.appendChild(html(`<div class="tipp">Spanisch spricht man fast genau so, wie man es schreibt. Wenn du diese ${I.laute.length} Regeln kennst, kannst du jedes Wort vorlesen. Tippe auf eine Regel.</div>`));
    I.laute.forEach(l => {
      const b = html(`<button class="liste-eintrag"><span class="txt">${esc(l.titel)}<small>${esc(l.kurz)}</small></span><span>${l.beispiele.every(k => S.fortschritt[k.id]) ? '✅' : '›'}</span></button>`).firstChild;
      b.onclick = () => zeige('laut', l.id);
      inhalt.appendChild(b);
    });
  },

  laut(id) {
    const l = I.laute.find(x => x.id === id);
    titel(l.titel);
    inhalt.appendChild(html(`<div class="karte">${esc(l.erklaerung)}</div>`));
    const los = html('<button class="gross gelb">▶️ Beispiele üben</button>').firstChild;
    los.onclick = () => zeige('uebung', { karten: l.beispiele, titel: l.titel });
    inhalt.appendChild(los);
    l.beispiele.forEach(k => {
      const z = html(`<div class="karte" style="cursor:pointer;display:flex;align-items:center;gap:12px">
        <div style="flex:1"><div class="es" style="font-size:24px">${esc(k.es)}</div><div class="laut">${lautHtml(k.l)}</div><div class="de" style="margin:0">${esc(k.de)}</div></div>
        <div style="font-size:28px">🔊</div></div>`).firstChild;
      z.onclick = () => sprich(k.es);
      inhalt.appendChild(z);
    });
  },

  uebung({ karten, titel: t, start = 0, abfrage = false }) {
    let i = start;
    titel(t);
    const zeigKarte = () => {
      inhalt.innerHTML = '';
      if (i >= karten.length) {
        inhalt.appendChild(html(`<div class="karte" style="text-align:center"><div style="font-size:60px">🎉</div><h2>¡Muy bien!</h2><p>Du hast ${karten.length} Sätze geübt.</p></div>`));
        const z = html('<button class="gross">Zurück</button>').firstChild;
        z.onclick = () => history.back();
        inhalt.appendChild(z);
        return;
      }
      const k = karten[i];
      const p = S.fortschritt[k.id];
      // Ab Kästchen 2: erst Deutsch zeigen, selber erinnern (das lernt am besten).
      const verdeckt = abfrage && p && p.box >= 2;
      const karte = html(`
        <div class="fortschritt-text"><span>${i + 1} von ${karten.length}</span><span>${esc(k.thema.titel)}</span></div>
        <div class="balken" style="margin:0 0 12px"><i style="width:${Math.round(i / karten.length * 100)}%"></i></div>
        <div class="karte">
          ${verdeckt ? `<div class="frage">Wie sagt man auf Spanisch?</div><div class="es">${esc(k.de)}</div>
            <div class="loesung" hidden><hr style="border:0;border-top:1px solid var(--linie)"><div class="es" style="font-size:24px">${esc(k.es)}</div>${S.einst.laut ? `<div class="laut">${lautHtml(k.l)}</div>` : ''}</div>`
          : `<div class="es">${esc(k.es)}</div>${S.einst.laut ? `<div class="laut">${lautHtml(k.l)}</div>` : ''}<div class="de">${esc(k.de)}</div>`}
          ${k.t ? `<div class="tipp">💡 ${esc(k.t)}</div>` : ''}
          <div class="knopfreihe">${verdeckt ? '<button data-a="zeig">👀 Lösung zeigen</button>' : '<button data-a="hoer">🔊 Anhören</button><button data-a="lang">🐢 Langsam</button>'}</div>
          <div class="sprech"></div>
        </div>`);
      inhalt.appendChild(karte);
      const reihe = karte.querySelector('.knopfreihe');
      const aufdecken = () => {
        const lo = karte.querySelector('.loesung');
        if (lo && lo.hidden) { lo.hidden = false; reihe.innerHTML = '<button data-a="hoer">🔊 Anhören</button><button data-a="lang">🐢 Langsam</button>'; }
      };
      reihe.onclick = e => {
        const a = e.target.dataset.a;
        if (a === 'hoer') sprich(k.es);
        if (a === 'lang') sprich(k.es, true);
        if (a === 'zeig') { aufdecken(); sprich(k.es); }
      };
      let bewertet = false;
      const weiter = html('<button class="gross leise" style="margin-top:12px">Weiter →</button>').firstChild;
      weiter.onclick = () => { if (!bewertet && !SR) bewerte(k.id, 0.7); i++; zeigKarte(); };
      karte.querySelector('.sprech').appendChild(sprechBlock([k.es], {
        knopfText: verdeckt ? '🗣️ Auf Spanisch sagen' : '🗣️ Nachsprechen',
        onErgebnis: r => {
          aufdecken();
          if (r.score !== null) { bewerte(k.id, r.score); bewertet = true; }
          if (r.score !== null && r.score >= 0.85) { weiter.className = 'gross'; }
        },
      }));
      if (!SR) {
        const selbst = html('<div class="knopfreihe" style="margin-top:10px"><button data-s="1">😀 Konnte ich</button><button data-s="0.3">😕 Noch nicht</button></div>').firstChild;
        selbst.onclick = e => { const v = e.target.dataset.s; if (!v) return; bewerte(k.id, +v); bewertet = true; i++; zeigKarte(); };
        karte.querySelector('.karte').appendChild(selbst);
      }
      karte.querySelector('.karte').appendChild(weiter);
      if (!verdeckt) setTimeout(() => sprich(k.es), 250);
    };
    zeigKarte();
  },

  gespraeche() {
    titel('Gespräche');
    inhalt.appendChild(html('<div class="tipp">Die App spielt die andere Person, du antwortest laut. Wenn du nicht weiterweisst: «💡 Hilfe» zeigt dir den Satz.</div>'));
    I.gespraeche.forEach(g => {
      const b = html(`<button class="liste-eintrag"><span class="emo">${g.emoji}</span><span class="txt">${esc(g.titel)}<small>${esc(g.situation)}</small></span><span>${S.fortschritt[g.id] ? '✅' : '›'}</span></button>`).firstChild;
      b.onclick = () => zeige('gespraech', g.id);
      inhalt.appendChild(b);
    });
  },

  gespraech(id) {
    const g = I.gespraeche.find(x => x.id === id);
    titel(g.emoji + ' ' + g.titel);
    inhalt.appendChild(html(`<div class="tipp">🎬 ${esc(g.situation)}<br><small>Tippe auf eine Sprechblase, um sie nochmal zu hören. Die Übersetzung wird sichtbar, wenn du auf sie tippst.</small></div>`));
    const chat = html('<div class="chat"></div>').firstChild;
    inhalt.appendChild(chat);
    const unten = document.createElement('div');
    inhalt.appendChild(unten);
    const stand = ansichtNr;
    let schritt = 0;
    const blase = (w, es, de) => {
      const b = html(`<div class="blase ${w === 's' ? 'sie' : 'du'}">${esc(es)}<div class="ue ${w === 's' ? 'verdeckt' : ''}">${esc(de)}</div></div>`).firstChild;
      b.onclick = () => { b.querySelector('.ue').classList.remove('verdeckt'); sprich(es); };
      chat.appendChild(b);
      b.scrollIntoView({ behavior: 'smooth', block: 'end' });
    };
    const naechster = async () => {
      if (ansichtNr !== stand) return; // Ansicht verlassen
      unten.innerHTML = '';
      if (schritt >= g.schritte.length) {
        S.fortschritt[g.id] = { box: 1, faellig: datum(), n: 1, best: 1 };
        S.tage[datum()] = (S.tage[datum()] || 0) + 1; speichern();
        unten.appendChild(html('<div class="karte" style="text-align:center;margin-top:12px"><div style="font-size:50px">🎉</div><b>¡Lo lograste!</b> Du hast es geschafft.</div>'));
        const nochmal = html('<button class="gross">🔁 Nochmal von vorn</button>').firstChild;
        nochmal.onclick = () => zeige('gespraech', id, false);
        unten.appendChild(nochmal);
        return;
      }
      const st = g.schritte[schritt];
      if (st.w === 's') {
        blase('s', st.es, st.de);
        await sprich(st.es);
        schritt++;
        setTimeout(naechster, 350);
        return;
      }
      const ziele = [st.es].concat(st.alt || []);
      const k = html(`<div class="karte" style="margin-top:12px">
        <div class="frage">Du sagst:</div><div class="es" style="font-size:22px">${esc(st.de)}</div>
        <div class="hilfe" hidden><div class="es" style="font-size:22px;color:var(--blau)">${esc(st.es)}</div>${S.einst.laut ? `<div class="laut">${lautHtml(st.l)}</div>` : ''}</div>
        <div class="knopfreihe"><button data-a="hilfe">💡 Hilfe</button><button data-a="hoer">🔊 Wie sagt man das?</button><button data-a="weiter" hidden>⏭️ Weiter</button></div>
        <div class="sb"></div></div>`).firstChild;
      unten.appendChild(k);
      const reihe = k.querySelector('.knopfreihe');
      const geschafft = () => { blase('d', st.es, st.de); schritt++; setTimeout(naechster, 500); };
      reihe.onclick = e => {
        const a = e.target.dataset.a;
        if (a === 'hilfe') k.querySelector('.hilfe').hidden = false;
        if (a === 'hoer') { k.querySelector('.hilfe').hidden = false; sprich(st.es, true); }
        if (a === 'weiter') geschafft();
      };
      let versuche = 0;
      k.querySelector('.sb').appendChild(sprechBlock(ziele, {
        knopfText: '🗣️ Antworten',
        onErgebnis: r => {
          versuche++;
          if (r.score !== null && r.score >= 0.6) setTimeout(geschafft, 1200);
          else if (versuche >= 1) reihe.querySelector('[data-a=weiter]').hidden = false;
          if (r.score === null && r.url) reihe.querySelector('[data-a=weiter]').hidden = false;
        },
      }));
      k.scrollIntoView({ behavior: 'smooth', block: 'end' });
    };
    naechster();
  },

  spick() {
    titel('🆘 Spickzettel');
    inhalt.appendChild(html('<div class="tipp">Für den Notfall: Tippe auf einen Satz, dann sagt ihn das Handy laut. Mit ⛶ zeigst du ihn gross auf dem Bildschirm, zum Vorzeigen.</div>'));
    const suche = html('<input class="suche" type="search" placeholder="🔎 Suchen (deutsch oder spanisch) …">').firstChild;
    inhalt.appendChild(suche);
    const liste = document.createElement('div');
    inhalt.appendChild(liste);
    const zeichne = () => {
      const q = woerter(suche.value).join(' ');
      const qd = suche.value.trim().toLowerCase();
      liste.innerHTML = '';
      I.themen.forEach(t => {
        const ks = KARTEN.filter(k => k.thema === t && (!qd || woerter(k.es).join(' ').includes(q) || k.de.toLowerCase().includes(qd)));
        if (!ks.length) return;
        const d = html(`<details ${qd || t.id === 'rettung' ? 'open' : ''}><summary>${t.emoji} ${esc(t.titel)}</summary></details>`).firstChild;
        ks.forEach(k => {
          const z = html(`<div class="spick-zeile"><div class="txt"><b>${esc(k.es)}</b><small>${esc(k.de)}</small></div><button aria-label="Gross zeigen">⛶</button></div>`).firstChild;
          z.onclick = e => { if (e.target.tagName === 'BUTTON') vollbild(k); else sprich(k.es); };
          d.appendChild(z);
        });
        liste.appendChild(d);
      });
      if (!liste.children.length) liste.innerHTML = '<p class="hinweis">Nichts gefunden.</p>';
    };
    suche.oninput = zeichne;
    zeichne();
  },

  profil() {
    const neu = !S.profil;
    titel(neu ? '¡Bienvenido! 👋' : '👤 Mein Profil');
    const pr = S.profil || { name: '', frau: false, land: 0, beruf: -1, dauer: 3 };
    const d = html(`
      ${neu ? '<div class="tipp">Hallo! Damit die Sätze zu dir passen, brauche ich kurz vier Angaben. Damit lernst du zum Beispiel «Me llamo …» mit deinem eigenen Namen. Die Angaben bleiben auf deinem Handy.</div>' : ''}
      <div class="karte">
        <label class="zeile">Wie heisst du?</label>
        <input id="p-name" class="suche" style="margin:0" placeholder="Vorname" value="${esc(pr.name)}" autocomplete="given-name">
        <label class="zeile">Ich bin …</label>
        <div class="knopfreihe" id="p-frau"><button data-f="0">🙋‍♂️ ein Mann</button><button data-f="1">🙋‍♀️ eine Frau</button></div>
        <p class="hinweis">Im Spanischen heisst es je nachdem «ingeniero» oder «ingeniera».</p>
        <label class="zeile">Woher kommst du?</label>
        <select id="p-land">${P.laender.map((l, i) => `<option value="${i}">${esc(l[0])}</option>`).join('')}</select>
        <label class="zeile">Beruf</label>
        <select id="p-beruf"><option value="-1">– lieber nicht sagen –</option>${P.berufe.map((b, i) => `<option value="${i}">${esc(b[0])} / ${esc(b[1])}</option>`).join('')}</select>
        <label class="zeile">Wie lange bist du in Kolumbien?</label>
        <select id="p-dauer">${P.dauer.map((x, i) => `<option value="${i}">${esc(x[2])}</option>`).join('')}</select>
        <div class="tipp" id="p-vorschau" style="margin-top:16px"></div>
      </div>
      <button class="gross gelb" id="p-ok">${neu ? '¡Vamos! Los geht’s →' : '💾 Speichern'}</button>`);
    inhalt.appendChild(d);
    let frau = !!pr.frau;
    const q = x => d.querySelector(x);
    q('#p-land').value = pr.land; q('#p-beruf').value = pr.beruf; q('#p-dauer').value = pr.dauer;
    const vorschau = () => {
      [...q('#p-frau').children].forEach(b => { const an = (b.dataset.f === '1') === frau; b.style.background = an ? 'var(--blau)' : ''; b.style.color = an ? '#fff' : ''; });
      const name = q('#p-name').value.trim() || '…';
      const b = P.berufe[+q('#p-beruf').value];
      q('#p-vorschau').innerHTML = `Du lernst zum Beispiel:<br><b>Me llamo ${esc(name)}. Soy de ${esc(P.laender[+q('#p-land').value][2])}.</b>${b ? `<br><b>Soy ${esc(b[2 + (frau ? 1 : 0)])}.</b>` : ''}`;
    };
    q('#p-frau').onclick = e => { if (e.target.dataset.f) { frau = e.target.dataset.f === '1'; vorschau(); } };
    ['#p-name', '#p-land', '#p-beruf'].forEach(x => { q(x).oninput = vorschau; });
    vorschau();
    q('#p-ok').onclick = () => {
      const name = q('#p-name').value.trim();
      if (!name) { q('#p-name').focus(); q('#p-name').placeholder = 'Bitte deinen Vornamen eintragen'; return; }
      S.profil = { name, frau, land: +q('#p-land').value, beruf: +q('#p-beruf').value, dauer: +q('#p-dauer').value };
      speichern();
      location.reload();
    };
  },

  einstellungen() {
    titel('⚙️ Einstellungen');
    const opts = stimmen.map(v => `<option value="${esc(v.voiceURI)}" ${stimme() === v ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
    const d = html(`<div class="karte">
      <label class="zeile">Stimme</label>
      ${stimmen.length ? `<select id="e-stimme">${opts}</select><p class="hinweis">Am besten eine mit «es-CO», «es-US» oder «es-MX». Das ist lateinamerikanisches Spanisch. «es-ES» ist Spanien.</p>`
        : '<p class="hinweis">Keine spanische Stimme gefunden. Auf Android: Einstellungen → System → Sprache → Sprachausgabe → Google → Spanisch (USA) installieren.</p>'}
      <button class="gross leise" id="e-test">🔊 Probe hören</button>
      <label class="zeile">Sprechtempo: <span id="e-tempo-w"></span></label>
      <input type="range" id="e-tempo" min="0.5" max="1.1" step="0.05" value="${S.einst.tempo}">
      <label class="zeile">Spracherkennung</label>
      <select id="e-erk">
        <option value="es-CO">Spanisch (Kolumbien)</option><option value="es-US">Spanisch (USA)</option>
        <option value="es-MX">Spanisch (Mexiko)</option><option value="es-419">Spanisch (Lateinamerika)</option><option value="es-ES">Spanisch (Spanien)</option></select>
      ${S.letzterFehler ? `<p class="hinweis">Letzter Erkennungs-Fehler: ${esc(S.letzterFehler)}</p>` : ''}
      <label class="zeile"><input type="checkbox" id="e-laut" ${S.einst.laut ? 'checked' : ''}> Lautschrift anzeigen (z. B. «KWAN-to»)</label>
      <p class="hinweis">${SR ? '✅ Spracherkennung vorhanden.' : '⚠️ Keine Spracherkennung in diesem Browser, bitte Chrome nehmen.'}
        ${getrennt() ? '<br>ℹ️ Dein Handy kann nicht gleichzeitig aufnehmen und erkennen. Die Aufnahme läuft darum über einen eigenen Knopf.' : ''}</p>
    </div>
    <button class="gross leise" id="e-profil">👤 Mein Profil ändern</button>
    <div class="karte"><b>So funktioniert das Lernen</b><p class="hinweis" style="margin-bottom:0">Jeder Satz kommt wieder, kurz bevor du ihn vergisst: zuerst nach 1 Tag, dann nach 2, 4, 8 … Tagen. Sätze, die du schon kannst, fragt die App auf Deutsch ab: Du musst dich selber erinnern. So bleibt es am besten hängen. Alles wird nur auf diesem Handy gespeichert.</p></div>
    <button class="gross leise" id="e-reset" style="color:var(--rot)">🗑️ Lernstand löschen</button>`);
    inhalt.appendChild(d);
    const tempoW = () => { d.querySelector('#e-tempo-w').textContent = Math.round(S.einst.tempo * 100) + ' %'; };
    tempoW();
    d.querySelector('#e-erk').value = S.einst.erkennung;
    d.querySelector('#e-profil').onclick = () => zeige('profil');
    const sel = d.querySelector('#e-stimme');
    if (sel) sel.onchange = () => { S.einst.stimme = sel.value; speichern(); sprich('Hola, ¿cómo está?'); };
    d.querySelector('#e-test').onclick = () => sprich('Hola, ¿cómo está? Me regala un tinto, por favor.');
    d.querySelector('#e-tempo').oninput = e => { S.einst.tempo = +e.target.value; tempoW(); speichern(); };
    d.querySelector('#e-tempo').onchange = () => sprich('¿Cuánto cuesta?');
    d.querySelector('#e-erk').onchange = e => { S.einst.erkennung = e.target.value; speichern(); };
    d.querySelector('#e-laut').onchange = e => { S.einst.laut = e.target.checked; speichern(); };
    d.querySelector('#e-reset').onclick = () => {
      if (confirm('Wirklich den ganzen Lernstand löschen? Das kann man nicht rückgängig machen.')) {
        S.fortschritt = {}; S.tage = {}; S.konflikt = false; speichern(); tab('heute');
      }
    };
  },
};

function vollbild(k) {
  const v = document.getElementById('vollbild');
  v.innerHTML = `<div class="es">${esc(k.es)}</div><div class="de">${esc(k.de)}</div><p style="opacity:.7;margin-top:40px">Antippen zum Schliessen · 🔊 wird vorgelesen</p>`;
  v.style.display = 'flex';
  sprich(k.es);
  v.onclick = () => { v.style.display = 'none'; speechSynthesis.cancel(); };
}

// Offline-Fähigkeit
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

// Für Tests von aussen
window.HABLEMOS = { bewerteText, woerter, zahlWort, aehnlich };

if (S.profil) zeige('heute');
else { document.querySelector('nav').style.display = 'none'; document.getElementById('einst-knopf').style.visibility = 'hidden'; zeige('profil'); }
})();
