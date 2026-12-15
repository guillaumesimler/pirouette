/* ============================================================
   Pirouette, le lapin magique — application
   ============================================================ */

const STORE = 'pirouette.v1';
let S = migrate(JSON.parse(localStorage.getItem(STORE) || '{}'));  // DEFAULT et migrate() : games2.js
const save = () => localStorage.setItem(STORE, JSON.stringify(S));
const $app = document.getElementById('app');

/* ---------- Boutique ---------- */
const ITEMS = [
  { id: 'noeud', name: 'Nœud papillon', slot: 'neck', price: 10, emoji: '🎀' },
  { id: 'lunettes', name: 'Lunettes magiques', slot: 'eyes', price: 25, emoji: '👓' },
  { id: 'cape', name: 'Cape étoilée', slot: 'back', price: 45, emoji: '🦸' },
  { id: 'baguette', name: 'Baguette magique', slot: 'hand', price: 70, emoji: '🪄' },
  { id: 'chapeau', name: 'Chapeau de magicien', slot: 'head', price: 100, emoji: '🎩' },
  { id: 'ailes', name: 'Ailes de fée', slot: 'wings', price: 140, emoji: '🧚' },
  { id: 'couronne', name: 'Couronne royale', slot: 'head', price: 200, emoji: '👑' },
  // boutique d'hiver (saison 2)
  { id: 'echarpe', name: 'Écharpe', slot: 'neck', price: 50, emoji: '🧣', season: 2 },
  { id: 'bonnet', name: 'Bonnet à pompon', slot: 'head', price: 80, emoji: '🧶', season: 2 },
  { id: 'moufles', name: 'Moufles', slot: 'paws', price: 110, emoji: '🧤', season: 2 },
  { id: 'skilunettes', name: 'Lunettes de ski', slot: 'eyes', price: 150, emoji: '🥽', season: 2 },
  { id: 'luge', name: 'Luge', slot: 'ride', price: 200, emoji: '🛷', season: 2 },
  { id: 'skis', name: 'Skis magiques', slot: 'feet', price: 280, emoji: '🎿', season: 2 },
  { id: 'traineau', name: 'Traîneau', slot: 'ride', price: 400, emoji: '🛷', season: 2 },
  // la Tenue des Étoiles (spec du 15/12) : son propre season, les deux autres boutiques ne la prennent pas
  { id: 'batons', name: 'Bâtons de comète', slot: 'hand', price: 120, emoji: '☄️', season: 'etoiles' },
  { id: 'casque', name: 'Casque de givre étoilé', slot: 'head', price: 180, emoji: '❄️', season: 'etoiles' },
  { id: 'masque', name: 'Masque d\'aurore boréale', slot: 'eyes', price: 260, emoji: '🌌', season: 'etoiles' },
  { id: 'combi', name: 'Combinaison de la Nuit', slot: 'body', price: 450, emoji: '🌙', season: 'etoiles' },
  { id: 'bottes', name: 'Bottes de sept lieues', slot: 'boots', price: 650, emoji: '👢', season: 'etoiles' },
  { id: 'skisetoiles', name: 'Skis de la Voie lactée', slot: 'feet', price: 1000, emoji: '🎿', season: 'etoiles' }
];
const isOn = id => Object.values(S.eq).includes(id);
/* Toute la tenue portée : aurore derrière Pirouette, étoiles dans son sillage, titre « Lanex des Étoiles ». Seulement l'apparence. */
const fullSet = () => ITEMS.filter(it => it.season === 'etoiles').every(it => isOn(it.id));

/* ---------- Pirouette (SVG) ---------- */
function rabbitSVG() {
  if (S.lanex) return lanexSVG();  // saison 2 : Pirouette est une Lanex (app2.js)
  const L = '#d8cde6';
  return `<svg viewBox="0 0 200 250" class="rabbit" aria-label="Pirouette le lapin">
  ${isOn('ailes') ? `<g class="acc wings"><ellipse cx="48" cy="160" rx="34" ry="52" transform="rotate(-30 48 160)" fill="#d9f1ff" stroke="#8fd0ff" stroke-width="3" opacity=".9"/><ellipse cx="152" cy="160" rx="34" ry="52" transform="rotate(30 152 160)" fill="#d9f1ff" stroke="#8fd0ff" stroke-width="3" opacity=".9"/><circle cx="40" cy="140" r="4" fill="#fff"/><circle cx="160" cy="140" r="4" fill="#fff"/></g>` : ''}
  ${isOn('cape') ? `<g class="acc"><path d="M62 150 Q100 136 138 150 L166 238 Q100 252 34 238 Z" fill="#6b3fc4"/><path d="M62 150 Q100 136 138 150 L140 160 Q100 148 60 160Z" fill="#4e2a99"/><text x="52" y="222" font-size="14">✦</text><text x="135" y="215" font-size="12" fill="#ffd34d">★</text><text x="148" y="236" font-size="10" fill="#fff">✦</text></g>` : ''}
  <g class="ear ear-l"><g transform="rotate(-14 72 95)"><ellipse cx="72" cy="50" rx="17" ry="47" fill="#fff" stroke="${L}" stroke-width="3"/><ellipse cx="72" cy="55" rx="8" ry="35" fill="#ffc6d9"/></g></g>
  <g class="ear ear-r"><g transform="rotate(14 128 95)"><ellipse cx="128" cy="50" rx="17" ry="47" fill="#fff" stroke="${L}" stroke-width="3"/><ellipse cx="128" cy="55" rx="8" ry="35" fill="#ffc6d9"/></g></g>
  <ellipse cx="72" cy="236" rx="22" ry="11" fill="#fff" stroke="${L}" stroke-width="3"/><ellipse cx="128" cy="236" rx="22" ry="11" fill="#fff" stroke="${L}" stroke-width="3"/>
  <ellipse cx="100" cy="190" rx="52" ry="48" fill="#fff" stroke="${L}" stroke-width="3"/>
  <ellipse cx="100" cy="198" rx="30" ry="32" fill="#fdf1f7"/>
  <ellipse cx="74" cy="186" rx="11" ry="14" fill="#fff" stroke="${L}" stroke-width="3"/>
  <ellipse cx="126" cy="186" rx="11" ry="14" fill="#fff" stroke="${L}" stroke-width="3"/>
  <circle cx="100" cy="112" r="46" fill="#fff" stroke="${L}" stroke-width="3"/>
  <circle cx="73" cy="127" r="8" fill="#ffc6d9" opacity=".75"/><circle cx="127" cy="127" r="8" fill="#ffc6d9" opacity=".75"/>
  <g class="eyes"><ellipse cx="83" cy="108" rx="6.5" ry="9" fill="#3a2a4d"/><ellipse cx="117" cy="108" rx="6.5" ry="9" fill="#3a2a4d"/><circle cx="85.5" cy="104" r="2.6" fill="#fff"/><circle cx="119.5" cy="104" r="2.6" fill="#fff"/></g>
  <path d="M94 121 Q100 116 106 121 Q100 129 94 121Z" fill="#ff8fb3"/>
  <path class="mouth" d="M100 126 Q100 132 93 133 M100 126 Q100 132 107 133" stroke="#3a2a4d" fill="none" stroke-width="2.2" stroke-linecap="round"/>
  <g stroke="#cbbcdc" stroke-width="1.6" stroke-linecap="round"><line x1="78" y1="122" x2="50" y2="116"/><line x1="78" y1="127" x2="49" y2="129"/><line x1="122" y1="122" x2="150" y2="116"/><line x1="122" y1="127" x2="151" y2="129"/></g>
  ${isOn('lunettes') ? `<g class="acc"><circle cx="83" cy="108" r="14" fill="rgba(170,215,255,.25)" stroke="#6b3fc4" stroke-width="3.2"/><circle cx="117" cy="108" r="14" fill="rgba(170,215,255,.25)" stroke="#6b3fc4" stroke-width="3.2"/><path d="M97 107 Q100 103 103 107" stroke="#6b3fc4" stroke-width="3" fill="none"/></g>` : ''}
  ${isOn('noeud') ? `<g class="acc"><path d="M100 155 L82 145 L82 165 Z M100 155 L118 145 L118 165Z" fill="#ff5c8a"/><circle cx="100" cy="155" r="5" fill="#d93d6c"/></g>` : ''}
  ${isOn('baguette') ? `<g class="acc wand"><line x1="130" y1="192" x2="170" y2="138" stroke="#3a2a4d" stroke-width="6" stroke-linecap="round"/><line x1="164" y1="146" x2="170" y2="138" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path class="twinkle" d="M172 112 l5 13 14 1 -11 9 4 14 -12 -8 -12 8 4 -14 -11 -9 14 -1z" fill="#ffd34d" stroke="#e0a800" stroke-width="1.5"/></g>` : ''}
  ${isOn('chapeau') ? `<g class="acc"><path d="M66 72 Q86 40 108 6 Q112 2 114 10 Q122 42 134 72 Z" fill="#5b2a9e"/><ellipse cx="100" cy="73" rx="46" ry="10" fill="#47208a"/><path d="M72 64 Q100 56 129 64 L131 70 Q100 62 70 70Z" fill="#ffd34d"/><text x="94" y="48" font-size="14" fill="#ffd34d">★</text><text x="108" y="30" font-size="9" fill="#fff">✦</text></g>` : ''}
  ${isOn('couronne') ? `<g class="acc"><path d="M70 74 L68 44 L84 58 L100 34 L116 58 L132 44 L130 74 Z" fill="#ffd34d" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="62" r="5" fill="#ff5c8a"/><circle cx="82" cy="66" r="3.5" fill="#4a7dff"/><circle cx="118" cy="66" r="3.5" fill="#3cc47c"/></g>` : ''}
</svg>`;
}

function mood(el, m) {
  if (!el) return;
  el.classList.remove('happy', 'sad', 'dance');
  void el.offsetWidth;
  el.classList.add(m);
}

/* ---------- Sons ---------- */
let actx;
function tone(freqs, dur = 0.12, type = 'sine', gap = 0.09, vol = 0.18) {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * gap;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.15);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.2);
    });
  } catch (e) { }
}
const sfx = {
  ok: () => tone([784, 1047, 1319], 0.1, 'triangle'),
  ko: () => tone([330, 247], 0.18, 'sine', 0.16, 0.14),
  win: () => tone([523, 659, 784, 1047, 1319, 1568], 0.12, 'triangle', 0.1),
  buy: () => tone([988, 1319, 1760], 0.08, 'square', 0.07, 0.08)
};

let currentAudio;
function speak(text, slow) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'fr-FR'; u.rate = slow ? 0.6 : 0.85;
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('fr')); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
function playWord(id, say, slow) {
  if (currentAudio) currentAudio.pause();
  const a = new Audio(`audio/${id}.mp3`);
  a.playbackRate = slow ? 0.7 : 1;
  currentAudio = a;
  a.play().catch(() => speak(say, slow));
  a.onerror = () => speak(say, slow);
}

/* ---------- Messages de Pirouette ---------- */
const CHEERS = ['Abracadabra, bravo !', 'Magique !', 'Super, Elena !', 'Hop, une carotte !', 'Tu es une vraie magicienne !', 'Bien joué !', 'Pirouette fait un saut de joie !', 'Parfait !', 'Incroyable !'];
const OOPS = ['Oups ! Pas grave, regarde :', 'Presque ! Pirouette t\'explique :', 'Ce n\'est pas ça, mais on apprend :', 'Hmm… regarde bien :'];
const kidName = () => S.name || "Elena";

/* ---------- Aides ---------- */
const starsHTML = n => `<span class="stars">${[1, 2, 3].map(i => `<span class="${i <= n ? 'on' : ''}">★</span>`).join('')}</span>`;
const totalStars = () => GAMES.reduce((s, g) => s + (S.best[g.id] || 0), 0);
const maxStars = GAMES.length * 3;
const rank = () => { const t = totalStars(); return t >= 36 ? 'Grand Enchanteur' : t >= 24 ? 'Magicien' : t >= 12 ? 'Apprenti sorcier' : 'Petit lapin'; };
const world = id => WORLDS.find(w => w.id === id);
const game = id => GAMES.find(g => g.id === id);

function header(back) {
  return `<header class="bar">
    ${back ? `<button class="btn-icon" onclick="${back}" aria-label="Retour">←</button>` : `<div class="logo">🐰 Pirouette</div>`}
    <div class="bar-right">
      <span class="pill carrots" title="Tes carottes">🥕 <b id="carrots">${S.carrots}</b></span>
      <span class="pill" title="Tes étoiles">⭐ ${totalStars()}</span>
      <button class="btn-icon" onclick="toggleSound()" aria-label="Son">${S.sound ? '🔊' : '🔇'}</button>
    </div>
  </header>`;
}
function toggleSound() { S.sound = !S.sound; save(); route(); }

/* ---------- Accueil ---------- */
let dayAuto = false;
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const done = id => {
  const g = game(id);
  // hors-piste : une erreur ne guérit qu'un deuxième jour, donc ✅ = joué aujourd'hui avec au moins 1 étoile
  if (id === 'hors_piste') return S.history.some(h => h.g === id && h.st >= 1 && isoDay(h.d) === todayISO());
  return g.run ? !!(S.runs[id] && S.runs[id].wins) : (S.best[id] || 0) >= 1;
};

function worldButtons(season) {
  return WORLDS.filter(w => w.season === season).map(w => {
    const gs = GAMES.filter(g => g.world === w.id), st = gs.reduce((s, g) => s + (S.best[g.id] || 0), 0);
    return `<button class="world" style="--c:${w.color}" onclick="go('#monde/${w.id}')"><span class="w-emoji">${w.emoji}</span><span class="w-name">${w.name}</span><span class="w-stars">⭐ ${st} / ${gs.length * 3}</span></button>`;
  }).join('');
}

function renderHome() {
  if (!S.lanex) return go('#lanex');
  if (!S.seenVortex) return go('#ciel');
  if (!dayAuto) { dayAuto = true; const t = S2_DAYS.find(d => d.date === todayISO()); if (t) { S.s2day = t.id; save(); } }
  const wed = todayISO() === '2026-12-16';
  const msg = wed ? `Mercredi, la station se repose ! Pas de mission aujourd'hui, ${kidName()}… mais tu peux t'entraîner si tu veux.`
    : pick([`Bonjour ${kidName()} ! La neige est tombée sur la Station des Neiges. On y va ?`, `Coucou ${kidName()} ! J'ai ${S.tails.length} queue${S.tails.length > 1 ? 's' : ''} étoilée${S.tails.length > 1 ? 's' : ''}. Aide-moi à en faire pousser d'autres !`, `Te revoilà, ${kidName()} ! Goupil rôde dans la forêt…`, `Chaque course gagnée fait pousser une queue étoilée. Il y en a neuf à trouver !`]);
  const day = S2_DAYS.find(d => d.id === S.s2day) || S2_DAYS[0], ms = day.games;
  const doneN = ms.filter(done).length;
  $app.innerHTML = `${header()}
  <section class="hero">
    <div class="rabbit-wrap idle" id="rb" onclick="mood(this,'happy');tone([660,880],.08,'triangle')">${rabbitSVG()}</div>
    <div class="bubble">${msg}
      <div class="meter"><div class="meter-label">Queues étoilées : <b>${S.tails.length} / 9</b> · ${rank()} · ⭐ ${totalStars()}</div><div class="meter-bar"><div style="width:${100 * S.tails.length / 9}%"></div></div></div>
    </div>
  </section>
  <section class="missions">
    <div class="tabs">${S2_DAYS.map(d => `<button class="tab ${d.id === day.id ? 'on' : ''}" onclick="setDay('${d.id}')">${d.label}</button>`).join('')}</div>
    <div class="mission-list">
      ${ms.map(id => {
        const g = game(id), b = S.best[id] || 0, open = !g.run || isOpen(S, id);
        return `<button class="mission ${done(id) ? 'done' : ''} ${open ? '' : 'locked'}" onclick="startGame('${id}')"><span class="m-check">${!open ? '🔒' : done(id) ? '✅' : '⬜'}</span><span class="m-emoji">${g.emoji}</span><span class="m-title">${g.title}${g.season === 1 ? ' <small>(rappel saison 1)</small>' : ''}${open ? '' : `<small class="lock-txt">${lockText(S, id)}</small>`}</span>${starsHTML(b)}</button>`;
      }).join('')}
    </div>
    <div class="mission-foot">${doneN === ms.length ? `🎉 Mission du ${day.label.toLowerCase()} accomplie ! <button class="btn-main small" onclick="mailReport()">✉️ Envoie ton bilan</button>` : `${doneN} / ${ms.length} jeux réussis aujourd'hui. Tu peux rejouer autant que tu veux !`}</div>
  </section>
  <h2 class="section-title">Saison 2 : la Station des Neiges ❄️</h2>
  <section class="worlds">
    ${worldButtons(2)}
    <button class="world shop" style="--c:#ff8c2b" onclick="go('#terrier')"><span class="w-emoji">🎁</span><span class="w-name">Le Terrier de Pirouette</span><span class="w-stars">Queues étoilées, coffre et boutique</span></button>
  </section>
  <h2 class="section-title">Saison 1 : l'automne 🍂</h2>
  <section class="worlds s1">${worldButtons(1)}</section>
  <footer class="foot"><a href="#parents">Espace parents</a></footer>`;
}
function setDay(d) { S.s2day = d; save(); renderHome(); }

/* ---------- Monde ---------- */
function renderWorld(id) {
  const w = world(id); if (!w) return go('#');
  $app.innerHTML = `${header("go('#')")}
  <section class="world-head" style="--c:${w.color}"><span class="w-emoji big">${w.emoji}</span><div><h1>${w.name}</h1><p>${w.story}</p></div></section>
  <section class="games">
    ${GAMES.filter(g => g.world === id).map(g => { const open = !g.run || isOpen(S, g.id); return `<button class="game-card ${open ? '' : 'locked'}" style="--c:${w.color}" onclick="startGame('${g.id}')">
      <span class="g-emoji">${open ? g.emoji : '🔒'}</span><span class="g-body"><span class="g-title">${g.title}${g.run && S.tails.includes(g.id) ? ' <span title="Queue étoilée gagnée">🌠</span>' : ''}</span><span class="g-desc">${open ? g.desc : lockText(S, g.id)}</span></span>
      <span class="g-side">${starsHTML(S.best[g.id] || 0)}<span class="play">${open ? 'Jouer ▶' : 'Fermé'}</span></span></button>`; }).join('')}
  </section>`;
}

/* ---------- Partie ---------- */
let G = null;
function startGame(id) {
  const g = game(id);
  if (g.run) return startRun(id);
  G = newGame(g);
  const target = '#jeu/' + id;
  if (location.hash === target) { window.scrollTo(0, 0); showQ(); } else location.hash = target;
}

function newGame(g) {
  const qs = g.make();
  return { g, qs, total: qs.reduce((s, q) => s + (q.weight || 1), 0), i: 0, score: 0, earned: 0, wrong: [], retry: false, locked: false, sel: new Set(), res: [], start: Date.now() };
}

function showQ() {
  if (G.g.chrono) return showChrono();
  const q = G.qs[G.i]; G.locked = false; G.sel = new Set(); G.pick = [];
  const n = G.qs.length, w = world(G.g.world);
  const label = o => (q.labels && q.labels[o]) || o;
  $app.innerHTML = `<div class="game" style="--c:${w.color}">
    <div class="topbar">
      <button class="btn-icon" onclick="quitGame()" aria-label="Quitter">✕</button>
      <div class="progress"><div style="width:${100 * G.i / n}%"></div></div>
      <span class="pill">${G.retry ? '🔁' : ''} ${G.i + 1}/${n}</span>
      <span class="pill carrots">🥕 <b id="carrots">${S.carrots}</b></span>
    </div>
    ${G.retry ? `<div class="retry-banner">🔁 Deuxième chance ! Pirouette te repose les questions ratées.</div>` : ''}
    <div class="qcard">
      <div class="qtitle">${G.g.emoji} ${G.g.title}</div>
      <div class="prompt">${q.prompt}</div>
      ${q.audio ? `<div class="audio-row"><button class="btn-audio" onclick="playWord('${q.audio}', ${JSON.stringify(q.say).replace(/"/g, '&quot;')}, false)">🔊 Écouter</button><button class="btn-audio slow" onclick="playWord('${q.audio}', ${JSON.stringify(q.say).replace(/"/g, '&quot;')}, true)">🐢 Lentement</button></div>` : ''}
      ${q.visual ? `<div class="visual">${q.visual}</div>` : ''}
      ${q.type === 'phrase' ? phraseHTML(q) : q.type === 'grid'
        ? `<div class="grid">${q.numbers.map(x => `<button class="num-btn" data-n="${x}" onclick="toggleNum(this)">${x}</button>`).join('')}</div><button class="btn-main" onclick="checkGrid()">Valider ✨</button>`
        : `<div class="options ${q.options.length === 2 || q.options.every(o => o.length <= 3) ? 'two' : ''} ${q.dictee || q.audio ? 'words' : ''}">${q.options.map((o, i) => `<button class="opt" data-i="${i}" onclick="answer(${i})">${label(o)}</button>`).join('')}</div>`}
    </div>
    <div class="feedback" id="fb"></div>
    <div class="mini rabbit-wrap idle" id="rb">${rabbitSVG()}</div>
  </div>`;
  if (q.audio) setTimeout(() => playWord(q.audio, q.say, false), 350);
}

function toggleNum(b) {
  if (G.locked) return;
  const n = +b.dataset.n;
  if (G.sel.has(n)) { G.sel.delete(n); b.classList.remove('sel'); } else { G.sel.add(n); b.classList.add('sel'); }
}

function checkGrid() {
  if (G.locked) return;
  const q = G.qs[G.i];
  const ok = q.correct.length === G.sel.size && q.correct.every(x => G.sel.has(x));
  document.querySelectorAll('.num-btn').forEach(b => {
    const n = +b.dataset.n, isM = q.correct.includes(n);
    if (isM && G.sel.has(n)) b.classList.add('correct');
    else if (isM) b.classList.add('missed');
    else if (G.sel.has(n)) b.classList.add('wrong');
  });
  resolve(ok, `Les multiples de ${q.d} étaient : <b>${q.answerText}</b>.`);
}

function answer(i) {
  if (G.locked) return;
  const q = G.qs[G.i], o = q.options[i], ok = o === q.answer;
  const btns = document.querySelectorAll('.opt');
  btns[i].classList.add(ok ? 'correct' : 'wrong');
  if (!ok) btns[q.options.indexOf(q.answer)].classList.add('correct');
  btns.forEach(b => b.disabled = true);
  if (q.wordId && !G.retry) {
    const st = S.words[q.wordId] || { seen: 0, wrong: 0 };
    st.seen++; if (!ok) { st.wrong++; clearCure(S, 'w:' + q.wordId); }   // un nouveau raté efface ses jours de hors-piste
    S.words[q.wordId] = st;
  }
  const lbl = (q.labels && q.labels[q.answer]) || q.answer;
  resolve(ok, `La bonne réponse : <b>${lbl}</b>`);
}

function resolve(ok, rightTxt) {
  G.locked = true;
  const q = G.qs[G.i], fb = document.getElementById('fb'), rb = document.getElementById('rb');
  document.querySelector('.qcard').classList.add('answered');
  if (ok) {
    if (!G.retry) G.score++;
    G.earned++; S.carrots++; save();
    const c = document.getElementById('carrots'); if (c) { c.textContent = S.carrots; c.parentElement.classList.add('bump'); }
    sfx.ok(); mood(rb, 'happy'); sparkle();
    fb.className = 'feedback show ok';
    fb.innerHTML = `<div class="fb-title">✨ ${pick(CHEERS)} <span class="plus">+1 🥕</span></div>${q.dictee ? '' : `<div class="fb-ex">${q.explain || ''}</div>`}<button class="btn-main" onclick="nextQ()">Continuer →</button>`;
    if (q.dictee || q.type === 'grid' || (q.explain || '').length < 140) G.timer = setTimeout(nextQ, q.dictee ? 1300 : 2600);
  } else {
    if (!G.retry) G.wrong.push(q);
    sfx.ko(); mood(rb, 'sad');
    fb.className = 'feedback show ko';
    fb.innerHTML = `<div class="fb-title">🐰 ${pick(OOPS)}</div><div class="fb-right">${rightTxt}</div><div class="fb-ex">${q.explain || ''}</div><button class="btn-main" onclick="nextQ()">J'ai compris ✨</button>`;
    if (q.audio) setTimeout(() => playWord(q.audio, q.say, false), 500);
  }
  setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
  save();
}

function nextQ() {
  clearTimeout(G.timer);
  if (!G || !G.locked) return;
  G.i++;
  if (G.i < G.qs.length) return showQ();
  if (!G.retry && G.wrong.length) {
    G.retry = true; G.qs = G.wrong.map(q => q.type === 'grid' ? q : Object.assign({}, q, { options: q.order ? q.options : shuffle(q.options) })); G.i = 0;
    return showQ();
  }
  finish();
}

/* Enregistre une partie terminée : meilleur score + historique pour les parents */
function record(id, score, total, stars, note, sec) {
  S.best[id] = Math.max(S.best[id] || 0, stars);
  S.plays[id] = (S.plays[id] || 0) + 1;
  S.last[id] = `${score}/${total}`;
  S.history.push({ d: new Date().toISOString(), g: id, s: score, n: total, st: stars, sec: sec != null ? sec : Math.round((Date.now() - G.start) / 1000), note });
  if (S.history.length > 300) S.history = S.history.slice(-300);
  save();
}

function finish() {
  const total = G.total, pct = G.score / total;
  const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
  const id = G.g.id, prev = S.best[id] || 0;
  const bonus = stars === 3 ? 5 : 0;
  S.carrots += bonus;
  record(id, G.score, total, stars, G.wrong.length ? `${G.wrong.length} erreur(s) revue(s)` : 'sans faute');
  const nextItem = ITEMS.find(it => !S.owned.includes(it.id));
  const msg = stars === 3 ? `Fantastique ${kidName()} ! Tu as retrouvé une formule magique !` : stars === 2 ? 'Très bien ! Encore un petit effort pour la 3e étoile.' : stars === 1 ? 'C\'est un bon début ! Rejoue pour gagner plus d\'étoiles.' : 'Courage ! Relis la leçon avec Pirouette et réessaie.';
  $app.innerHTML = `${header("go('#')")}
  <section class="result">
    <div class="rabbit-wrap ${stars >= 2 ? 'dance' : 'idle'}" id="rb">${rabbitSVG()}</div>
    <h1>${G.g.emoji} ${G.g.title}</h1>
    <div class="big-stars">${starsHTML(stars)}</div>
    <p class="score">${G.score} bonne${G.score > 1 ? 's' : ''} réponse${G.score > 1 ? 's' : ''} sur ${total}</p>
    <p class="msg">${msg}</p>
    <p class="earned">Tu as gagné <b>${G.earned + bonus} 🥕</b>${bonus ? ` (dont ${bonus} de bonus 3 étoiles !)` : ''}</p>
    ${stars > prev && prev > 0 ? `<p class="record">🏆 Nouveau record !</p>` : ''}
    ${nextItem && S.carrots >= nextItem.price ? `<p class="shop-hint">${nextItem.emoji} Tu peux acheter <b>${nextItem.name}</b> au Terrier !</p>` : ''}
    <div class="result-btns">
      <button class="btn-main" onclick="startGame('${id}')">🔁 Rejouer</button>
      <button class="btn-main alt" onclick="go('#monde/${G.g.world}')">🗺️ Autres jeux</button>
      <button class="btn-main alt" onclick="go('#')">🏠 Accueil</button>
    </div>
  </section>`;
  if (stars >= 1) { sfx.win(); confetti(stars); }
}

function quitGame() {
  if (confirm('Quitter la partie ? Tes carottes déjà gagnées sont gardées.')) { clearTimeout(G && G.timer); go(G ? '#monde/' + G.g.world : '#'); }
}

/* ---------- Effets ---------- */
function sparkle() {
  const rb = document.getElementById('rb'); if (!rb) return;
  const r = rb.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const s = document.createElement('span'); s.className = 'spark'; s.textContent = pick(['✨', '⭐', '🥕', '✦']);
    s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 3) + 'px';
    s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); s.style.setProperty('--dy', (-Math.random() * 120 - 30) + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
  }
}
function confetti(n) {
  for (let i = 0; i < 18 * n; i++) {
    const s = document.createElement('span'); s.className = 'confetti'; s.textContent = pick(['🥕', '⭐', '✨', '🎉', '🐰', '💜']);
    s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * 1.2 + 's'; s.style.fontSize = (16 + Math.random() * 18) + 'px';
    document.body.appendChild(s); setTimeout(() => s.remove(), 4000);
  }
}

/* ---------- Terrier (boutique) ---------- */
function renderShop() {
  const item = it => {
    const own = S.owned.includes(it.id), on = isOn(it.id), can = S.carrots >= it.price;
    // la Tenue des Étoiles : une petite barre « 90 / 260 🥕 » tant qu'elle ne peut pas l'acheter
    const bar = !own && !can && it.season === 'etoiles';
    return `<button class="item ${own ? 'own' : ''} ${on ? 'on' : ''} ${!own && !can ? 'locked' : ''}" onclick="shopClick('${it.id}')">
      <span class="i-emoji">${it.emoji}</span><span class="i-name">${it.name}</span>
      ${bar ? `<span class="i-bar"><span style="width:${Math.round(100 * S.carrots / it.price)}%"></span></span>` : ''}
      <span class="i-price">${own ? (on ? '✅ Porté' : 'Mettre') : bar ? `${S.carrots} / ${it.price} 🥕` : `${it.price} 🥕`}</span></button>`;
  };
  const clean = id => S.clean[id] ? '✅' : '⬜';
  $app.innerHTML = `${header("go('#')")}
  <section class="shop-head">
    <div class="rabbit-wrap idle" id="rb">${rabbitSVG()}</div>
    <div class="bubble">Bienvenue dans mon terrier ! Avec tes carottes 🥕, tu peux m'acheter des accessoires. Touche un objet acheté pour me le mettre ou me l'enlever.</div>
  </section>
  <h2 class="section-title">Mes queues étoilées · ${S.tails.length} / 9</h2>
  <section class="tails">${TAIL_RUNS.map(id => `<div class="tail-chip ${S.tails.includes(id) ? 'on' : ''}">${S.tails.includes(id) ? '🌠' : '☆'} ${game(id).title.replace(' · piste', ' ·')}</div>`).join('')}
    ${S.tails.length === 9 ? '<p class="tails-9">🌟 Pirouette est une Lanex aux neuf queues !</p>' : ''}</section>
  ${S.goldTail ? `<section class="tails"><div class="tail-chip on gold">✨ La queue d'or · Hors-piste, le ${new Date(S.goldTail).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</div></section>` : ''}
  <h2 class="section-title">Les constellations du Vortex · ${S.stars3.length} / 3</h2>
  <section class="tails">${BEARS.map(id => `<div class="tail-chip star ${S.stars3.includes(id) ? 'on' : ''}">${S.stars3.includes(id) ? '🌟' : '☆'} ${cap(CONSTELLATION[id])}</div>`).join('')}
    ${BEARS.every(id => S.stars3.includes(id)) ? '<p class="tails-9">🌀 Le Vortex t\'obéit, Pirouette !</p>' : ''}</section>
  <section class="chest-box ${S.surprise ? 'open' : ''}">
    <div class="chest">${S.surprise ? '🎁' : '🔒'}</div>
    <div>${S.surprise ? `<b>Le coffre de Monsieur Chamois est ouvert !</b><br><button class="btn-main small" onclick="go('#surprise')">Revoir la grande surprise</button>`
      : `<b>Le coffre de Monsieur Chamois</b><br>Il s'ouvre quand tu descends <b>les deux pistes noires</b> avec <b>3 chutes au plus</b>.<br>${clean('slalom_noir')} Slalom noir · ${clean('geant_noir')} Géant noir`}</div>
  </section>
  <h2 class="section-title">La Tenue des Étoiles ✨${fullSet() ? ' · <span class="etoiles-title">Lanex des Étoiles</span>' : ''}</h2>
  <p class="shop-sub">Une malle est tombée du ciel : six pièces magiques. Les skis sont taillés dans la Voie lactée.</p>
  <section class="items">${ITEMS.filter(it => it.season === 'etoiles').map(item).join('')}</section>
  <h2 class="section-title">La boutique d'hiver ❄️</h2>
  <section class="items">${ITEMS.filter(it => it.season === 2).map(item).join('')}</section>
  <h2 class="section-title">La boutique d'automne 🍂</h2>
  <section class="items">${ITEMS.filter(it => !it.season).map(item).join('')}</section>`;
}
function shopClick(id) {
  const it = ITEMS.find(i => i.id === id), rb = document.getElementById('rb');
  if (!S.owned.includes(id)) {
    if (S.carrots < it.price) { sfx.ko(); mood(rb, 'sad'); return; }
    S.carrots -= it.price; S.owned.push(id); S.eq[it.slot] = id; sfx.buy();
  } else if (S.eq[it.slot] === id) delete S.eq[it.slot];
  else S.eq[it.slot] = id;
  save(); renderShop(); mood(document.getElementById('rb'), 'dance'); sparkle();
}

/* ---------- Défi chrono ---------- */
const fmtS = s => s.toFixed(1).replace('.', ',') + ' s';
const colorOf = (ok, dt) => !ok ? 'red' : dt < 5 ? 'green' : dt < 10 ? 'yellow' : 'red';

function showChrono() {
  const q = G.qs[G.i], n = G.qs.length;
  G.input = ''; G.locked = false;
  $app.innerHTML = `<div class="game chrono" style="--c:#3cc47c">
    <div class="topbar">
      <button class="btn-icon" onclick="quitGame()" aria-label="Quitter">✕</button>
      <div class="dots">${G.qs.map((_, k) => `<span class="dot ${G.res[k] ? G.res[k].color : k === G.i ? 'cur' : ''}"></span>`).join('')}</div>
      <span class="pill carrots">🥕 <b id="carrots">${S.carrots}</b></span>
    </div>
    <div class="qcard" id="qc">
      <div class="qtitle">⏱️ Défi chrono · ${G.i + 1} / ${n}</div>
      <div class="chrono-q">${q.a} × ${q.b} = <span class="ans" id="ans">?</span></div>
      <div class="timer"><div class="timer-bar green" id="tb"></div><span class="t5"></span></div>
      <div class="timer-txt" id="tt">0,0 s</div>
      <div class="keypad">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="key" onclick="key('${d}')">${d}</button>`).join('')}
        <button class="key alt" onclick="key('back')" aria-label="Effacer">⌫</button><button class="key" onclick="key('0')">0</button><button class="key ok" onclick="key('ok')" aria-label="Valider">✓</button>
      </div>
      <div class="chrono-fb" id="cfb">Tape le résultat. S'il est juste, il est validé tout seul !</div>
    </div>
    <div class="legend"><span><i class="dot green"></i> moins de 5 s</span><span><i class="dot yellow"></i> moins de 10 s</span><span><i class="dot red"></i> plus de 10 s ou erreur</span></div>
    <div class="mini rabbit-wrap idle" id="rb">${rabbitSVG()}</div>
  </div>`;
  G.t0 = performance.now();
  cancelAnimationFrame(G.raf);
  const tick = () => {
    const tb = document.getElementById('tb');
    if (!G || G.locked || !tb) return;
    const dt = (performance.now() - G.t0) / 1000;
    tb.style.width = Math.min(dt / 10, 1) * 100 + '%';
    tb.className = 'timer-bar ' + colorOf(true, dt);
    document.getElementById('tt').textContent = fmtS(dt);
    G.raf = requestAnimationFrame(tick);
  };
  tick();
}

function key(k) {
  if (!G || !G.g.chrono || G.locked || !document.getElementById('ans')) return;
  const q = G.qs[G.i];
  if (k === 'back') G.input = G.input.slice(0, -1);
  else if (k === 'ok') { if (G.input) chronoAnswer(false); return; }
  else if (G.input.length < 3) G.input += k;
  document.getElementById('ans').textContent = G.input || '?';
  if (+G.input === q.c) chronoAnswer(true);
}

function chronoAnswer(ok) {
  G.locked = true; cancelAnimationFrame(G.raf);
  const q = G.qs[G.i], dt = (performance.now() - G.t0) / 1000, color = colorOf(ok, dt);
  G.res[G.i] = Object.assign({}, q, { dt, ok, color, typed: G.input });
  const fk = Math.min(q.a, q.b) + '×' + Math.max(q.a, q.b), f = S.facts[fk] || { n: 0, wrong: 0, slow: 0, t: 0 };
  f.n++; f.t += dt; if (!ok) f.wrong++; else if (dt >= 5) f.slow++;
  S.facts[fk] = f;
  const gain = color === 'green' ? 2 : color === 'yellow' ? 1 : 0;
  if (ok) G.score++;
  if (gain) { G.earned += gain; S.carrots += gain; const c = document.getElementById('carrots'); c.textContent = S.carrots; c.parentElement.classList.add('bump'); }
  save();
  document.getElementById('qc').classList.add('flash-' + color);
  document.getElementById('tb').className = 'timer-bar ' + color;
  const ans = document.getElementById('ans');
  if (!ok) ans.innerHTML = `<s>${G.input}</s> ${q.c}`;
  document.getElementById('cfb').innerHTML = !ok ? `Oups ! ${q.a} × ${q.b} = <b>${q.c}</b>`
    : color === 'green' ? `⚡ Éclair ! ${fmtS(dt)} <span class="plus">+2 🥕</span>`
    : color === 'yellow' ? `👍 Bien ! ${fmtS(dt)} <span class="plus">+1 🥕</span>`
    : `🐢 Juste, mais un peu lent : ${fmtS(dt)}`;
  const rb = document.getElementById('rb');
  if (ok) { sfx.ok(); mood(rb, color === 'red' ? 'idle' : 'happy'); } else { sfx.ko(); mood(rb, 'sad'); }
  G.timer = setTimeout(() => { G.i++; if (G.i < G.qs.length) showChrono(); else finishChrono(); }, ok ? 800 : 2000);
}

function finishChrono() {
  const r = G.res, nG = r.filter(x => x.color === 'green').length, nY = r.filter(x => x.color === 'yellow').length, nR = r.length - nG - nY;
  const stars = nG >= 12 ? 3 : nG + nY >= 12 ? 2 : G.score >= 8 ? 1 : 0;
  const bonus = stars === 3 ? 5 : 0, prevBest = S.chronoBest || 0;
  S.carrots += bonus;
  if (nG > prevBest) S.chronoBest = nG;
  const avg = r.reduce((s, x) => s + x.dt, 0) / r.length;
  record(G.g.id, G.score, r.length, stars, `🟢 ${nG} · 🟡 ${nY} · 🔴 ${nR} · moyenne ${fmtS(avg)}`);
  const redo = r.filter(x => x.color !== 'green');
  $app.innerHTML = `${header("go('#')")}
  <section class="result">
    <div class="rabbit-wrap ${stars >= 2 ? 'dance' : 'idle'}" id="rb">${rabbitSVG()}</div>
    <h1>⏱️ Défi chrono des tables</h1>
    <div class="big-stars">${starsHTML(stars)}</div>
    <div class="chrono-sum"><span class="chip green">🟢 ${nG} rapide${nG > 1 ? 's' : ''}</span><span class="chip yellow">🟡 ${nY} moyen${nY > 1 ? 's' : ''}</span><span class="chip red">🔴 ${nR} lent${nR > 1 ? 's' : ''} ou faux</span></div>
    <p class="score">${G.score} / ${r.length} justes · temps moyen ${fmtS(avg)}</p>
    ${nG > prevBest && prevBest > 0 ? `<p class="record">🏆 Nouveau record : ${nG} réponses éclair !</p>` : ''}
    <p class="earned">Tu as gagné <b>${G.earned + bonus} 🥕</b>${bonus ? ` (dont ${bonus} de bonus 3 étoiles !)` : ''}</p>
    <div class="chips">${r.map(x => `<span class="chip ${x.color}">${x.a} × ${x.b} = ${x.c}<small>${x.ok ? fmtS(x.dt) : 'tapé ' + x.typed}</small></span>`).join('')}</div>
    ${redo.length ? `<p class="msg">Pirouette te conseille de réviser : <b>${redo.map(x => `${x.a} × ${x.b}`).join(', ')}</b></p>` : `<p class="msg">Toutes en moins de 5 secondes : tu es une vraie fusée ! 🚀</p>`}
    <div class="result-btns">
      <button class="btn-main" onclick="startGame('chrono')">🔁 Rejouer</button>
      <button class="btn-main alt" onclick="go('#monde/nombres')">🗺️ Autres jeux</button>
      <button class="btn-main alt" onclick="go('#')">🏠 Accueil</button>
    </div>
  </section>`;
  if (stars >= 1) { sfx.win(); confetti(stars); }
}

/* ---------- Espace parents ---------- */
const dayKey = iso => new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const hm = iso => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const mins = s => s < 60 ? `${s} s` : `${Math.round(s / 60)} min`;
const W = id => (ALL_WORDS.find(w => w.id === id) || { w: id }).w;
const COURSE = { slalom: 'Slalom des Mots', geant: 'Géant des Verbes', renard: 'Course du Renard' };
const pct = x => x == null ? '–' : Math.round(100 * x) + ' %';
function calibLine(c) {
  if (c.course === 'ours') return `Vortex : ${c.rows.map(r => `${BEAR_NAME[r.id]} ${r.runs ? `${r.wins}/${r.runs} gagnées, médiane ${r.med != null ? fmtS(r.med) : '–'}, ${r.acc != null ? r.acc + ' % justes' : '–'}` : 'pas joué'}`).join(' · ')}.`;
  return `${COURSE[c.course]} : ${c.rows.map(r => `${game(r.id).title.split(' · ').pop()} ${r.runs ? `${r.wins}/${r.runs} gagnées, médiane ${r.med != null ? fmtS(r.med) : '–'}, ${r.acc != null ? r.acc + ' % justes' : '–'}` : 'pas jouée'}`).join(' · ')}. Chance de gagner ${game(c.last).title.split(' · ').pop()} : ${pct(c.p)}${c.p != null ? ` (d'après la ${c.from})` : ''}.`;
}
function missList() {
  return Object.entries(S.miss).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([k, n]) => {
    const [t, a, b] = k.split(':');
    const ph = t === 'p' && phraseById(a), tg = ph && ph.targets[+b];
    const label = t === 'w' ? W(a) : t === 'g' ? (S2DATA.gates.find(g => g.id === a) || {}).say : t === 'v' ? `${a} (${['je', 'tu', 'il', 'nous', 'vous', 'ils'][+b]} ${VERBS[a] ? VERBS[a].f[+b] : ''})`
      : t === 'p' ? (tg ? tg.a : k) : t === 'f' ? k.slice(2) : t === 'd' ? k.slice(2).replace('÷', ' ÷ ') : k;
    return { k, n, label, kind: { w: 'mot', g: 'porte', v: 'verbe', p: 'dictée', f: 'table', d: 'division' }[t] || t };
  });
}
const starTxt = n => '★'.repeat(n) + '☆'.repeat(3 - n);

function parentData() {
  const days = {};
  for (const h of S.history) { const k = dayKey(h.d); (days[k] = days[k] || []).push(h); }
  const words = Object.entries(S.words).filter(([, v]) => v.wrong > 0).sort((a, b) => b[1].wrong - a[1].wrong);
  const facts = Object.entries(S.facts).map(([k, v]) => ({ k, ...v, avg: v.t / v.n }))
    .filter(f => f.wrong || f.slow).sort((a, b) => (b.wrong * 2 + b.slow) - (a.wrong * 2 + a.slow) || b.avg - a.avg);
  const divs = Object.entries(S.divs || {}).map(([k, v]) => ({ k: k.replace('÷', ' ÷ '), ...v, avg: v.t / v.n }))
    .filter(f => f.wrong || f.slow).sort((a, b) => (b.wrong * 2 + b.slow) - (a.wrong * 2 + a.slow) || b.avg - a.avg);
  return { days, words, facts, divs };
}
const toReview = l => l.map(f => `${f.k}${f.wrong ? ` (${f.wrong} erreur${f.wrong > 1 ? 's' : ''})` : ' (lent)'}`).join(', ');
function hpLine() {
  const h = hpSummary(S);
  return `🏔️ Hors-piste : ${h.descents} descente${h.descents > 1 ? 's' : ''}${h.descents ? `, ${h.wins} gagnée${h.wins > 1 ? 's' : ''}, meilleure : ${h.bestFalls} chute${h.bestFalls > 1 ? 's' : ''}` : ''} · ${h.pool} erreur${h.pool > 1 ? 's' : ''} encore à guérir · ${h.cured} guérie${h.cured > 1 ? 's' : ''}`;
}
function treasureLine() {
  const tenue = ITEMS.filter(it => it.season === 'etoiles' && S.owned.includes(it.id)).map(it => it.name);
  return `🌌 Constellations : ${S.stars3.length ? S.stars3.map(id => CONSTELLATION[id]).join(', ') : 'aucune'} · ✨ Queue d'or : ${S.goldTail ? 'le ' + new Date(S.goldTail).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : 'pas encore'} · 👕 Tenue des Étoiles : ${tenue.length ? `${tenue.length}/6 (${tenue.join(', ')})` : '0/6'}${fullSet() ? ' · Lanex des Étoiles' : ''}`;
}

/* Le bilan. Par e-mail (mail = true) : aujourd'hui et la veille en entier, une ligne par jour plus ancien
   (tout le journal voyage dans un lien mailto:, que certaines messageries coupent quand il est long). */
function buildReport(mail = false) {
  const { days, words, facts, divs } = parentData();
  const keep = mail ? new Set([dayKey(new Date().toISOString()), dayKey(new Date(Date.now() - 864e5).toISOString())]) : null;
  const L = [`Bilan de ${kidName()} — Pirouette, le lapin magique`, `${new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} · ⭐ ${totalStars()}/${maxStars} étoiles · 🥕 ${S.carrots} carottes`, ''];
  for (const [d, hs] of Object.entries(days)) {
    const head = `📅 ${d} : ${hs.length} partie(s), ${mins(hs.reduce((s, h) => s + h.sec, 0))}`;
    if (keep && !keep.has(d)) { L.push(`${head}, ${hs.filter(h => h.st >= 1).length} avec au moins 1 étoile`); continue; }
    L.push(head);
    for (const h of hs) L.push(`  ${hm(h.d)} ${game(h.g).title} : ${h.s}/${h.n} ${starTxt(h.st)}${h.note ? ' (' + h.note + ')' : ''}`);
    L.push('');
  }
  if (keep && Object.keys(days).some(d => !keep.has(d))) L.push('(Le détail des jours plus anciens est dans l\'Espace parents.)', '');
  if (!S.history.length) L.push('Aucune partie terminée pour l\'instant.', '');
  if (facts.length) L.push(`✖️ Tables à revoir : ${toReview(facts.slice(0, 10))}`);
  if (divs.length) L.push(`➗ Divisions à revoir : ${toReview(divs.slice(0, 10))}`);
  if (words.length) L.push(`✏️ Mots à revoir : ${words.slice(0, 15).map(([id]) => W(id)).join(', ')}`);
  const miss = missList();
  if (miss.length) L.push(`🎯 Ratés de la saison 2 : ${miss.slice(0, 20).map(m => m.label).join(', ')}`);
  L.push(hpLine());
  L.push(`🌠 Queues étoilées : ${S.tails.length}/9 · 🎁 ${S.surprise ? 'Grande surprise débloquée le ' + new Date(S.surprise).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' }) : 'grande surprise pas encore débloquée'}`);
  L.push(treasureLine());
  L.push('', 'Calibrage :', ...calibration(S).map(c => calibLine(c)));
  return L.join('\n');
}

async function shareReport() {
  const text = buildReport(), out = document.getElementById('share-out');
  if (navigator.share) { try { await navigator.share({ title: `Bilan de ${kidName()}`, text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); out.innerHTML = '✅ Bilan copié : colle-le dans un message (WhatsApp, SMS, e-mail).'; }
  catch (e) { out.innerHTML = `<textarea rows="10" readonly>${text}</textarea>`; }
}
function mailReport() {
  location.href = `mailto:${encodeURIComponent(S.email || '').replace('%40', '@')}?subject=${encodeURIComponent('Bilan de ' + kidName() + ' — Pirouette')}&body=${encodeURIComponent(buildReport(true))}`;
}

function renderParents() {
  const { days, words, facts, divs } = parentData();
  const today = days[dayKey(new Date().toISOString())] || [];
  $app.innerHTML = `${header("go('#')")}
  <section class="parents">
    <h1>Espace parents</h1>
    <div class="share-box">
      <div><b>Recevoir le bilan</b><br><span class="small">À la fin de la journée, ${kidName()} (ou la personne qui la garde) appuie ici et vous envoie le bilan par WhatsApp, SMS ou e-mail.</span></div>
      <div class="share-btns"><button class="btn-main" onclick="shareReport()">📤 Envoyer le bilan</button><button class="btn-main alt" onclick="mailReport()">✉️ Par e-mail</button></div>
      <div id="share-out" class="small"></div>
    </div>
    <div class="kpis">
      <div><b>${S.tails.length} / 9</b><span>queues étoilées</span></div>
      <div><b>${today.length}</b><span>parties aujourd'hui</span></div>
      <div><b>${mins(today.reduce((s, h) => s + h.sec, 0))}</b><span>de jeu aujourd'hui</span></div>
      <div><b>${totalStars()} / ${maxStars}</b><span>étoiles</span></div>
      <div><b>${S.chronoBest || 0} / 15</b><span>record chrono (verts)</span></div>
    </div>
    <div class="surprise-line">🎁 ${S.surprise ? `<b>Grande surprise débloquée le ${new Date(S.surprise).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' })}</b>` : `Grande surprise pas encore débloquée (slalom noir ${S.clean.slalom_noir ? '✅' : '⬜'}, géant noir ${S.clean.geant_noir ? '✅' : '⬜'}, avec 3 chutes au plus)`} · 🌠 ${S.tails.length}/9 queues</div>
    <div class="surprise-line">${hpLine()}<br>${treasureLine()}</div>
    <h2>Courses de la saison 2</h2>
    ${S.runLog.length ? `<table class="ptable"><tr><th>Quand</th><th>Course</th><th>Résultat</th><th>Chutes</th><th>Médiane</th><th>Justes</th><th>Ratés</th></tr>
      ${S.runLog.slice().reverse().slice(0, 60).map(r => `<tr><td>${dayKey(r.d).split(' ').slice(0, 2).join(' ')} ${hm(r.d)}</td><td>${game(r.id).emoji} ${game(r.id).title}</td><td>${r.quit ? 'abandonnée' : r.won ? '🏁 gagnée' : 'rattrapée'}</td><td>${r.falls}</td><td>${r.med != null ? fmtS(r.med) : '–'}</td><td>${r.acc} %</td><td class="small">${r.miss.join(', ')}</td></tr>`).join('')}</table>` : '<p>Aucune course pour l\'instant.</p>'}
    <h2>Calibrage</h2>
    <ul class="wlist">${calibration(S).map(c => `<li>${calibLine(c)}</li>`).join('')}</ul>
    <p class="small">Les valeurs des pistes (table RUNS de data2.js) sont fixées avant le lundi et ne changent pas pendant la semaine. La chance de gagner est simulée avec son temps médian et sa justesse ; sans piste noire jouée, elle part de la piste rouge, avec un temps × 1,3 pour taper.</p>
    <h2>Ratés de la saison 2 (piste des erreurs)</h2>
    ${missList().length ? `<ul class="wlist">${missList().slice(0, 40).map(m => `<li><b>${m.label}</b> — ${m.kind}, ${m.n} fois</li>`).join('')}</ul>` : '<p>Aucun raté pour l\'instant.</p>'}
    <h2>Journal des parties</h2>
    ${S.history.length ? Object.entries(days).reverse().map(([d, hs]) => `<h3>${d} · ${hs.length} partie(s), ${mins(hs.reduce((s, h) => s + h.sec, 0))}</h3>
      <table class="ptable"><tr><th>Heure</th><th>Jeu</th><th>Score</th><th>Étoiles</th><th>Durée</th><th>Détail</th></tr>
      ${hs.slice().reverse().map(h => `<tr><td>${hm(h.d)}</td><td>${game(h.g).emoji} ${game(h.g).title}</td><td>${h.s}/${h.n}</td><td>${starsHTML(h.st)}</td><td>${mins(h.sec)}</td><td class="small">${h.note || ''}</td></tr>`).join('')}</table>`).join('')
      : '<p>Aucune partie terminée pour l\'instant.</p>'}
    <h2>Meilleur score par jeu</h2>
    <table class="ptable"><tr><th>Jeu</th><th>Parties</th><th>Dernier score</th><th>Meilleur</th></tr>
      ${GAMES.map(g => `<tr><td>${g.emoji} ${g.title}</td><td>${S.plays[g.id] || 0}</td><td>${S.last[g.id] || '–'}</td><td>${starsHTML(S.best[g.id] || 0)}</td></tr>`).join('')}
    </table>
    <h2>Tables de multiplication à revoir</h2>
    ${facts.length ? `<ul class="wlist">${facts.slice(0, 16).map(f => `<li><b>${f.k}</b> — ${f.wrong ? `${f.wrong} erreur${f.wrong > 1 ? 's' : ''}, ` : ''}${f.slow} lente${f.slow > 1 ? 's' : ''}, moyenne ${fmtS(f.avg)}</li>`).join('')}</ul>` : '<p>Rien à signaler (d\'après le défi chrono).</p>'}
    <h2>Divisions à revoir (Vortex)</h2>
    ${divs.length ? `<ul class="wlist">${divs.slice(0, 16).map(f => `<li><b>${f.k}</b> — ${f.wrong ? `${f.wrong} erreur${f.wrong > 1 ? 's' : ''}, ` : ''}${f.slow} lente${f.slow > 1 ? 's' : ''}, moyenne ${fmtS(f.avg)}</li>`).join('')}</ul>` : '<p>Rien à signaler pour l\'instant.</p>'}
    <h2>Mots de dictée à retravailler</h2>
    ${words.length ? `<ul class="wlist">${words.map(([id, v]) => `<li><b>${W(id)}</b> — ${v.wrong} erreur${v.wrong > 1 ? 's' : ''} / ${v.seen} fois</li>`).join('')}</ul>` : '<p>Aucune erreur pour l\'instant.</p>'}
    <p class="small">Les mots ratés reviennent plus souvent dans les dictées suivantes. Une partie = 10 questions ; les questions ratées sont reposées une fois à la fin, sans compter dans la note. Tout est enregistré sur cet appareil uniquement.</p>
    <h2>Réglages</h2>
    <p><label>Prénom : <input id="nm" value="${kidName()}" maxlength="20"></label> <button class="btn-main alt small" onclick="S.name=document.getElementById('nm').value.trim()||'Elena';save();renderParents()">Enregistrer</button></p>
    <p><label>E-mail qui reçoit le bilan : <input id="em" type="email" value="${S.email || ''}" placeholder="parent@exemple.fr" maxlength="80"></label> <button class="btn-main alt small" onclick="S.email=document.getElementById('em').value.trim();save();renderParents()">Enregistrer</button><br><span class="small">Gardée sur cet appareil seulement. Le bouton « Par e-mail » et le bouton de fin de mission ouvrent alors un e-mail déjà adressé : il reste à appuyer sur Envoyer.</span></p>
    <p><button class="btn-main alt small" onclick="if(confirm('Tout remettre à zéro (carottes, étoiles, accessoires) ?')){localStorage.removeItem(STORE);S=JSON.parse(JSON.stringify(DEFAULT));go('#')}">Remettre à zéro</button></p>
  </section>`;
}

/* ---------- Routeur ---------- */
function go(h) { if (location.hash === h || (h === '#' && !location.hash)) route(); else location.hash = h; }
function route() {
  clearTimeout(G && G.timer); stopRun(); document.querySelectorAll('.confetti').forEach(c => c.remove());
  const h = location.hash.slice(1).split('/');
  window.scrollTo(0, 0);
  if (h[0] === 'monde') return renderWorld(h[1]);
  if (h[0] === 'jeu') { if (!G || G.g.id !== h[1]) { const g = game(h[1]); if (!g) return go('#'); G = newGame(g); } return showQ(); }
  if (h[0] === 'course') return showRunRoute(h[1]);
  if (h[0] === 'lanex') return renderReveal();
  if (h[0] === 'ciel') return renderSky();
  if (h[0] === 'surprise') return renderSurprise();
  if (h[0] === 'terrier') return renderShop();
  if (h[0] === 'parents') return renderParents();
  G = null;
  renderHome();
}
window.addEventListener('hashchange', route);
document.addEventListener('keydown', e => {
  if (!G || !document.querySelector('.game')) return;
  if (G.g.chrono) {
    if (/^[0-9]$/.test(e.key)) key(e.key);
    else if (e.key === 'Backspace') key('back');
    else if (e.key === 'Enter') key('ok');
    return;
  }
  if (e.key === 'Enter' && G.locked) nextQ();
  if (G.qs[G.i] && G.qs[G.i].type === 'phrase') return;
  const k = parseInt(e.key, 10); if (!G.locked && k >= 1 && k <= 4) { const b = document.querySelectorAll('.opt')[k - 1]; if (b) answer(k - 1); }
});
if ('speechSynthesis' in window) speechSynthesis.getVoices();
// le premier affichage (route) est lancé à la fin de app2.js
