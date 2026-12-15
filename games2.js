/* ============================================================
   Saison 2 — la Station des Neiges
   Générateurs de questions et moteur des courses. Aucun affichage ici :
   tout ce fichier est testé par tests.html.
   ============================================================ */

/* ---------- État sauvegardé (clé pirouette.v1, jamais renommée) ---------- */
const DEFAULT = {
  name: 'Elena', carrots: 5, owned: [], eq: {}, best: {}, plays: {}, last: {}, words: {}, facts: {}, history: [], day: 1, sound: true, seenIntro: false,
  // saison 2 : champs ajoutés avec une valeur par défaut, rien n'est renommé
  lanex: false, runs: {}, tails: [], clean: {}, surprise: null, runLog: [], miss: {}, email: '', s2day: 'lun',
  bags: {}, due: {}, recent: [],   // tirage sans répétition des courses (voir « Tirage » plus bas)
  // hors-piste et vortex (spec du 15/12)
  hpOk: {}, goldTail: null, openRun: null, divs: {}, stars3: [], seenVortex: false
};
function migrate(saved) {
  const S = Object.assign(JSON.parse(JSON.stringify(DEFAULT)), saved || {});
  for (const k of ['runs', 'clean', 'miss', 'bags', 'due', 'words', 'facts', 'best', 'plays', 'last', 'eq', 'hpOk', 'divs']) if (!S[k] || typeof S[k] !== 'object') S[k] = {};
  for (const k of ['tails', 'runLog', 'history', 'owned', 'recent', 'stars3']) if (!Array.isArray(S[k])) S[k] = [];
  return S;
}
/* Le jour local d'une date, « 2026-12-17 » */
const isoDay = d => { d = new Date(d); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---------- Les mots (saison 1 + Textes 5 et 6) ---------- */
const ALL_WORDS = AUDIO_DATA.dictee.concat(S2DATA.words);
const wordById = id => ALL_WORDS.find(w => w.id === id);
function gapParts(w) { const m = w.gap.match(/^(.*?)\[(.*?)\](.*)$/); return { pre: m[1], mid: m[2], post: m[3] }; }
const wrongsOf = w => { const g = gapParts(w); return w.alt.map(a => g.pre + a + g.post); };
/* Ce qui est affiché devant le mot à taper (article, pronom) et ce qu'elle tape */
function typeParts(w) {
  const m = w.w.match(/^(un |une |le |la |les |des |il |l')(.+)$/);
  return m ? { pre: m[1], rest: m[2] } : { pre: '', rest: w.w };
}
const HINT = { verbe: 'verbe à l\'infinitif', adj: 'au masculin', nom: '', mot: '' };

/* Les mots ratés reviennent plus souvent (même règle que la saison 1) */
function weightedWords(pool) {
  const st = (typeof S !== 'undefined' && S.words) || {};
  return pool.map(w => { const x = st[w.id] || { seen: 0, wrong: 0 }; return { w, k: x.wrong * 3 - x.seen + Math.random() * 2.5 }; })
    .sort((a, b) => b.k - a.k).map(o => o.w);
}

const wordExplain = w => `On écrit : <span class="word-big">${w.w}</span>${w.tip ? `<div class="tip">💡 ${w.tip}</div>` : ''}`;
const norm = s => s.trim().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').replace(/oe/g, 'œ').replace(/Oe/g, 'Œ').toLowerCase();
/* Réponse tapée : le mot seul, ou avec ce qui est affiché devant (« un camion »), ou toute la phrase entendue
   (« est-ce un homme », « c'est le moment de… ») ; la ponctuation et les tirets typographiques ne comptent pas */
const normTyped = s => norm(s.replace(/[‐‑–—]/g, '-').replace(/[?!.,;:«»"…]/g, ' '));
function typedOk(q, input) {
  const ok = (q.accept || [q.answer]).flatMap(a => [a, (q.pre || '') + a]);
  if (q.say) ok.push(q.say);
  return ok.map(normTyped).includes(normTyped(input));
}

/* ---------- Slalom des Mots ---------- */
const FORMS = ["c'est", "s'est", 'ces', 'ses', 'sait', 'sais'];
const PAIR = { "c'est": ["c'est", "s'est"], "s'est": ["c'est", "s'est"], ces: ['ces', 'ses'], ses: ['ces', 'ses'], sait: ['sait', 'sais'], sais: ['sait', 'sais'] };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

function wordQ(w, level) {
  const base = { key: 'w:' + w.id, wordId: w.id, audio: w.id, say: w.say, explain: wordExplain(w), right: w.w };
  if (level === 'bleu') return Object.assign(mc(w.prompt || 'Écoute, puis choisis le mot <b>bien écrit</b>.', w.w, wrongsOf(w)), base, { kind: 'choice', words: true });
  if (level === 'rouge') {
    const g = gapParts(w);
    const labels = {}; [g.mid, ...w.alt].forEach(x => { labels[x] = x === '' ? '∅ rien' : x; });
    return Object.assign(mc('Écoute, puis choisis les lettres qui manquent.', g.mid, w.alt, { labels }), base, {
      kind: 'choice', tiles: true,
      visual: `<div class="gapword">${g.pre}<span class="gap">?</span>${g.post}</div>`
    });
  }
  const t = typeParts(w);
  return Object.assign(base, { kind: 'type', prompt: 'Écoute, puis écris le mot.', pre: t.pre, answer: t.rest, hint: HINT[w.cat] || '' });
}

function gateQ(x, level) {
  const start = x.s.startsWith('▢');
  const show = f => start ? cap(f) : f;
  const sentence = `<div class="sentence">${x.s.replace('▢', '<span class="blank">▢</span>')}</div>`;
  const base = { key: 'g:' + x.id, gate: x.id, audio: x.id, say: x.say, explain: x.e, right: show(x.a) };
  if (level === 'type') return Object.assign(base, { kind: 'type', prompt: `${sentence}Écris le mot qui manque.`, pre: '', answer: x.a, accept: [x.a, show(x.a)] });
  const order = level === 'bleu' ? PAIR[x.a] : FORMS;
  const labels = {}; order.forEach(f => { labels[f] = show(f); });
  return Object.assign(mc(`${sentence}Quel mot manque ?`, x.a, [], { order, labels }), base, { kind: 'choice' });
}

/* ---------- Géant des Verbes ---------- */
const S1_VERBS = ['faire', 'aller', 'dire', 'venir', 'prendre', 'voir', 'vouloir', 'pouvoir'];
const ALL_VERBS = Object.keys(VERBS);
const PRON = [['je'], ['tu'], ['il', 'elle', 'on'], ['nous'], ['vous'], ['ils', 'elles']];
const pronFor = (v, p) => p === 0 && /^[aeiouéèêh]/i.test(VERBS[v].f[0]) ? "j'" : pick(PRON[p]);

function verbQ(v, p, level, sent) {
  const ans = VERBS[v].f[p], near = VERBS[v].near[p];
  const base = { key: `v:${v}:${p}`, verb: v, person: p, explain: conjTable(v, p), right: ans };
  let prompt;
  if (sent) prompt = `<div class="sentence">${sent.s.replace('▢', '<span class="blank">▢</span>')}</div>Verbe <b class="verb">${v}</b> au présent :`;
  else { const pr = pronFor(v, p); prompt = `Conjugue <b class="verb">${v}</b> au présent :<div class="big">${pr}${pr.endsWith("'") ? '' : ' '}▢</div>`; }
  if (level === 'type') return Object.assign(base, { kind: 'type', prompt, pre: '', answer: ans });
  return Object.assign(mc(prompt, ans, near), base, { kind: 'choice' });
}

/* ---------- Course du Renard ---------- */
const FACT_KEYS = []; for (let a = 2; a <= 10; a++) for (let b = a; b <= 10; b++) FACT_KEYS.push(`f:${a}×${b}`);
function factFromKey(k) {
  const [x, y] = k.slice(2).split('×').map(Number), [a, b] = Math.random() < 0.5 ? [x, y] : [y, x];
  return { kind: 'keypad', key: k, a, b, c: a * b, answer: String(a * b), right: `${a} × ${b} = ${a * b}`, explain: `${a} × ${b} = <b>${a * b}</b>` };
}
function factQ() {
  const st = (typeof S !== 'undefined' && S.facts) || {};
  const all = [];
  for (let a = 2; a <= 10; a++) for (let b = a; b <= 10; b++) {
    const f = st[a + '×' + b] || { n: 0, wrong: 0, slow: 0 };
    all.push({ a, b, w: 1 + f.wrong * 3 + f.slow });
  }
  let r = Math.random() * all.reduce((s, x) => s + x.w, 0), f = all[0];
  for (const x of all) { r -= x.w; if (r <= 0) { f = x; break; } }
  const [a, b] = Math.random() < 0.5 ? [f.a, f.b] : [f.b, f.a];
  return { kind: 'keypad', key: `f:${Math.min(a, b)}×${Math.max(a, b)}`, a, b, c: a * b, answer: String(a * b), right: `${a} × ${b} = ${a * b}`, explain: `${a} × ${b} = <b>${a * b}</b>` };
}

/* ---------- Le Vortex : divisions exactes ----------
   De chaque fait a × b des tables 2 à 10, les deux divisions c ÷ a et c ÷ b (une seule si a = b).
   Clé d:<c>÷<diviseur> ; la forme « 7 × ? = 56 » a la même clé (c'est le même fait). */
const DIV_KEYS = []; for (let a = 2; a <= 10; a++) for (let b = a; b <= 10; b++) { DIV_KEYS.push(`d:${a * b}÷${a}`); if (a !== b) DIV_KEYS.push(`d:${a * b}÷${b}`); }
const divParts = k => k.slice(2).split('÷').map(Number);
const divKeysFor = id => DIV_KEYS.filter(k => RUNS[id].divisors.includes(divParts(k)[1]));
/* confirm : la réponse ne compte qu'au ✓ (sinon on essaierait les chiffres un par un) */
function divFromKey(k, gap) {
  const [c, d] = divParts(k), q = c / d;
  return {
    kind: 'keypad', key: k, div: true, confirm: true, gap: !!gap, c, d, answer: String(q), right: `${c} ÷ ${d} = ${q}`,
    show: gap ? `${d} × <span class="ans" id="ans">?</span> = ${c}` : `${c} ÷ ${d} = <span class="ans" id="ans">?</span>`,
    explain: `${c} ÷ ${d} = <b>${q}</b>, car ${d} × ${q} = ${c}`
  };
}

/* Une touche du pavé : renvoie la saisie et le résultat (null = on attend).
   Les tables : juste dès que c'est tapé, ✓ avec autre chose = faux. Les divisions (confirm) : seulement au ✓. */
function keypadStep(q, input, k) {
  if (k === 'back') return { input: input.slice(0, -1), result: null };
  if (k === 'ok') return { input, result: input ? !!q.confirm && input === q.answer : null };
  if (input.length < 3) input += k;
  return { input, result: !q.confirm && input === q.answer ? true : null };
}

/* ---------- Le paquet de questions d'une course ---------- */
/* Une course pioche dans un paquet ; une question ratée revient 3 questions plus tard. */
/* ---------- Tirage sans répétition (pistes et renard) ----------
   Chaque réserve (« sac », gardée dans la sauvegarde) contient ce qui n'a pas encore été montré
   dans le tour en cours : une question ne revient qu'une fois toutes les autres de sa réserve montrées.
   Exception, une question ratée : elle revient dans la même course (deck.again), puis en tête
   de la course suivante, jusqu'à deux bonnes réponses (due = 2, -1 par bonne réponse). */
const MEM = { bags: {}, due: {}, recent: [] };
const store = () => { const o = typeof S !== 'undefined' ? S : MEM; o.bags = o.bags || {}; o.due = o.due || {}; o.recent = o.recent || []; return o; };
const recentSet = () => new Set(store().recent);
/* Les n premières de la réserve, sans celles de exclude ; la réserve se remplit d'un nouveau tour mélangé si besoin */
function peek(name, all, n, exclude) {
  const st = store(), pool = new Set(all), out = [];
  let bag = (st.bags[name] || []).filter(k => pool.has(k));
  const take = () => { for (const k of bag) { if (out.length >= n) break; if (!exclude.has(k) && !out.includes(k)) out.push(k); } };
  take();
  if (out.length < n) {
    // nouveau tour : ce qui vient d'être montré passe en fin de tour
    const inBag = new Set(bag), rec = recentSet(), fresh = shuffle(all.filter(k => !inBag.has(k) && !rec.has(k)));
    bag = bag.concat(fresh, store().recent.filter(k => pool.has(k) && !inBag.has(k))); take();   // les plus anciennes d'abord
  }
  st.bags[name] = bag;
  return out;
}
/* Montrée : elle sort de toutes les réserves (un mot vu en bleue ne revient pas tout de suite en rouge) */
function noteSeen(q) {
  const st = store(), ks = [q.key, q.bagKey].filter(Boolean);
  for (const n in st.bags) st.bags[n] = st.bags[n].filter(k => !ks.includes(k));
  st.recent = st.recent.filter(k => !ks.includes(k)).concat(ks).slice(-150);
}
function noteResult(q, ok) {
  const d = store().due;
  if (!ok) d[q.key] = 2;
  else if (d[q.key]) { d[q.key]--; if (!d[q.key]) delete d[q.key]; }
}
const dueKeys = (ok, exclude, max) => Object.keys(store().due).filter(k => ok(k) && !exclude.has(k)).slice(0, max);
/* Les ratées en tête : mélangées avec les deux questions suivantes, avant tout le reste */
const upFront = (pri, rest) => shuffle(pri.concat(rest.slice(0, 2))).concat(rest.slice(2));

function makeDeck(id) {
  const R = RUNS[id], used = new Set();
  const keep = qs => { qs.forEach(q => used.add(q.key)); return qs; };
  let build;
  if (R.course === 'renard') build = () => {
    const pri = dueKeys(k => k.startsWith('f:'), used, 6);
    const rest = peek('renard', FACT_KEYS, 20 - pri.length, new Set([...used, ...pri]));
    return keep(upFront(pri.map(factFromKey), rest.map(factFromKey)));
  };
  else if (R.course === 'slalom') build = () => {
    const pool = R.level === 'bleu' ? ALL_WORDS.filter(w => w.s === 1) : R.level === 'rouge' ? ALL_WORDS.filter(w => w.s <= 2) : ALL_WORDS;
    const wkeys = pool.map(w => 'w:' + w.id), inPool = new Set(wkeys), gkeys = S2DATA.gates.map(g => 'g:' + g.id);
    const lvl = R.level === 'noir' ? 'type' : R.level;
    const wq = k => wordQ(wordById(k.slice(2)), R.level), gq = k => gateQ(S2DATA.gates.find(g => g.id === k.slice(2)), lvl);
    const wp = dueKeys(k => inPool.has(k), used, 5), gp = dueKeys(k => k.startsWith('g:'), used, 4);
    const ws = upFront(wp.map(wq), peek('w:' + R.level, wkeys, 14 - wp.length, new Set([...used, ...wp])).map(wq));
    // portes : une toutes les deux questions de mots, mais les portes ratées passent après chaque mot jusqu'à épuisement
    const gs = shuffle(gp).map(gq).map(q => Object.assign(q, { pri: true })).concat(peek('gates', gkeys, 7 - gp.length, new Set([...used, ...gp])).map(gq)), out = [];
    ws.forEach((q, i) => { out.push(q); if (gs.length && (gs[0].pri || i % 2 === 1)) out.push(gs.shift()); });
    out.push(...gs);
    return keep(out);
  };
  else if (R.course === 'geant') build = () => {
    const verbs = R.level === 'bleu' ? S1_VERBS : ALL_VERBS, lvl = R.level === 'noir' ? 'type' : R.level;
    const vkeys = []; verbs.forEach(v => { for (let p = 0; p < 6; p++) vkeys.push(`v:${v}:${p}`); });
    const inPool = new Set(vkeys), vq = k => { const [, v, p] = k.split(':'); return verbQ(v, +p, lvl); };
    const pri = dueKeys(k => inPool.has(k), used, 6), taken = new Set([...used, ...pri]);
    let sents = [];
    if (R.level !== 'bleu') {
      const skey = i => `v:${VSENT[i].v}:${VSENT[i].p}`;
      const rec = recentSet(), ex = new Set(VSENT.map((x, i) => taken.has(skey(i)) || rec.has(skey(i)) ? 's:' + i : null).filter(Boolean));
      // deux phrases du même verbe à la même personne ne vont pas dans la même course
      const picked = []; for (const k of peek('vsent', VSENT.map((x, i) => 's:' + i), 20, ex)) { const vk = skey(+k.slice(2)); if (!taken.has(vk) && picked.length < 10) { picked.push(k); taken.add(vk); } }
      sents = picked.map(k => { const i = +k.slice(2); return Object.assign(verbQ(VSENT[i].v, VSENT[i].p, lvl, VSENT[i]), { bagKey: k }); });
    }
    const plain = peek('v:' + (R.level === 'bleu' ? 'bleu' : 'all'), vkeys, 20 - sents.length - pri.length, taken).map(vq);
    const mixed = []; const pq = shuffle(plain);
    for (let i = 0; i < 20 && (sents.length || pq.length); i++) mixed.push(i % 2 === 0 && sents.length ? sents.shift() : pq.length ? pq.shift() : sents.shift());
    return keep(upFront(pri.map(vq), mixed));
  };
  else if (R.course === 'ours') build = () => {
    // les 6 premières : ses ratées dues, puis ses faits les plus ratés ou lents (S.divs) ; le reste au tirage sans répétition
    const keys = divKeysFor(id), inPool = new Set(keys), stats = (typeof S !== 'undefined' && S.divs) || {};
    const pri = dueKeys(k => inPool.has(k), used, 6);
    const score = k => { const f = stats[k.slice(2)]; return f ? f.wrong * 3 + f.slow : 0; };
    const weak = keys.filter(k => !used.has(k) && !pri.includes(k) && score(k) > 0).sort((a, b) => score(b) - score(a)).slice(0, 6 - pri.length);
    const head = shuffle(pri.concat(weak)), rest = peek('ours', keys, 20 - head.length, new Set([...used, ...head]));
    return keep(head.concat(rest).map((k, i) => divFromKey(k, R.gap && i % 2 === 1)));
  };
  else if (R.course === 'horspiste') build = () => horsPisteKeys(store(), isoDay(new Date())).map(hpQuestion);
  else build = () => errorsDeck();
  const deck = { queue: build(), build };
  deck.next = () => { if (!deck.queue.length) deck.queue = deck.build(); return deck.queue.shift(); };
  deck.again = q => deck.queue.splice(Math.min(3, deck.queue.length), 0, Object.assign({}, q, { again: true, options: q.options && !q.order ? shuffle(q.options) : q.options }));
  if (R.fixed) deck.again = () => {};   // hors-piste : une question ratée ne revient pas dans la même descente
  return deck;
}

/* La piste des erreurs : seulement ses mots, portes et formes ratés, au format de la piste bleue */
function missedKeys() { return Object.entries((typeof S !== 'undefined' && S.miss) || {}).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([k]) => k); }
function questionFromKey(k, level = 'bleu') {
  const [t, a, b] = k.split(':');
  if (t === 'w') { const w = wordById(a); return w && wordQ(w, level); }
  if (t === 'g') { const x = S2DATA.gates.find(g => g.id === a); return x && gateQ(x, level); }
  if (t === 'v') return VERBS[a] && verbQ(a, +b, level);
  if (t === 'p') { const x = phraseById(a); return x && x.targets[+b] ? phraseTargetQ(x, +b, level === 'type' ? 'type' : 'bleu') : null; }
  return null;   // f: (tables) et d: (divisions) ne vont pas sur la piste des erreurs
}
function errorsDeck() {
  const qs = shuffle(missedKeys().map(k => questionFromKey(k)).filter(Boolean));
  if (qs.length >= 8) return qs;
  // pas encore assez d'erreurs : on complète avec la piste bleue
  return qs.concat(shuffle(ALL_WORDS.filter(w => w.s === 1)).slice(0, 8 - qs.length).map(w => wordQ(w, 'bleu')));
}

/* ---------- Une cible de dictée de phrase, seule : la phrase avec ce mot en blanc ---------- */
function phraseById(id) { return S2DATA.phrases.find(p => p.id === id); }
/* Ce qui est avant et après la cible i, les autres cibles remplies : avant + cible + après = la phrase lue */
function phraseBlank(x, i) {
  const fill = s => s.replace(/\{(\d+)\}/g, (_, j) => x.targets[+j].a), [before, after] = x.text.split(`{${i}}`);
  return { before: fill(before), after: fill(after) };
}
function phraseTargetQ(x, i, level) {
  const t = x.targets[i], b = phraseBlank(x, i);
  const sentence = `<div class="sentence">${b.before}<span class="blank">▢</span>${b.after}</div>`;
  const base = { key: `p:${x.id}:${i}`, audio: x.id, say: x.say, explain: `<b>${t.a}</b> — ${t.e}`, right: t.a };
  if (level === 'type') return Object.assign(base, { kind: 'type', prompt: `${sentence}Écoute la phrase, puis écris le mot qui manque.`, pre: '', answer: t.a });
  return Object.assign(mc(`${sentence}Écoute la phrase. Quel mot manque ?`, t.a, t.o), base, { kind: 'choice' });
}

/* ---------- Le Hors-piste : ses erreurs, à taper, 20 portes ----------
   Une erreur est guérie quand elle a été tapée juste au hors-piste deux jours différents
   (S.hpOk[clé] = liste des jours) ; un nouveau raté, dans n'importe quel jeu, efface ses jours. */
const HP_N = 20;
const hpCured = (S, k) => ((S.hpOk || {})[k] || []).length >= 2;
/* Un raté, dans n'importe quel jeu */
function noteMiss(S, k) { S.miss[k] = (S.miss[k] || 0) + 1; clearCure(S, k); }
function clearCure(S, k) { if (S.hpOk) delete S.hpOk[k]; }
/* Tapée juste au hors-piste ce jour-là ; renvoie true si l'erreur vient d'être guérie */
function hpRight(S, k, day) {
  const d = S.hpOk[k] = S.hpOk[k] || [], before = d.length;
  if (!d.includes(day)) d.push(day);
  const cured = before < 2 && d.length >= 2;
  if (cured && S.miss[k]) S.miss[k] = 0;
  return cured;
}
function hpQuestion(k) {
  const [t, a, b] = k.split(':');
  if (t === 'w') { const w = wordById(a); return w ? wordQ(w, 'noir') : null; }
  if (t === 'g') { const x = S2DATA.gates.find(g => g.id === a); return x ? gateQ(x, 'type') : null; }
  if (t === 'v') return VERBS[a] && VERBS[a].f[+b] ? verbQ(a, +b, 'type') : null;
  if (t === 'p') { const x = phraseById(a); return x && x.targets[+b] ? phraseTargetQ(x, +b, 'type') : null; }
  return null;
}
const hpValid = k => { const [t, a, b] = k.split(':'); return t === 'w' ? !!wordById(a) : t === 'g' ? !!S2DATA.gates.find(g => g.id === a) : t === 'v' ? !!(VERBS[a] && VERBS[a].f[+b]) : t === 'p' ? !!(phraseById(a) && phraseById(a).targets[+b]) : false; };
/* Ses erreurs encore à guérir, avec le nombre de ratés de chacune */
function hpPool(S) {
  const n = {};
  for (const [k, c] of Object.entries(S.miss || {})) if (c > 0 && hpValid(k)) n[k] = c;
  for (const [id, x] of Object.entries(S.words || {})) { const k = 'w:' + id; if (x.wrong > 0 && !n[k] && hpValid(k)) n[k] = x.wrong; }
  for (const k in n) if (hpCured(S, k)) delete n[k];
  return n;
}
/* Les 20 portes : ses erreurs pas encore tapées juste aujourd'hui (les plus ratées d'abord), puis
   celles déjà tapées juste aujourd'hui, puis des mots ★★★, ★★ et des formes de verbes (jamais vus d'abord) */
function horsPisteKeys(S, today) {
  const pool = hpPool(S), okToday = k => ((S.hpOk || {})[k] || []).includes(today);
  const byCount = ks => shuffle(ks).sort((a, b) => pool[b] - pool[a]);
  const out = byCount(Object.keys(pool).filter(k => !okToday(k))).concat(byCount(Object.keys(pool).filter(okToday))).slice(0, HP_N);
  if (out.length < HP_N) {
    const have = new Set(out), seen = id => ((S.words || {})[id] || {}).seen > 0, rec = new Set(S.recent || []);
    const neverFirst = (ks, was) => { const s = shuffle(ks); return s.filter(k => !was(k)).concat(s.filter(was)); };
    const words = st => neverFirst(ALL_WORDS.filter(w => w.s === st).map(w => 'w:' + w.id), k => seen(k.slice(2)));
    const vkeys = []; ALL_VERBS.forEach(v => { for (let p = 0; p < 6; p++) vkeys.push(`v:${v}:${p}`); });
    for (const k of [...words(3), ...words(2), ...neverFirst(vkeys, k => rec.has(k))]) {
      if (out.length >= HP_N) break;
      if (!have.has(k) && !hpCured(S, k)) { out.push(k); have.add(k); }
    }
  }
  return shuffle(out);
}

/* ---------- Le moteur d'une course ---------- */
function runInit(id) { const R = RUNS[id]; return { id, R, lead: R.start, maxLead: R.start, falls: 0, right: 0, answered: 0, times: [], missed: [], over: null, n: 0 }; }
/* Elle répond : juste = elle avance des secondes entières restantes ; faux ou temps écoulé = chute, -5 */
function runAnswer(st, ok, t) {
  const R = st.R;
  st.n++;
  if (t != null) { st.answered++; st.times.push(t); }
  if (R.fixed) {   // hors-piste : longueur fixe, pas d'avance ; perdue à la chute maxFalls + 1
    if (ok) st.right++; else st.falls++;
    st.over = st.falls > R.maxFalls ? 'lost' : st.n >= R.fixed ? 'won' : null;
    return;
  }
  if (ok) { st.right++; st.lead += Math.max(0, Math.floor(R.limit - t)); }
  else { st.falls++; st.lead -= 5; }
  // longueur minimale (champ min) : avant la question min, l'avance plafonne à l'arrivée et on ne gagne pas
  const early = R.min && st.n < R.min;
  st.capped = !!early && st.lead >= R.finish;
  if (early) st.lead = Math.min(st.lead, R.finish);
  st.maxLead = Math.max(st.maxLead, st.lead);
  if (st.lead >= R.finish && !early) st.over = 'won'; else if (st.lead <= 0) st.over = 'lost';
}
/* Après chaque question, le poursuivant avance de son allure */
function runChase(st) { if (st.over || st.R.fixed) return; st.lead -= st.R.pace; if (st.lead <= 0) st.over = 'lost'; }
const runStars = st => st.R.fixed ? (st.over === 'won' ? (st.falls <= 1 ? 3 : 2) : st.right >= 10 ? 1 : 0)
  : st.over === 'won' ? (st.falls <= 2 ? 3 : 2) : st.maxLead >= st.R.finish / 2 ? 1 : 0;
const median = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

/* Simulation : temps de réponse log-normal autour du temps typique (dispersion 0,34) */
function seeded(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function simulate(id, T, acc, N = 4000, seed = 7) {
  const r = seeded(seed), gauss = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  let won = 0;
  for (let n = 0; n < N; n++) {
    const st = runInit(id);
    for (let q = 0; q < 400 && !st.over; q++) {
      const t = T * Math.exp(0.34 * gauss());
      const ok = r() < acc && t < st.R.limit;
      runAnswer(st, ok, t < st.R.limit ? t : null);
      runChase(st);
    }
    if (st.over === 'won') won++;
  }
  return won / N;
}

/* ---------- Ouvertures, queues, grande surprise ---------- */
const TAIL_RUNS = ['renard1', 'renard2', 'renard3', 'slalom_bleu', 'slalom_rouge', 'slalom_noir', 'geant_bleu', 'geant_rouge', 'geant_noir'];
const BEARS = ['ours1', 'ours2', 'ours3'];   // le Vortex : une constellation par ours battu (S.stars3), pas de queue
const NEEDS = { renard2: 'renard1', renard3: 'renard2', slalom_rouge: 'slalom_bleu', slalom_noir: 'slalom_rouge', geant_rouge: 'geant_bleu', geant_noir: 'geant_rouge', ours1: 'renard3', ours2: 'ours1', ours3: 'ours2' };
const BEAR_NAME = { ours1: 'Flocon', ours2: 'Boréale', ours3: 'Polaris' };
const CONSTELLATION = { ours1: 'la Petite Ourse', ours2: 'la Grande Ourse', ours3: 'l\'Étoile polaire' };
function isOpen(S, id) {
  if (id === 'hors_piste') return !!S.surprise;
  const prev = NEEDS[id]; if (!prev) return true;
  const r = S.runs[prev]; if (!r || !r.wins) return false;
  return id.endsWith('_noir') ? r.minFalls <= 1 : true;
}
const OPENABLE = () => Object.keys(NEEDS).concat('hors_piste');
function lockText(S, id) {
  if (id === 'hors_piste') return 'Hors-piste : descends d\'abord les deux pistes noires avec 3 chutes au plus !';
  const prev = NEEDS[id], r = S.runs[prev];
  if (id.endsWith('_noir')) return `Piste noire : réussis la piste rouge avec 1 chute au plus pour l'ouvrir !${r && r.wins ? ` Ta meilleure piste rouge : ${r.minFalls} chute${r.minFalls > 1 ? 's' : ''}.` : ''}`;
  if (id.startsWith('renard') || prev === 'renard3') return `Bats d'abord le renard ${prev.slice(-1)} !`;
  if (id.startsWith('ours')) return `Échappe d'abord à ${BEAR_NAME[prev]} !`;
  return 'Gagne d\'abord la piste bleue !';
}

/* Enregistre une course : renvoie ce qui vient de se passer (queue, surprise) */
function recordRun(S, st, now = new Date()) {
  const r = S.runs[st.id] || { plays: 0, wins: 0, minFalls: null };
  r.plays++;
  const out = { stars: runStars(st), newTail: false, ninth: false, surprise: false, goldTail: false, constellation: false, allStars3: false };
  S.openRun = null;
  if (st.over === 'won') {
    r.wins++; r.minFalls = r.minFalls == null ? st.falls : Math.min(r.minFalls, st.falls);
    if (TAIL_RUNS.includes(st.id) && !S.tails.includes(st.id)) { S.tails.push(st.id); out.newTail = true; out.ninth = S.tails.length === 9; }
    if (st.id.endsWith('_noir') && st.falls <= 3) S.clean[st.id] = true;
    if (!S.surprise && S.clean.slalom_noir && S.clean.geant_noir) { S.surprise = now.toISOString(); out.surprise = true; }
    // la queue d'or : à part, jamais dans S.tails (les « / 9 » en dépendent)
    if (st.id === 'hors_piste' && !S.goldTail) { S.goldTail = now.toISOString(); out.goldTail = true; }
    if (BEARS.includes(st.id) && !S.stars3.includes(st.id)) { S.stars3.push(st.id); out.constellation = true; out.allStars3 = BEARS.every(b => S.stars3.includes(b)); }
  }
  S.runs[st.id] = r;
  const med = median(st.times);
  S.runLog.push({ d: now.toISOString(), id: st.id, won: st.over === 'won', falls: st.falls, med: med && Math.round(med * 10) / 10, acc: st.n ? Math.round(100 * st.right / st.n) : 0, n: st.n, miss: st.missed.slice(0, 30) });
  if (S.runLog.length > 300) S.runLog = S.runLog.slice(-300);
  return out;
}

/* Statistiques d'une réponse de course : mots (S.words), tables (S.facts, clés f: seulement),
   divisions (S.divs, clés d:, jamais dans S.facts) */
function noteStats(S, q, ok, t, limit) {
  if (q.wordId) { const x = S.words[q.wordId] || { seen: 0, wrong: 0 }; x.seen++; if (!ok) x.wrong++; S.words[q.wordId] = x; }
  if (q.kind !== 'keypad') return;
  const box = q.key.startsWith('f:') ? S.facts : q.key.startsWith('d:') ? (S.divs = S.divs || {}) : null;
  if (!box) return;
  const k = q.key.slice(2), f = box[k] || { n: 0, wrong: 0, slow: 0, t: 0 };
  f.n++; f.t += t || limit; if (!ok) f.wrong++; else if (t >= 5) f.slow++;
  box[k] = f;
}

/* Bonus de victoire : pour les courses de BONUS_ONCE_A_DAY, seulement la première victoire du jour.
   À appeler avant recordRun. */
function winBonus(S, id, now = new Date()) {
  const R = RUNS[id];
  if (!BONUS_ONCE_A_DAY.includes(id)) return R.bonus;
  const day = isoDay(now);
  return S.runLog.some(x => x.id === id && x.won && isoDay(x.d) === day) ? 0 : R.bonus;
}

/* Courses laissées en route : la course en cours est gardée dans S.openRun après chaque réponse ;
   si on la retrouve (on quitte, on lance une autre course, on recharge la page), elle est notée
   « abandonnée » : comptée dans les parties et la justesse, jamais comme victoire ni défaite, sans étoile. */
function saveOpenRun(S, st, start, now = Date.now()) {
  S.openRun = st.over ? null : { d: new Date(start).toISOString(), id: st.id, n: st.n, right: st.right, falls: st.falls, times: st.times.slice(), missed: st.missed.slice(0, 30), sec: Math.round((now - start) / 1000) };
}
const quitNote = o => `abandonnée · ${o.n} question${o.n > 1 ? 's' : ''} · ${o.falls} chute${o.falls > 1 ? 's' : ''}`;
function closeOpenRun(S) {
  const o = S.openRun; S.openRun = null;
  if (!o || !o.n || !RUNS[o.id]) return false;
  const med = median(o.times || []);
  S.runLog.push({ d: o.d, id: o.id, won: false, quit: true, falls: o.falls, med: med && Math.round(med * 10) / 10, acc: Math.round(100 * o.right / o.n), n: o.n, miss: o.missed || [] });
  if (S.runLog.length > 300) S.runLog = S.runLog.slice(-300);
  const r = S.runs[o.id] || { plays: 0, wins: 0, minFalls: null }; r.plays++; S.runs[o.id] = r;
  S.plays[o.id] = (S.plays[o.id] || 0) + 1;
  S.history.push({ d: o.d, g: o.id, s: o.right, n: o.n, st: 0, sec: o.sec || 0, note: quitNote(o), quit: true });
  if (S.history.length > 300) S.history = S.history.slice(-300);
  return true;
}

/* Calibrage : temps médian et justesse par course et par piste, et chance de gagner la noire */
function calibration(S) {
  const out = [];
  for (const course of ['slalom', 'geant', 'renard']) {
    const levels = course === 'renard' ? ['renard1', 'renard2', 'renard3'] : ['bleu', 'rouge', 'noir'].map(l => `${course}_${l}`);
    const rows = levels.map(id => {
      const logs = S.runLog.filter(x => x.id === id);
      const med = median(logs.filter(x => x.med != null).map(x => x.med)), acc = logs.length ? Math.round(logs.reduce((s, x) => s + x.acc, 0) / logs.length) : null;
      return { id, runs: logs.filter(x => !x.quit).length, wins: logs.filter(x => x.won).length, med, acc };   // une course abandonnée compte dans la justesse, pas comme partie gagnée ou perdue
    });
    const last = levels[2], src = rows[2].runs ? rows[2] : rows[1];
    const p = src.med && src.acc != null ? simulate(last, src.med * (src === rows[2] ? 1 : 1.3), src.acc / 100, 1500) : null;
    out.push({ course, rows, last, p, from: src === rows[2] ? 'noire' : 'rouge (temps × 1,3 pour taper)' });
  }
  // le Vortex : par ours, victoires, temps médian, justesse (pas de chance simulée)
  out.push({ course: 'ours', rows: BEARS.map(id => {
    const logs = S.runLog.filter(x => x.id === id);
    return { id, runs: logs.filter(x => !x.quit).length, wins: logs.filter(x => x.won).length, med: median(logs.filter(x => x.med != null).map(x => x.med)), acc: logs.length ? Math.round(logs.reduce((s, x) => s + x.acc, 0) / logs.length) : null };
  }) });
  return out;
}

/* Le hors-piste pour le bilan : descentes, meilleur nombre de chutes, erreurs encore à guérir, erreurs guéries */
function hpSummary(S) {
  const logs = S.runLog.filter(x => x.id === 'hors_piste' && !x.quit);
  return { descents: logs.length, wins: logs.filter(x => x.won).length, bestFalls: logs.length ? Math.min(...logs.map(x => x.falls)) : null,
    pool: Object.keys(hpPool(S)).length, cured: Object.keys(S.hpOk || {}).filter(k => hpCured(S, k)).length };
}

/* ---------- Dictées de phrases ---------- */
function phraseQ(x) {
  return {
    type: 'phrase', key: 'p:' + x.id, pid: x.id, audio: x.id, say: x.say, weight: x.targets.length,
    text: x.text, targets: x.targets.map(t => ({ a: t.a, e: t.e, options: shuffle([t.a, ...t.o]) })),
    prompt: 'Écoute la phrase, puis choisis la bonne orthographe de chaque mot en couleur.'
  };
}
const makePhrases = game => () => shuffle(S2DATA.phrases.filter(p => p.game === game)).map(phraseQ);
const rebuild = x => x.text.replace(/\{(\d+)\}/g, (_, i) => x.targets[+i].a);

/* ---------- Exercices comme en saison 1 ---------- */
const EXO_ORDER = { gj: ['g', 'ge', 'j'], onom: ['on', 'om'] };
const makeExo = key => () => sample(EXOS[key], 12).map(x => mc(x.q, x.a, x.o, { explain: x.e, order: EXO_ORDER[key] }));

/* ---------- Catalogue de la saison 2 ---------- */
WORLDS.push(
  { id: 'station', season: 2, name: 'La Station des Neiges', emoji: '⛷️', color: '#3a8dde', story: 'Monsieur Chamois t\'attend en haut des pistes. Attention à l\'avalanche !' },
  { id: 'foret2', season: 2, name: 'La Forêt d\'hiver', emoji: '🦊', color: '#2f9e6b', story: 'Goupil le renard poursuit Pirouette entre les sapins. Calcule vite !' },
  { id: 'echo2', season: 2, name: 'La Grotte de l\'Écho gelée', emoji: '🧊', color: '#7a5cf0', story: 'L\'écho murmure des phrases de Sans famille. Écoute bien !' },
  { id: 'jardin2', season: 2, name: 'Le Jardin sous la neige', emoji: '❄️', color: '#d9558f', story: 'Qui se cache derrière les pronoms ? Et Rémi qui raconte au « je »…' },
  { id: 'grimoire2', season: 2, name: 'Le Grimoire d\'hiver', emoji: '📜', color: '#e07a1f', story: 'Les expressions de Rémi et les devinettes de Monsieur Chamois.' },
  { id: 'vortex', season: 2, name: 'Le Vortex intersidéral', emoji: '🌀', color: '#3b2fb5', story: 'Un trou d\'étoiles s\'est ouvert au-dessus de la piste. Les ours polaires de la Grande Ourse y patinent… et ils ont faim de queues étoilées !' }
);
WORLDS.forEach(w => { w.season = w.season || 1; });

const RUN_GAMES = [
  { id: 'slalom_bleu', world: 'station', emoji: '🔵', title: 'Slalom des Mots · piste bleue', desc: 'Écoute et choisis le mot bien écrit. Et les portes c\'est / s\'est…' },
  { id: 'slalom_rouge', world: 'station', emoji: '🔴', title: 'Slalom des Mots · piste rouge', desc: 'Trouve les lettres qui manquent.' },
  { id: 'slalom_noir', world: 'station', emoji: '⚫', title: 'Slalom des Mots · piste noire', desc: 'Écris le mot en entier !' },
  { id: 'geant_bleu', world: 'station', emoji: '🔵', title: 'Géant des Verbes · piste bleue', desc: 'Les 8 verbes de la saison 1 au présent.' },
  { id: 'geant_rouge', world: 'station', emoji: '🔴', title: 'Géant des Verbes · piste rouge', desc: '12 verbes, des formes qui se ressemblent.' },
  { id: 'geant_noir', world: 'station', emoji: '⚫', title: 'Géant des Verbes · piste noire', desc: 'Écris la forme du verbe.' },
  { id: 'erreurs', world: 'station', emoji: '🎯', title: 'La piste des erreurs', desc: 'Seulement les mots, portes et verbes que tu as ratés.' },
  { id: 'hors_piste', world: 'station', emoji: '🏔️', title: 'Hors-piste · la neige vierge', desc: 'Tes erreurs les plus coriaces. 20 portes, 3 chutes au plus !' },
  { id: 'renard1', world: 'foret2', emoji: '🦊', title: 'Course du Renard 1', desc: 'Goupil trotte. 50 pas d\'avance et il abandonne !' },
  { id: 'renard2', world: 'foret2', emoji: '🦊', title: 'Course du Renard 2', desc: 'Goupil court plus vite.' },
  { id: 'renard3', world: 'foret2', emoji: '🦊', title: 'Course du Renard 3', desc: 'Goupil galope ! Vise moins de 5 secondes.' },
  { id: 'ours1', world: 'vortex', emoji: '✨', title: 'Flocon, l\'ourson de la Petite Ourse', desc: 'Divisions par 2, 3, 4, 5 et 10. Valide avec ✓ !' },
  { id: 'ours2', world: 'vortex', emoji: '🌌', title: 'Boréale, la Grande Ourse', desc: 'Toutes les divisions des tables de 2 à 10.' },
  { id: 'ours3', world: 'vortex', emoji: '⭐', title: 'Polaris, le géant de l\'Étoile polaire', desc: 'Les divisions, et une fois sur deux : 7 × ? = 56.' }
].map(g => Object.assign(g, { season: 2, run: true }));

GAMES.forEach(g => { g.season = 1; });
GAMES.push(...RUN_GAMES,
  { id: 'd6a', world: 'echo2', emoji: '🐕', title: 'Dictée Texte 6 ★', desc: 'Par monts et par vaux : 2 mots par phrase.', make: makePhrases('d6a'), season: 2 },
  { id: 'd6b', world: 'echo2', emoji: '🐒', title: 'Dictée Texte 6 ★★', desc: '3 mots par phrase, et Rémi qui dit « je ».', make: makePhrases('d6b'), season: 2 },
  { id: 'd7', world: 'echo2', emoji: '👢', title: 'Dictée Texte 7 ★★', desc: 'Le géant aux bottes de sept lieues.', make: makePhrases('d7'), season: 2 },
  { id: 'd3', world: 'echo2', emoji: '🌟', title: 'Dictée ★★★', desc: 'Les Textes 6 et 7 en entier : 4 mots par phrase.', make: makePhrases('d3'), season: 2 },
  { id: 'gj', world: 'echo2', emoji: '🐵', title: 'g, ge ou j ?', desc: 'Un singe, un jour, nous voyageons.', make: makeExo('gj'), season: 2 },
  { id: 'onom', world: 'echo2', emoji: '🚒', title: 'on ou om ?', desc: 'm devant p et b : un pompier.', make: makeExo('onom'), season: 2 },
  { id: 'pronoms', world: 'jardin2', emoji: '🕵️', title: 'Qui se cache derrière ?', desc: 'Lui, ce dernier, celui-ci, eux : qui est-ce ?', make: makeExo('pronoms'), season: 2 },
  { id: 'jenous', world: 'jardin2', emoji: '🗣️', title: 'Je ou nous ?', desc: 'Rémi raconte : il va → nous allons.', make: makeExo('jenous'), season: 2 },
  { id: 'expr', world: 'grimoire2', emoji: '🎭', title: 'Les expressions de Rémi', desc: 'Faire la sourde oreille, par monts et par vaux…', make: makeExo('expr'), season: 2 },
  { id: 'devin', world: 'grimoire2', emoji: '❓', title: 'Les devinettes', desc: 'Qui suis-je ?', make: makeExo('devin'), season: 2 }
);

/* Missions : lundi, mardi, jeudi, vendredi (pas de mission le mercredi) */
const S2_DAYS = [
  { id: 'lun', label: 'Lundi', date: '2026-12-14', games: ['renard1', 'slalom_bleu', 'geant_bleu', 'd6a', 'pronoms', 'gj', 'chasse'] },
  { id: 'mar', label: 'Mardi', date: '2026-12-15', games: ['renard2', 'slalom_rouge', 'geant_rouge', 'd6b', 'jenous', 'onom', 'angles'] },
  // jeudi et vendredi refaits le 15/12 (le renard et les noires peuvent déjà être gagnés) ; tout le reste reste ouvert.
  // hors_piste les deux jours exprès : une erreur ne guérit qu'un deuxième jour.
  { id: 'jeu', label: 'Jeudi', date: '2026-12-17', games: ['ours1', 'ours2', 'hors_piste', 'd7', 'expr', 'polygones'] },
  { id: 'ven', label: 'Vendredi', date: '2026-12-18', games: ['ours3', 'hors_piste', 'd3', 'devin', 'cercle'] }
];
