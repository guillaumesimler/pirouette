/* ============================================================
   Générateurs de questions — chaque jeu fabrique une partie neuve
   ============================================================ */

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const rad = d => d * Math.PI / 180;

/* Question à choix multiple. order = ordre fixe des options (sinon mélange). */
function mc(prompt, answer, wrongs, extra = {}) {
  const uniq = [...new Set(wrongs.filter(w => w !== answer))];
  const options = extra.order ? extra.order : shuffle([answer, ...shuffle(uniq).slice(0, 3)]);
  return Object.assign({ type: 'choice', prompt, answer, options }, extra);
}
const hat = s => `<span class="hat">${s}</span>`;

/* ---------- Forêt des Nombres ---------- */

const RULES = {
  2: "Les multiples de 2 se terminent par 0, 2, 4, 6 ou 8.",
  5: "Les multiples de 5 se terminent par 0 ou 5.",
  10: "Les multiples de 10 se terminent par 0.",
  3: "Les multiples de 3 sont dans la table de 3 : 3, 6, 9, 12, 15, 18, 21, 24, 27, 30.",
  4: "Les multiples de 4 sont dans la table de 4 : 4, 8, 12, 16, 20, 24, 28, 32, 36, 40.",
  6: "Les multiples de 6 sont dans la table de 6 : 6, 12, 18, 24, 30, 36, 42, 48, 54, 60."
};

function makeChasse() {
  const ds = shuffle([2, 5, 10, 3, 4, pick([2, 5, 10])]);
  return ds.map(d => {
    const max = d === 10 ? 100 : d === 2 ? 40 : d === 5 ? 60 : d * 10;
    const mults = []; for (let k = 1; k * d <= max; k++) mults.push(k * d);
    const nm = rnd(4, 6);
    const chosenM = sample(mults, nm);
    let non = []; for (let n = 1; n <= max; n++) if (n % d) non.push(n);
    let chosenN;
    if (d === 10) { // pièges : des nombres qui se terminent par 5
      const five = sample(non.filter(n => n % 10 === 5), 2);
      chosenN = [...five, ...sample(non.filter(n => !five.includes(n)), 12 - nm - 2)];
    } else chosenN = sample(non, 12 - nm);
    return {
      type: 'grid', d,
      prompt: `Touche tous les <b>multiples de ${d}</b>, puis valide.`,
      numbers: shuffle([...chosenM, ...chosenN]), correct: chosenM,
      explain: RULES[d], answerText: chosenM.slice().sort((a, b) => a - b).join(', ')
    };
  });
}

function explainMult(n, d) {
  const q = Math.floor(n / d), r = n % d;
  if ([2, 5, 10].includes(d)) return `${n} se termine par <b>${n % 10}</b>. ${RULES[d]} Donc ${n} ${r ? "<b>n'est pas</b>" : '<b>est</b>'} un multiple de ${d}.`;
  return `${n} ÷ ${d} = ${q}${r ? ` et il reste <b>${r}</b>` : ', il ne reste <b>rien</b>'}. Donc ${n} ${r ? "<b>n'est pas</b>" : '<b>est</b>'} un multiple de ${d}.`;
}

function makeMultiples() {
  const qs = [];
  for (let i = 0; i < 6; i++) {
    const d = pick([2, 3, 4, 5, 10, 6]); const k = rnd(2, 12);
    const isM = i % 2 === 0 ? Math.random() < 0.7 : Math.random() < 0.3;
    const n = isM ? d * k : d * k + rnd(1, d - 1);
    qs.push(mc(`<b class="num">${n}</b> est-il un multiple de <b class="num">${d}</b> ?`, isM ? 'Oui' : 'Non', ['Oui', 'Non'], { order: ['Oui', 'Non'], explain: explainMult(n, d) }));
  }
  for (let i = 0; i < 4; i++) {
    const d = pick([2, 3, 4, 5, 10]);
    const ks = sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 3);
    const mults = ks.map(k => d * k);
    const non = d * rnd(2, 11) + rnd(1, d - 1);
    qs.push(mc(`Lequel n'est <b>pas</b> un multiple de <b class="num">${d}</b> ?`, String(non), mults.map(String), { explain: explainMult(non, d) }));
  }
  return shuffle(qs);
}

function makeTables() {
  const qs = [];
  for (let i = 0; i < 10; i++) {
    const a = pick([2, 3, 4, 5, 6, 6, 7, 7, 8, 8, 9, 9]), b = rnd(2, 10), c = a * b;
    const w = shuffle([a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, c + 1, c - 1, c + 10, c - 10].filter(x => x > 0 && x !== c));
    qs.push(mc(`<span class="calc">${a} × ${b} = ?</span>`, String(c), [...new Set(w)].map(String), { explain: `${a} × ${b} = <b>${c}</b>. Donc ${c} est un multiple de ${a} et de ${b} !` }));
  }
  return qs;
}

/* Défi chrono : 15 multiplications différentes, tables de 2 à 10 */
function makeChrono() {
  const all = [];
  for (let a = 2; a <= 10; a++) for (let b = 2; b <= 10; b++) all.push({ a, b, c: a * b });
  const seen = new Set(), qs = [];
  for (const f of shuffle(all)) {
    const k = Math.min(f.a, f.b) + 'x' + Math.max(f.a, f.b);
    if (seen.has(k)) continue;
    seen.add(k); qs.push(f);
    if (qs.length === 15) break;
  }
  return qs;
}

/* ---------- Château des Formes ---------- */

const ANGLE_LETTERS = [['B', 'A', 'C'], ['E', 'D', 'F'], ['M', 'O', 'N'], ['R', 'S', 'T'], ['K', 'L', 'J'], ['X', 'Y', 'Z'], ['P', 'Q', 'R']];

function angleSVG(alpha, L) {
  const b = rnd(0, 359), len = 120;
  const pt = (deg, r) => [r * Math.cos(rad(deg)), -r * Math.sin(rad(deg))];
  const C = pt(b, len), B = pt(b + alpha, len);
  const Ce = pt(b, len * 1.18), Be = pt(b + alpha, len * 1.18);
  const xs = [0, Ce[0], Be[0]], ys = [0, Ce[1], Be[1]];
  const minx = Math.min(...xs) - 34, miny = Math.min(...ys) - 34, w = Math.max(...xs) - minx + 34, h = Math.max(...ys) - miny + 34;
  const r = 30, a1 = pt(b, r), a2 = pt(b + alpha, r);
  const cross = ([x, y]) => `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x - 6} ${y + 6}L${x + 6} ${y - 6}" class="cross"/>`;
  const lab = (deg, txt, at) => { const o = pt(deg, 20); return `<text x="${at[0] + o[0]}" y="${at[1] + o[1] + 7}" class="lbl">${txt}</text>`; };
  const nB = b + alpha + 90, nC = b - 90; // étiquettes à l'extérieur
  const s1 = pt(b, 16), s2 = pt(b + alpha, 16), s3 = [s1[0] + s2[0], s1[1] + s2[1]];
  const mark = alpha === 90 ? `<path d="M${s1[0]} ${s1[1]}L${s3[0]} ${s3[1]}L${s2[0]} ${s2[1]}" class="rmark reveal"/>` : '';
  return `<svg viewBox="${minx} ${miny} ${w} ${h}" class="fig">
    <path d="M0 0L${a1[0]} ${a1[1]}A${r} ${r} 0 0 0 ${a2[0]} ${a2[1]}Z" class="wedge"/>${mark}
    <line x1="0" y1="0" x2="${Ce[0]}" y2="${Ce[1]}" class="ray"/><line x1="0" y1="0" x2="${Be[0]}" y2="${Be[1]}" class="ray"/>
    ${cross(B)}${cross(C)}${cross([0, 0])}
    ${lab(nB, L[0], B)}${lab(nC, L[2], C)}${lab(b + alpha / 2 + 180, L[1], [0, 0])}
  </svg>`;
}

function makeAngles() {
  const qs = [];
  const kinds = shuffle(['aigu', 'aigu', 'droit', 'droit', 'obtus', 'obtus']);
  const EX = {
    aigu: "Il est <b>plus petit</b> qu'un angle droit : c'est un angle <b>aigu</b>.",
    droit: "Le coin de l'équerre se superpose aux 2 traits : c'est un angle <b>droit</b>.",
    obtus: "Il est <b>plus grand</b> qu'un angle droit : c'est un angle <b>obtus</b>."
  };
  for (const k of kinds) {
    const L = pick(ANGLE_LETTERS);
    const a = k === 'aigu' ? rnd(20, 65) : k === 'droit' ? 90 : rnd(115, 165);
    qs.push(mc(`L'angle ${hat(L.join(''))} est…`, k, [], {
      order: ['aigu', 'droit', 'obtus'], visual: angleSVG(a, L),
      explain: EX[k] + ' <i>Astuce : pose le coin d\'une feuille sur l\'angle pour comparer !</i>'
    }));
  }
  for (let i = 0; i < 2; i++) {
    const [x, y, z] = pick(ANGLE_LETTERS);
    qs.push(mc('Comment écrit-on cet angle ?', hat(x + y + z), [hat(y + x + z), hat(x + z + y), hat(y + z + x)], {
      visual: angleSVG(rnd(30, 150), [x, y, z]),
      explain: `La lettre du <b>milieu</b> est toujours le sommet : ici <b>${y}</b>. On écrit ${hat(x + y + z)} (ou ${hat(z + y + x)}).`
    }));
  }
  for (let i = 0; i < 2; i++) {
    const [x, y, z] = pick(ANGLE_LETTERS);
    qs.push(mc(`Quel est le <b>sommet</b> de l'angle ${hat(x + y + z)} ?`, y, [x, z], { order: shuffle([x, y, z]), explain: `La lettre du milieu est toujours le sommet de l'angle : <b>${y}</b>.` }));
  }
  return shuffle(qs);
}

const POLY_NAMES = { 3: 'un triangle', 4: 'un quadrilatère', 5: 'un pentagone', 6: 'un hexagone', 8: 'un octogone' };
const POLY_COLORS = ['#ff8c2b', '#3cc47c', '#4a7dff', '#e0559a', '#8a5cf5'];

function polySVG(n) {
  const cx = 120, cy = 90, R = 72, rot = rnd(0, 359), col = pick(POLY_COLORS);
  const pts = [];
  for (let i = 0; i < n; i++) { const a = rad(rot + i * 360 / n), r = R * (0.88 + Math.random() * 0.12); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return `<svg viewBox="20 0 200 180" class="fig"><polygon points="${pts.map(p => p.join(',')).join(' ')}" class="shape" style="stroke:${col}"/>${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${col}"/>`).join('')}</svg>`;
}

function tickMarks(p, q, n) {
  const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy);
  const ux = dx / L, uy = dy / L, nx = -uy, ny = ux; let s = '';
  for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 5; const cx = mx + ux * o, cy = my + uy * o; s += `<line x1="${cx - nx * 7}" y1="${cy - ny * 7}" x2="${cx + nx * 7}" y2="${cy + ny * 7}" class="tick"/>`; }
  return s;
}
function rightMark(v, p1, p2, s = 13) {
  const u = p => { const dx = p[0] - v[0], dy = p[1] - v[1], L = Math.hypot(dx, dy); return [dx / L, dy / L]; };
  const a = u(p1), b = u(p2);
  return `<path d="M${v[0] + a[0] * s} ${v[1] + a[1] * s}L${v[0] + (a[0] + b[0]) * s} ${v[1] + (a[1] + b[1]) * s}L${v[0] + b[0] * s} ${v[1] + b[1] * s}" class="rmark"/>`;
}
function shapeSVG(pts, deco) {
  const col = pick(POLY_COLORS), r = rnd(-25, 25);
  return `<svg viewBox="-10 -10 260 200" class="fig"><g transform="rotate(${r} 120 90)"><polygon points="${pts.map(p => p.join(',')).join(' ')}" class="shape" style="stroke:${col}"/>${deco}</g></svg>`;
}

const SPECIAL = [
  { name: 'un triangle rectangle', g: 'tri', ex: "Le petit carré montre un <b>angle droit</b> : c'est un triangle rectangle.",
    svg: () => { const A = [50, 160], B = [200, 160], C = [50, 30]; return shapeSVG([A, B, C], rightMark(A, B, C)); } },
  { name: 'un triangle isocèle', g: 'tri', ex: "Les petits traits montrent <b>deux côtés de même longueur</b> : c'est un triangle isocèle.",
    svg: () => { const A = [120, 18], B = [70, 165], C = [170, 165]; return shapeSVG([A, B, C], tickMarks(A, B, 1) + tickMarks(A, C, 1)); } },
  { name: 'un triangle équilatéral', g: 'tri', ex: "Les petits traits montrent <b>trois côtés de même longueur</b> : c'est un triangle équilatéral.",
    svg: () => { const A = [45, 155], B = [195, 155], C = [120, 25]; return shapeSVG([A, B, C], tickMarks(A, B, 1) + tickMarks(B, C, 1) + tickMarks(C, A, 1)); } },
  { name: 'un carré', g: 'quad', ex: "4 angles droits <b>et</b> 4 côtés de même longueur : c'est un carré.",
    svg: () => { const A = [60, 30], B = [180, 30], C = [180, 150], D = [60, 150]; return shapeSVG([A, B, C, D], [tickMarks(A, B, 1), tickMarks(B, C, 1), tickMarks(C, D, 1), tickMarks(D, A, 1), rightMark(A, B, D), rightMark(B, C, A), rightMark(C, D, B), rightMark(D, A, C)].join('')); } },
  { name: 'un rectangle', g: 'quad', ex: "4 angles droits, et les côtés opposés ont la même longueur : c'est un rectangle.",
    svg: () => { const A = [25, 50], B = [215, 50], C = [215, 135], D = [25, 135]; return shapeSVG([A, B, C, D], [tickMarks(A, B, 2), tickMarks(C, D, 2), tickMarks(B, C, 1), tickMarks(D, A, 1), rightMark(A, B, D), rightMark(B, C, A), rightMark(C, D, B), rightMark(D, A, C)].join('')); } },
  { name: 'un losange', g: 'quad', ex: "4 côtés de même longueur, mais pas d'angle droit : c'est un losange.",
    svg: () => { const A = [120, 15], B = [205, 90], C = [120, 165], D = [35, 90]; return shapeSVG([A, B, C, D], tickMarks(A, B, 1) + tickMarks(B, C, 1) + tickMarks(C, D, 1) + tickMarks(D, A, 1)); } }
];

const POLY_TEXT = [
  () => mc('Combien de côtés a un <b>pentagone</b> ?', '5', ['4', '6', '8'], { explain: 'Penta = 5 : le pentagone a <b>5 côtés</b>.' }),
  () => mc('Combien de côtés a un <b>hexagone</b> ?', '6', ['5', '8', '4'], { explain: 'Hexa = 6 : l\'hexagone a <b>6 côtés</b>.' }),
  () => mc('Combien de côtés a un <b>octogone</b> ?', '8', ['6', '10', '7'], { explain: 'Octo = 8 : l\'octogone a <b>8 côtés</b>.' }),
  () => mc('Combien de <b>sommets</b> a un quadrilatère ?', '4', ['3', '5', '8'], { explain: 'Un quadrilatère a <b>4 côtés et 4 sommets</b>.' }),
  () => mc('Combien de <b>diagonales</b> a un quadrilatère ?', '2', ['1', '3', '4'], { explain: 'Une diagonale relie 2 sommets <b>opposés</b> : un quadrilatère en a <b>2</b>.' }),
  () => mc('Une <b>diagonale</b> relie…', '2 sommets opposés', ['2 sommets voisins', '2 côtés', 'le centre et un sommet'], { explain: 'Une diagonale est un segment qui relie <b>2 sommets opposés</b> d\'un quadrilatère.' })
];

function makePolygones() {
  const qs = [];
  for (const n of sample([3, 4, 5, 6, 8], 4)) {
    qs.push(mc('Comment s\'appelle ce polygone ? <i>Compte ses côtés !</i>', POLY_NAMES[n], Object.values(POLY_NAMES), { visual: polySVG(n), explain: `Il a <b>${n} côtés</b> : c'est ${POLY_NAMES[n]}.` }));
  }
  for (const sp of sample(SPECIAL, 4)) {
    const others = SPECIAL.filter(o => o.g === sp.g && o !== sp).map(o => o.name);
    const extra = sp.g === 'tri' ? 'un carré' : 'un triangle';
    qs.push(mc('Regarde bien les codages (petits traits, angles droits). Quelle est cette figure ?', sp.name, [...others, extra], { visual: sp.svg(), explain: sp.ex }));
  }
  for (const f of sample(POLY_TEXT, 2)) qs.push(f());
  return shuffle(qs);
}

function circleSVG(opt) {
  const O = [140, 105], R = 80;
  const P = d => [O[0] + R * Math.cos(rad(d)), O[1] - R * Math.sin(rad(d))];
  let s = `<svg viewBox="30 0 220 210" class="fig">`;
  s += opt.disk ? `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" class="disk"/>` : `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" class="circ"/>`;
  if (opt.seg) s += `<line x1="${opt.seg[0][0]}" y1="${opt.seg[0][1]}" x2="${opt.seg[1][0]}" y2="${opt.seg[1][1]}" class="hl"/>`;
  if (opt.showCenter !== false) s += `<path d="M${O[0] - 6} ${O[1] - 6}L${O[0] + 6} ${O[1] + 6}M${O[0] - 6} ${O[1] + 6}L${O[0] + 6} ${O[1] - 6}" class="cross"/>`;
  if (opt.dot) s += `<circle cx="${opt.dot[0]}" cy="${opt.dot[1]}" r="7" class="pulse"/>`;
  (opt.labels || []).forEach(([p, t]) => { s += `<text x="${p[0]}" y="${p[1] + 6}" class="lbl">${t}</text>`; });
  return { svg: s + '</svg>', O, P };
}

function makeCercle() {
  const qs = [];
  const O = [140, 105], R = 80;
  const P = d => [O[0] + R * Math.cos(rad(d)), O[1] - R * Math.sin(rad(d))];
  const Lp = (d, k = 1.25) => [O[0] + R * k * Math.cos(rad(d)), O[1] - R * k * Math.sin(rad(d))];
  const SEGO = ['un rayon', 'un diamètre', "ni l'un ni l'autre"];
  for (const t of shuffle(['rayon', 'diametre', 'corde', pick(['rayon', 'diametre'])])) {
    const c = pick(['O', 'A', 'I']), [m, n] = sample(['M', 'N', 'P', 'E', 'F', 'R'], 2), d = rnd(0, 359);
    let seg, labels = [[[O[0] - 14, O[1] - 12], c]], name, ans, ex;
    if (t === 'rayon') { seg = [O, P(d)]; labels.push([Lp(d), m]); name = c + m; ans = 'un rayon'; ex = `[${c}${m}] joint le <b>centre</b> ${c} et un point du cercle : c'est un <b>rayon</b>.`; }
    else if (t === 'diametre') { seg = [P(d), P(d + 180)]; labels.push([Lp(d), m], [Lp(d + 180), n]); name = m + n; ans = 'un diamètre'; ex = `[${m}${n}] passe par le <b>centre</b> et joint deux points du cercle : c'est un <b>diamètre</b>.`; }
    else { const d2 = d + rnd(60, 130); seg = [P(d), P(d2)]; labels.push([Lp(d), m], [Lp(d2), n]); name = m + n; ans = "ni l'un ni l'autre"; ex = `[${m}${n}] joint deux points du cercle mais <b>ne passe pas par le centre</b> : ce n'est pas un diamètre. Il ne part pas du centre : ce n'est pas un rayon non plus.`; }
    qs.push(mc(`Le cercle a pour centre <b>${c}</b>. Le segment rose [${name}] est…`, ans, [], { order: SEGO, visual: circleSVG({ seg, labels }).svg, explain: ex }));
  }
  for (let i = 0; i < 3; i++) {
    if (i < 2) {
      const r = rnd(2, 15);
      qs.push(mc(`Le <b>rayon</b> d'un cercle mesure <b>${r} cm</b>. Combien mesure son <b>diamètre</b> ?`, `${2 * r} cm`, [`${r} cm`, `${r + 2} cm`, `${3 * r} cm`, `${r * 4} cm`], { explain: `Le diamètre mesure <b>deux fois</b> le rayon : ${r} + ${r} = <b>${2 * r} cm</b>.` }));
    } else {
      const r = rnd(2, 15), d = 2 * r;
      qs.push(mc(`Le <b>diamètre</b> d'un cercle mesure <b>${d} cm</b>. Combien mesure son <b>rayon</b> ?`, `${r} cm`, [`${d} cm`, `${2 * d} cm`, `${r + 1} cm`, `${r - 1} cm`].filter(x => x !== '0 cm'), { explain: `Le rayon, c'est la <b>moitié</b> du diamètre : ${d} ÷ 2 = <b>${r} cm</b>.` }));
    }
  }
  // point : centre ou point du cercle ?
  const onCircle = Math.random() < 0.5, d = rnd(0, 359), lt = pick(['A', 'K', 'O', 'S']);
  const dot = onCircle ? P(d) : O;
  qs.push(mc(`Le point qui clignote, c'est…`, onCircle ? 'un point du cercle' : 'le centre du cercle', [], {
    order: ['le centre du cercle', 'un point du cercle', 'un diamètre'],
    visual: circleSVG({ dot, showCenter: !onCircle }).svg,
    explain: onCircle ? 'Il est <b>sur</b> le bord : c\'est un point du cercle. Il est à la même distance du centre que tous les autres points du cercle.' : 'Il est au milieu, à la même distance de tous les points du cercle : c\'est le <b>centre</b>.'
  }));
  const disk = Math.random() < 0.5;
  qs.push(mc('Cette figure est…', disk ? 'un disque' : 'un cercle', [], { order: ['un cercle', 'un disque'], visual: circleSVG({ disk, showCenter: true }).svg, explain: 'Le <b>cercle</b>, c\'est seulement le bord. Le <b>disque</b>, c\'est le cercle <b>et son intérieur</b>.' }));
  qs.push(pick([
    () => mc('Le cercle de centre A passe par le point B. Le segment [AB] est…', 'un rayon', ['un diamètre', 'un côté', 'une diagonale'], { explain: '[AB] joint le centre A et un point B du cercle : c\'est un <b>rayon</b>.' }),
    () => mc('Combien un cercle a-t-il de rayons ?', 'une infinité', ['un seul', 'deux', 'quatre'], { explain: 'On peut en tracer autant qu\'on veut : il y en a une <b>infinité</b>, tous de la même longueur.' }),
    () => mc('Tous les rayons d\'un même cercle…', 'ont la même longueur', ['ont des longueurs différentes', 'sont plus longs que le diamètre', 'sont des diamètres'], { explain: 'Tous les rayons d\'un cercle ont la <b>même longueur</b>.' })
  ])());
  return shuffle(qs);
}

/* ---------- Jardin des Mots ---------- */

function conjTable(v, idx) {
  const P = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'];
  return `<table class="conj"><tr><th colspan="2">${v.toUpperCase()}</th></tr>${(VERBS[v] || CONJ[v]).f.map((f, i) => `<tr class="${i === idx ? 'hi' : ''}"><td>${P[i]}</td><td>${f}</td></tr>`).join('')}</table>`;
}

function makeConj() {
  const verbs = Object.keys(CONJ), qs = [];
  const picks = shuffle([...verbs, ...sample(verbs, 2)]);
  for (const v of picks) {
    const i = rnd(0, 5), pron = [['je'], ['tu'], ['il', 'elle', 'on'], ['nous'], ['vous'], ['ils', 'elles']][i];
    const ans = CONJ[v].f[i];
    const pool = shuffle([...sample(CONJ[v].bad, 2), ...shuffle(CONJ[v].f)]).filter(x => x !== ans);
    qs.push(mc(`Conjugue <b class="verb">${v}</b> au présent :<div class="big">${pick(pron)} ▢</div>`, ans, pool, { explain: conjTable(v, i) }));
  }
  return qs;
}

const CC_NAMES = { lieu: 'CC de lieu', temps: 'CC de temps', maniere: 'CC de manière', cause: 'CC de cause' };
const CC_Q = { lieu: 'Où ?', temps: 'Quand ?', maniere: 'Comment ?', cause: 'Pourquoi ?' };

function makeCC() {
  return sample(CC, 10).map(c => {
    const grp = c.s.match(/\[\[(.+?)\]\]/)[1];
    const html = c.s.replace(/\[\[(.+?)\]\]/, '<mark>$1</mark>');
    return mc(`<div class="sentence">${html}</div>Quel complément circonstanciel est surligné ?`, CC_NAMES[c.t], [], {
      order: ['CC de lieu', 'CC de temps', 'CC de manière', 'CC de cause'],
      labels: { 'CC de lieu': 'Lieu · Où ?', 'CC de temps': 'Temps · Quand ?', 'CC de manière': 'Manière · Comment ?', 'CC de cause': 'Cause · Pourquoi ?' },
      explain: `On se demande <b>« ${CC_Q[c.t]} »</b> → « ${grp} » : c'est un <b>${CC_NAMES[c.t]}</b>.`
    });
  });
}

function makeSujet() {
  const qs = sample(SV, 7).map(x => mc(`<div class="sentence">${x.s.replace('▢', '<span class="blank">▢</span>')}</div>Choisis le verbe bien accordé :`, x.a, x.o, { explain: x.e }));
  for (const x of sample(SUJET, 3)) {
    qs.push(mc(`<div class="sentence">${x.s}</div>Quel est le <b>sujet</b> du verbe <b>${x.v}</b> ?`, x.a, x.o, { explain: `Qui est-ce qui ${x.v} ? → C'est <b>${x.a}</b> qui ${x.v}.` }));
  }
  return shuffle(qs);
}

/* ---------- Grotte de l'Écho (dictées) ---------- */

const WORDS = AUDIO_DATA.dictee;

function pickWords(pool, n) {
  const st = (typeof S !== 'undefined' && S.words) || {};
  return pool.map(w => { const x = st[w.id] || { seen: 0, wrong: 0 }; return { w, k: x.wrong * 3 - x.seen + Math.random() * 2.5 }; })
    .sort((a, b) => b.k - a.k).slice(0, n).map(o => o.w);
}

function dicteeQ(w) {
  return mc(w.prompt || 'Écoute bien, puis choisis le mot <b>bien écrit</b>.', w.w, wrongsOf(w), {
    audio: w.id, say: w.say, wordId: w.id, dictee: true,
    explain: `On écrit : <span class="word-big">${w.w}</span>${w.tip ? `<div class="tip">💡 ${w.tip}</div>` : ''}`
  });
}

const makeDictee = (t) => () => shuffle(pickWords(WORDS.filter(w => w.t === t && w.s <= 2), 10)).map(dicteeQ);
const makeDefi = () => shuffle(pickWords(WORDS.filter(w => w.s === 3), 10)).map(dicteeQ);

function makeSons() {
  return sample(SONS, 10).map(x => {
    const w = WORDS.find(w => w.id === x.audio);
    const full = x.gap.replace('▢', x.ans);
    return mc('Écoute le mot. Quelles lettres font le son qui manque ?', x.ans, [], {
      order: ['on', 'en', 'an', 'in'], audio: x.audio, say: w ? w.say : 'un lapin',
      visual: `<div class="gapword">${x.gap.replace('▢', '<span class="gap">?</span>')}</div>`,
      explain: `On écrit : <span class="word-big">${x.gap.replace('▢', `<u>${x.ans}</u>`)}</span>`, full
    });
  });
}

/* ---------- Grimoire ---------- */

const makeQuiz = () => sample(QUIZ, 12).map(x => mc(x.q, x.a, x.o, { explain: x.e }));

/* ---------- Catalogue ---------- */

const WORLDS = [
  { id: 'nombres', name: 'La Forêt des Nombres', emoji: '🌳', color: '#3cc47c', story: 'Les arbres de la forêt cachent des nombres magiques.' },
  { id: 'formes', name: 'Le Château des Formes', emoji: '🏰', color: '#4a7dff', story: 'Le château est construit en angles, en polygones et en cercles.' },
  { id: 'mots', name: 'Le Jardin des Mots', emoji: '🌸', color: '#e0559a', story: 'Dans le jardin, les verbes poussent comme des fleurs.' },
  { id: 'echo', name: "La Grotte de l'Écho", emoji: '🎧', color: '#8a5cf5', story: 'Dans la grotte, l\'écho murmure des mots. Écoute bien !' },
  { id: 'grimoire', name: 'Le Grimoire Magique', emoji: '📖', color: '#ff8c2b', story: 'Le grand livre de Pirouette contient toutes les leçons.' }
];

const GAMES = [
  { id: 'chasse', world: 'nombres', emoji: '🥕', title: 'La chasse aux multiples', desc: 'Trouve tous les multiples cachés.', make: makeChasse },
  { id: 'multiples', world: 'nombres', emoji: '🔍', title: 'Multiple ou pas ?', desc: 'Oui ou non ? Et trouve l\'intrus !', make: makeMultiples },
  { id: 'tables', world: 'nombres', emoji: '✖️', title: 'Les tables magiques', desc: 'Révise tes tables de multiplication.', make: makeTables },
  { id: 'chrono', world: 'nombres', emoji: '⏱️', title: 'Défi chrono des tables', desc: '15 multiplications : vert en moins de 5 s, jaune en moins de 10 s !', make: makeChrono, chrono: true },
  { id: 'angles', world: 'formes', emoji: '📐', title: "L'angle mystère", desc: 'Aigu, droit ou obtus ?', make: makeAngles },
  { id: 'polygones', world: 'formes', emoji: '🔷', title: 'Les polygones', desc: 'Triangle, losange, hexagone…', make: makePolygones },
  { id: 'cercle', world: 'formes', emoji: '⭕', title: 'Le cercle magique', desc: 'Centre, rayon, diamètre, disque.', make: makeCercle },
  { id: 'conj', world: 'mots', emoji: '🌷', title: 'Les verbes irréguliers', desc: 'Faire, aller, dire, venir, prendre, voir, vouloir, pouvoir.', make: makeConj },
  { id: 'cc', world: 'mots', emoji: '🔎', title: 'Les compléments circonstanciels', desc: 'Où ? Quand ? Comment ? Pourquoi ?', make: makeCC },
  { id: 'sujet', world: 'mots', emoji: '🤝', title: 'Le sujet et le verbe', desc: 'Accorde le verbe avec son sujet.', make: makeSujet },
  { id: 'dictee8', world: 'echo', emoji: '🐕', title: 'Dictée — Texte 8', desc: 'Sans famille : les mots à savoir écrire.', make: makeDictee(8) },
  { id: 'dictee9', world: 'echo', emoji: '🐇', title: 'Dictée — Texte 9', desc: 'Histoires naturelles : le chat, le lapin, le bouc.', make: makeDictee(9) },
  { id: 'sons', world: 'echo', emoji: '👂', title: 'Le son on / en / an / in', desc: 'Écoute et trouve les lettres qui manquent.', make: makeSons },
  { id: 'defi', world: 'echo', emoji: '🌟', title: 'Défi ★★★', desc: 'Les mots les plus difficiles (niveau CM2) !', make: makeDefi },
  { id: 'quiz', world: 'grimoire', emoji: '🔮', title: 'Le Grand Quiz', desc: 'Toutes les leçons mélangées.', make: makeQuiz }
];

const MISSIONS = {
  1: ['dictee8', 'chasse', 'chrono', 'angles', 'conj', 'cc'],
  2: ['dictee9', 'sons', 'chrono', 'polygones', 'cercle', 'sujet', 'quiz']
};
