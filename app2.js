/* ============================================================
   Saison 2 — affichage : la Lanex, les courses, les dictées de phrases,
   la grande surprise. Chargé après app.js.
   ============================================================ */

/* ---------- Pirouette la Lanex (SVG) ---------- */
const TAIL_ANGLES = [40, -40, 58, -58, 76, -76, 94, -94, 112];
function tailSVG(angle, k) {
  const dots = [[100, 118, 1.8], [95, 140, 1.4], [104, 100, 1.3], [101, 160, 1.6], [97, 92, 1.1], [106, 128, 1.2]];
  return `<g class="tail" transform="rotate(${angle} 100 196)" style="--k:${k}">
    <path d="M100 196 C86 170 80 128 96 84 C99 76 104 74 106 82 C116 112 118 150 106 182 Z" fill="url(#lxTail)" stroke="#c9b8ff" stroke-width="2.4"/>
    ${dots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${r > 1.5 ? '#ffe9a8' : '#fff'}"/>`).join('')}
  </g>`;
}
/* La queue d'or (hors-piste) : au centre de l'éventail, plus longue, pour dépasser entre les oreilles */
function goldTailSVG() {
  return `<g class="tail gold-tail" transform="translate(100 196) scale(1.5 1.55) translate(-100 -196)" style="--k:9">
    <path d="M100 196 C86 170 80 128 96 84 C99 76 104 74 106 82 C116 112 118 150 106 182 Z" fill="url(#lxGold)" stroke="#fff1b0" stroke-width="1.8"/>
    ${[[101, 96, 1.3], [97, 110, 1], [104, 124, 1.1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}
  </g>`;
}
function lanexSVG(o = {}) {
  const n = o.tails != null ? o.tails : S.tails.length, F = '#2a2433', L = '#4b4060';
  const gold = o.gold != null ? o.gold : !o.bare && o.tails == null && !!S.goldTail;
  const on = id => !o.bare && isOn(id);
  return `<svg viewBox="-45 -5 290 268" class="rabbit lanex" aria-label="Pirouette la Lanex">
  <defs>
    <linearGradient id="lxTail" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2b2050"/><stop offset=".6" stop-color="#5b46a8"/><stop offset="1" stop-color="#a48cf0"/></linearGradient>
    <radialGradient id="lxGem" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#e8d2ff"/><stop offset=".5" stop-color="#a66bf0"/><stop offset="1" stop-color="#5b2aa6"/></radialGradient>
    <radialGradient id="lxEye" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1a1024"/><stop offset=".45" stop-color="#1a1024"/><stop offset=".5" stop-color="#b47cff"/><stop offset="1" stop-color="#6a2fc0"/></radialGradient>
    <linearGradient id="lxGog" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347" stop-opacity=".85"/><stop offset="1" stop-color="#ff5c8a" stop-opacity=".75"/></linearGradient>
    <linearGradient id="lxGold" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b8860b"/><stop offset=".55" stop-color="#ffd34d"/><stop offset="1" stop-color="#fff6c8"/></linearGradient>
    <linearGradient id="lxAur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3ee8a0"/><stop offset=".5" stop-color="#5fd0e8"/><stop offset="1" stop-color="#a66bf0"/></linearGradient>
    <linearGradient id="lxSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ee8a0" stop-opacity="0"/><stop offset=".45" stop-color="#3ee8a0" stop-opacity=".55"/><stop offset="1" stop-color="#a66bf0" stop-opacity="0"/></linearGradient>
  </defs>
  ${!o.bare && fullSet() ? `<g class="aurora"><path d="M-40 150 C10 60 60 120 100 40 C140 -20 190 90 240 30 L240 130 C190 180 140 80 100 140 C60 200 10 120 -40 220 Z" fill="url(#lxSky)"/><path d="M-30 120 C20 50 70 110 100 30 C135 -25 180 70 235 20" stroke="url(#lxAur)" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/></g>` : ''}
  ${on('traineau') ? `<path d="M10 206 Q4 150 30 150 L40 214 Z" fill="#a61e1e" stroke="#ffd34d" stroke-width="3"/>` : ''}
  ${gold ? goldTailSVG() : ''}
  ${TAIL_ANGLES.slice(0, n).map((a, k) => tailSVG(a, k)).join('')}
  ${on('ailes') ? `<g class="acc wings"><ellipse cx="48" cy="160" rx="34" ry="52" transform="rotate(-30 48 160)" fill="#d9f1ff" stroke="#8fd0ff" stroke-width="3" opacity=".9"/><ellipse cx="152" cy="160" rx="34" ry="52" transform="rotate(30 152 160)" fill="#d9f1ff" stroke="#8fd0ff" stroke-width="3" opacity=".9"/></g>` : ''}
  ${on('cape') ? `<g class="acc"><path d="M62 150 Q100 136 138 150 L166 238 Q100 252 34 238 Z" fill="#6b3fc4"/><path d="M62 150 Q100 136 138 150 L140 160 Q100 148 60 160Z" fill="#4e2a99"/><text x="52" y="222" font-size="14" fill="#fff">✦</text><text x="135" y="215" font-size="12" fill="#ffd34d">★</text></g>` : ''}
  <g class="ear ear-l"><g transform="rotate(-12 72 95)"><ellipse cx="72" cy="46" rx="16" ry="50" fill="${F}" stroke="${L}" stroke-width="3"/><ellipse cx="72" cy="52" rx="8" ry="38" fill="#b98b6e"/></g></g>
  <g class="ear ear-r"><g transform="rotate(12 128 95)"><ellipse cx="128" cy="46" rx="16" ry="50" fill="${F}" stroke="${L}" stroke-width="3"/><ellipse cx="128" cy="52" rx="8" ry="38" fill="#b98b6e"/></g></g>
  <ellipse cx="72" cy="236" rx="22" ry="11" fill="${F}" stroke="${L}" stroke-width="3"/><ellipse cx="128" cy="236" rx="22" ry="11" fill="${F}" stroke="${L}" stroke-width="3"/>
  <ellipse cx="100" cy="190" rx="52" ry="48" fill="${F}" stroke="${L}" stroke-width="3"/>
  <ellipse cx="100" cy="198" rx="30" ry="32" fill="#3a3148"/>
  <ellipse cx="74" cy="186" rx="11" ry="14" fill="${F}" stroke="${L}" stroke-width="3"/>
  <ellipse cx="126" cy="186" rx="11" ry="14" fill="${F}" stroke="${L}" stroke-width="3"/>
  ${on('combi') ? `<g class="acc"><ellipse cx="100" cy="190" rx="52" ry="48" fill="#1c2a5e" stroke="#c9d1e8" stroke-width="2.5"/>
    <path d="M100 150 V236 M60 212 Q100 226 140 212" stroke="#c9d1e8" stroke-width="1.8" fill="none" stroke-dasharray="4 3"/>
    <g fill="#fff6c8"><circle cx="114" cy="194" r="1.8"/><circle cx="121" cy="190" r="1.5"/><circle cx="128" cy="195" r="1.6"/><circle cx="131" cy="204" r="1.5"/><circle cx="123" cy="207" r="1.8"/></g>
    <path d="M114 194 L121 190 L128 195 L131 204 L123 207 Z" stroke="#fff6c8" stroke-width=".8" fill="none" opacity=".7"/>
    <ellipse cx="74" cy="186" rx="11" ry="14" fill="#1c2a5e" stroke="#c9d1e8" stroke-width="2.5"/><ellipse cx="126" cy="186" rx="11" ry="14" fill="#1c2a5e" stroke="#c9d1e8" stroke-width="2.5"/></g>` : ''}
  ${on('bottes') ? `<g class="acc"><ellipse cx="72" cy="234" rx="24" ry="13" fill="#d8dde8" stroke="#8d97b0" stroke-width="2.5"/><ellipse cx="128" cy="234" rx="24" ry="13" fill="#d8dde8" stroke="#8d97b0" stroke-width="2.5"/>
    <path d="M50 228 l-14 -8 6 9 -9 1 14 5Z M150 228 l14 -8 -6 9 9 1 -14 5Z" fill="#fff" stroke="#8d97b0" stroke-width="1.5" stroke-linejoin="round"/></g>` : ''}
  ${on('moufles') ? `<g class="acc"><ellipse cx="74" cy="190" rx="14" ry="15" fill="#ff8c2b"/><rect x="61" y="176" width="26" height="7" rx="3" fill="#fff"/><ellipse cx="126" cy="190" rx="14" ry="15" fill="#ff8c2b"/><rect x="113" y="176" width="26" height="7" rx="3" fill="#fff"/></g>` : ''}
  <circle cx="100" cy="112" r="46" fill="${F}" stroke="${L}" stroke-width="3"/>
  <circle cx="72" cy="128" r="8" fill="#7a4fb0" opacity=".35"/><circle cx="128" cy="128" r="8" fill="#7a4fb0" opacity=".35"/>
  <g class="eyes"><circle cx="82" cy="107" r="10" fill="url(#lxEye)"/><circle cx="118" cy="107" r="10" fill="url(#lxEye)"/><circle cx="85" cy="103" r="2.8" fill="#fff"/><circle cx="121" cy="103" r="2.8" fill="#fff"/></g>
  <path d="M94 121 Q100 116 106 121 Q100 129 94 121Z" fill="#14101c"/><circle cx="98.5" cy="120.5" r="1.3" fill="#8d84a0"/>
  <path class="mouth" d="M100 126 Q100 132 93 133 M100 126 Q100 132 107 133" stroke="#8d84a0" fill="none" stroke-width="2.2" stroke-linecap="round"/>
  <g stroke="#9d94b0" stroke-width="1.4" stroke-linecap="round"><line x1="78" y1="122" x2="48" y2="115"/><line x1="78" y1="127" x2="47" y2="129"/><line x1="122" y1="122" x2="152" y2="115"/><line x1="122" y1="127" x2="153" y2="129"/></g>
  <g class="pendant"><path d="M80 150 Q100 166 120 150" stroke="#c9b37a" stroke-width="1.6" fill="none"/><path d="M100 160 C92 170 93 182 100 184 C107 182 108 170 100 160Z" fill="url(#lxGem)" stroke="#e8d2ff" stroke-width="1"/><circle cx="98" cy="172" r="1.2" fill="#fff"/></g>
  ${on('lunettes') ? `<g class="acc"><circle cx="82" cy="107" r="14" fill="rgba(170,215,255,.2)" stroke="#c9a8ff" stroke-width="3.2"/><circle cx="118" cy="107" r="14" fill="rgba(170,215,255,.2)" stroke="#c9a8ff" stroke-width="3.2"/><path d="M96 106 Q100 102 104 106" stroke="#c9a8ff" stroke-width="3" fill="none"/></g>` : ''}
  ${on('skilunettes') ? `<g class="acc"><rect x="54" y="99" width="92" height="8" fill="#222"/><rect x="66" y="93" width="68" height="28" rx="13" fill="url(#lxGog)" stroke="#fff" stroke-width="3"/><path d="M74 100 L84 100" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/></g>` : ''}
  ${on('masque') ? `<g class="acc"><rect x="54" y="99" width="92" height="8" fill="#2a1f78"/><rect x="64" y="92" width="72" height="30" rx="14" fill="url(#lxAur)" fill-opacity=".85" stroke="#e8f6ff" stroke-width="3"/><path d="M72 100 L84 100" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"/></g>` : ''}
  ${on('noeud') ? `<g class="acc"><path d="M100 155 L82 145 L82 165 Z M100 155 L118 145 L118 165Z" fill="#ff5c8a"/><circle cx="100" cy="155" r="5" fill="#d93d6c"/></g>` : ''}
  ${on('echarpe') ? `<g class="acc"><path d="M62 148 Q100 170 138 148 L140 162 Q100 184 60 162Z" fill="#e5484d"/><path d="M70 153 L72 166 M86 159 L87 172 M114 159 L113 172 M130 153 L128 166" stroke="#fff" stroke-width="4"/><path d="M114 166 L124 204 L110 207 L104 170Z" fill="#e5484d"/><path d="M110 200 L124 197" stroke="#fff" stroke-width="3"/></g>` : ''}
  ${on('baguette') ? `<g class="acc wand"><line x1="130" y1="192" x2="170" y2="138" stroke="#e8d2ff" stroke-width="6" stroke-linecap="round"/><path class="twinkle" d="M172 112 l5 13 14 1 -11 9 4 14 -12 -8 -12 8 4 -14 -11 -9 14 -1z" fill="#ffd34d" stroke="#e0a800" stroke-width="1.5"/></g>` : ''}
  ${on('chapeau') ? `<g class="acc"><path d="M66 72 Q86 40 108 6 Q112 2 114 10 Q122 42 134 72 Z" fill="#5b2a9e"/><ellipse cx="100" cy="73" rx="46" ry="10" fill="#47208a"/><path d="M72 64 Q100 56 129 64 L131 70 Q100 62 70 70Z" fill="#ffd34d"/><text x="94" y="48" font-size="14" fill="#ffd34d">★</text></g>` : ''}
  ${on('couronne') ? `<g class="acc"><path d="M70 74 L68 44 L84 58 L100 34 L116 58 L132 44 L130 74 Z" fill="#ffd34d" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="62" r="5" fill="#a66bf0"/></g>` : ''}
  ${on('bonnet') ? `<g class="acc"><path d="M56 90 Q58 46 100 42 Q142 46 144 90 Z" fill="#3a8dde"/><path d="M70 60 L130 60 M64 74 L136 74" stroke="#7fc0ff" stroke-width="4"/><rect x="52" y="82" width="96" height="15" rx="7.5" fill="#fff"/><circle cx="100" cy="38" r="12" fill="#fff"/></g>` : ''}
  ${on('casque') ? `<g class="acc"><path d="M58 94 Q58 52 100 50 Q142 52 142 94 Z" fill="#bfe6ff" stroke="#7fb8e0" stroke-width="2.5"/><path d="M58 94 H142" stroke="#7fb8e0" stroke-width="4" stroke-linecap="round"/><path d="M78 60 Q100 54 122 60" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><text x="70" y="84" font-size="11" fill="#fff">✦</text><text x="112" y="76" font-size="9" fill="#fff">★</text><text x="124" y="88" font-size="8" fill="#fff">✦</text></g>` : ''}
  ${on('batons') ? `<g class="acc"><line x1="70" y1="180" x2="34" y2="252" stroke="#c9d1e8" stroke-width="4" stroke-linecap="round"/><line x1="130" y1="180" x2="166" y2="252" stroke="#c9d1e8" stroke-width="4" stroke-linecap="round"/>
    <path d="M34 252 l-14 -6 M34 252 l-16 2 M166 252 l14 -6 M166 252 l16 2" stroke="#ffe9a8" stroke-width="3" stroke-linecap="round" opacity=".8"/><circle cx="34" cy="252" r="4.5" fill="#ffd34d"/><circle cx="166" cy="252" r="4.5" fill="#ffd34d"/></g>` : ''}
  ${on('skis') ? `<g class="acc"><path d="M24 246 L112 252 Q122 252 120 242" stroke="#e5484d" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M88 252 L176 246 Q186 244 184 236" stroke="#3a8dde" stroke-width="7" fill="none" stroke-linecap="round"/></g>` : ''}
  ${on('luge') ? `<g class="acc"><rect x="38" y="238" width="124" height="12" rx="6" fill="#c07a3a" stroke="#8a4b12" stroke-width="2"/><path d="M34 258 H160 Q176 258 172 240" stroke="#8a4b12" stroke-width="5" fill="none" stroke-linecap="round"/></g>` : ''}
  ${on('traineau') ? `<g class="acc"><path d="M22 220 H178 Q188 220 184 240 L178 252 H30 Z" fill="#c62828" stroke="#ffd34d" stroke-width="3"/><path d="M12 260 H182 Q200 260 194 238" stroke="#ffd34d" stroke-width="5" fill="none" stroke-linecap="round"/><text x="92" y="243" font-size="14" fill="#ffd34d">★</text></g>` : ''}
  ${on('skisetoiles') ? `<g class="acc"><path d="M-6 250 L120 256 Q134 256 132 242" stroke="#6a3fc4" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M70 256 L206 250 Q220 248 218 234" stroke="#6a3fc4" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path class="milky" d="M0 250 L118 255.5 M74 255.5 L204 249.5" stroke="#fff6c8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/></g>` : ''}
</svg>`;
}

/* ---------- Petits outils d'affichage ---------- */
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3200);
}

/* ---------- La révélation : Pirouette est une Lanex ---------- */
function renderReveal() {
  $app.innerHTML = `<section class="reveal">
    <div class="reveal-stage" id="stage"><div class="rabbit-wrap idle" id="rb">${S.lanex ? lanexSVG() : (() => { const l = S.lanex; S.lanex = false; const svg = rabbitSVG(); S.lanex = l; return svg; })()}</div></div>
    <div class="bubble reveal-text" id="rtext">L'hiver est arrivé sur la Forêt des Nombres… Une nuit d'étoiles, Pirouette se réveille <b>changée</b>…</div>
    <button class="btn-main" id="rbtn" onclick="revealStep()">Que se passe-t-il ? ✨</button>
  </section>`;
}
function revealStep() {
  const stage = document.getElementById('stage'), txt = document.getElementById('rtext'), btn = document.getElementById('rbtn');
  if (!stage.dataset.step) {
    stage.dataset.step = 1; sfx.win(); confetti(2);
    stage.innerHTML = `<img src="img/lanex.jpg" alt="Pirouette la Lanex" class="lanex-img" onerror="this.outerHTML=lanexSVG({tails:9, bare:true})">`;
    txt.innerHTML = `<b class="big-reveal">Pirouette découvre qu'elle est une Lanex !</b><br>Son pelage est devenu noir comme la nuit, ses yeux brillent de violet, une goutte d'améthyste pend à son cou. Les Lanex font pousser des <b>queues étoilées</b>, une à chaque grand exploit. Les plus sages en ont <b>neuf</b>.`;
    btn.textContent = 'Et ensuite ? ❄️';
    return;
  }
  if (stage.dataset.step === '1') {
    stage.dataset.step = 2;
    stage.innerHTML = `<div class="rabbit-wrap dance">${lanexSVG({ tails: 0 })}</div>`;
    txt.innerHTML = `Là-haut s'ouvre la <b>Station des Neiges</b>. Monsieur Chamois, le moniteur, garde un grand coffre doré : <b>la Grande Surprise</b>. Il ne l'ouvre que pour l'élève qui descend <b>les deux pistes noires</b> sans presque tomber.<br>Dans la forêt, <b>Goupil</b> le renard voudrait bien attraper les queues étoilées… Chaque course gagnée en fait pousser une !`;
    btn.textContent = 'Découvrir la Station des Neiges ⛷️';
    return;
  }
  S.lanex = true; save(); go('#');
}

/* ---------- Le ciel s'ouvre : joué une fois, à la première ouverture après la mise à jour (S.seenVortex) ---------- */
function renderSky() {
  $app.innerHTML = `<section class="reveal sky-scene">
    <div class="sky-hole"><div class="rabbit-wrap dance">${lanexSVG()}</div></div>
    <div class="bubble reveal-text">${S.surprise ? 'Le coffre de Monsieur Chamois est ouvert, mais la montagne n\'a pas dit son dernier mot.' : 'La montagne a encore des secrets.'}
      Derrière la dernière piste noire commence <b>le Hors-piste</b> : une neige que personne n'a jamais touchée. Les portes y sont faites des erreurs que Pirouette a laissées derrière elle. Celle qui les franchit toutes, ou presque, voit pousser une queue que les vieux livres ne connaissent pas : <b>la queue d'or</b>.<br><br>
      La même nuit, un trou d'étoiles s'ouvre au-dessus de la station : <b>le Vortex intersidéral</b>. Les ours polaires des constellations y patinent : <b>Flocon</b>, l'ourson de la Petite Ourse, <b>Boréale</b>, la Grande Ourse, et <b>Polaris</b>, le géant de l'Étoile polaire. Pour leur échapper, il faut savoir partager : chaque division juste donne de l'avance.<br><br>
      Et dans le Terrier, une malle est tombée du ciel : <b>la Tenue des Étoiles</b>. Six pièces. Les skis sont taillés dans la Voie lactée.</div>
    <div class="result-btns">
      <button class="btn-main" onclick="skySeen('#monde/station')">🏔️ Voir le Hors-piste</button>
      <button class="btn-main alt" onclick="skySeen('#monde/vortex')">🌀 Entrer dans le Vortex</button>
    </div>
  </section>`;
  sfx.win();
}
function skySeen(h) { S.seenVortex = true; save(); go(h); }

/* ---------- La grande surprise ---------- */
function renderSurprise() {
  if (!S.surprise) return go('#terrier');
  $app.innerHTML = `${header("go('#')")}
  <section class="surprise">
    <div class="gold-chest"><div class="lid"></div><div class="box"></div><div class="glow"></div></div>
    <h1 class="surprise-title">LA GRANDE SURPRISE !</h1>
    <p class="surprise-sub">Parles-en à papa !</p>
    <div class="rabbit-wrap dance">${lanexSVG()}</div>
  </section>`;
  sfx.win(); confetti(4); setTimeout(() => confetti(4), 1500);
}

/* ---------- Dictées de phrases ---------- */
const NUM = ['①', '②', '③', '④'];
function phraseHTML(q) {
  const sent = q.text.replace(/\{(\d+)\}/g, (_, i) => `<span class="slot" id="slot${i}">${NUM[+i]}</span>`);
  return `<div class="sentence phrase">${sent}</div>
    ${q.targets.map((t, i) => `<div class="prow"><span class="pnum">${NUM[i]}</span>${t.options.map((o, j) => `<button class="pchip" id="c${i}_${j}" onclick="phrasePick(${i},${j})">${o}</button>`).join('')}</div>`).join('')}
    <button class="btn-main" id="pcheck" disabled onclick="phraseCheck()">Vérifier ✨</button>`;
}
function phrasePick(i, j) {
  if (G.locked) return;
  const q = G.qs[G.i]; G.pick[i] = j;
  q.targets[i].options.forEach((_, k) => document.getElementById(`c${i}_${k}`).classList.toggle('sel', k === j));
  const slot = document.getElementById('slot' + i); slot.textContent = q.targets[i].options[j]; slot.classList.add('filled');
  document.getElementById('pcheck').disabled = q.targets.some((_, k) => G.pick[k] == null);
}
function phraseCheck() {
  if (G.locked) return; G.locked = true;
  const q = G.qs[G.i], fb = document.getElementById('fb'), rb = document.getElementById('rb');
  let k = 0;
  q.targets.forEach((t, i) => {
    const ok = t.options[G.pick[i]] === t.a; if (ok) k++;
    if (!ok && !G.retry) noteMiss(S, `p:${q.pid}:${i}`);   // pour la piste des erreurs et le hors-piste (premier passage seulement)
    document.getElementById('slot' + i).classList.add(ok ? 'ok' : 'ko');
    if (!ok) document.getElementById('slot' + i).innerHTML = `<s>${t.options[G.pick[i]]}</s> ${t.a}`;
    t.options.forEach((o, j) => { const b = document.getElementById(`c${i}_${j}`); b.disabled = true; if (o === t.a) b.classList.add('correct'); else if (j === G.pick[i]) b.classList.add('wrong'); });
  });
  document.getElementById('pcheck').remove();
  document.querySelector('.qcard').classList.add('answered');
  if (!G.retry) G.score += k;
  G.earned += k; S.carrots += k;
  const c = document.getElementById('carrots'); if (c) { c.textContent = S.carrots; c.parentElement.classList.add('bump'); }
  const n = q.targets.length;
  if (k === n) {
    sfx.ok(); mood(rb, 'happy'); sparkle();
    fb.className = 'feedback show ok';
    fb.innerHTML = `<div class="fb-title">✨ ${pick(CHEERS)} <span class="plus">+${k} 🥕</span></div><button class="btn-main" onclick="nextQ()">Continuer →</button>`;
    G.timer = setTimeout(nextQ, 1800);
  } else {
    if (!G.retry) G.wrong.push(q);
    sfx.ko(); mood(rb, 'sad');
    fb.className = 'feedback show ko';
    fb.innerHTML = `<div class="fb-title">🐰 ${k ? `${k} sur ${n} ! ` : ''}${pick(OOPS)}${k ? ` <span class="plus">+${k} 🥕</span>` : ''}</div>
      <div class="fb-ex"><ul class="rules">${q.targets.filter((t, i) => t.options[G.pick[i]] !== t.a).map(t => `<li><b>${t.a}</b> — ${t.e}</li>`).join('')}</ul></div>
      <button class="btn-main" onclick="nextQ()">J'ai compris ✨</button>`;
    setTimeout(() => playWord(q.audio, q.say, false), 500);
  }
  setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
  save();
}

/* ---------- Les courses ---------- */
let RUN = null;
const runSec = () => Math.round((Date.now() - RUN.start) / 1000);
function stopRun() { if (RUN) { cancelAnimationFrame(RUN.raf); clearTimeout(RUN.timer); } }

/* Une nouvelle course : celle laissée en route avant est d'abord notée « abandonnée » */
function newRun(id) { if (closeOpenRun(S)) save(); return { id, g: game(id), st: runInit(id), deck: makeDeck(id), start: Date.now(), earned: 0, cured: 0 }; }
function startRun(id) {
  if (!isOpen(S, id)) { toast(lockText(S, id)); return; }
  RUN = newRun(id);
  const target = '#course/' + id;
  if (location.hash === target) showRunQ(); else location.hash = target;
}
function showRunRoute(id) {
  if (!game(id) || !game(id).run) return go('#');
  if (!RUN || RUN.id !== id || RUN.ended) { if (!isOpen(S, id)) { toast(lockText(S, id)); return go('#monde/' + game(id).world); } RUN = newRun(id); }
  showRunQ();
}

/* L'ours polaire du Vortex, en SVG (l'émoji 🐻‍❄️ se coupe en deux sur les vieilles tablettes) */
function bearSVG() {
  return `<svg class="bear" viewBox="0 0 64 52" width="1.25em" height="1em" aria-label="ours polaire">
    <ellipse cx="34" cy="34" rx="22" ry="14" fill="#f4f8ff" stroke="#9fb3d9" stroke-width="2"/>
    <rect x="16" y="40" width="8" height="10" rx="4" fill="#f4f8ff" stroke="#9fb3d9" stroke-width="2"/><rect x="42" y="40" width="8" height="10" rx="4" fill="#f4f8ff" stroke="#9fb3d9" stroke-width="2"/>
    <circle cx="50" cy="22" r="12" fill="#f4f8ff" stroke="#9fb3d9" stroke-width="2"/>
    <circle cx="44" cy="12" r="4" fill="#f4f8ff" stroke="#9fb3d9" stroke-width="2"/><circle cx="56" cy="11" r="4" fill="#f4f8ff" stroke="#9fb3d9" stroke-width="2"/>
    <ellipse cx="57" cy="26" rx="5" ry="4" fill="#e3ebf8"/><circle cx="60" cy="25" r="2.2" fill="#1a1a2e"/>
    <circle cx="51" cy="19" r="1.8" fill="#1a1a2e"/><path d="M55 30 q2 2 4 0" stroke="#1a1a2e" stroke-width="1.4" fill="none"/>
  </svg>`;
}
const leadText = st => st.capped && st.R.min && st.n < st.R.min ? `Avance : <b>${st.lead}</b> · La sortie du vortex s'ouvre à la question ${st.R.min} !` : `Avance : <b>${st.lead}</b> / ${st.R.finish}`;

/* Hors-piste : la coureuse avance d'une porte par question, l'avalanche d'un cran par chute */
const hpRunnerPos = st => 24 + 76 * Math.min(st.n, st.R.fixed) / st.R.fixed;   // on part à 24 % : l'avalanche se voit dès la première porte
const hpAvalPos = st => hpRunnerPos(st) - 6 * (st.R.maxFalls + 1 - Math.min(st.falls, st.R.maxFalls + 1));
const hpGap = st => `Porte <b>${Math.min(st.n + (st.over ? 0 : 1), st.R.fixed)}</b> / ${st.R.fixed} · 🌨️ ${'●'.repeat(Math.min(st.falls, st.R.maxFalls + 1))}${'○'.repeat(Math.max(0, st.R.maxFalls + 1 - st.falls))}`;
function trackHTML() {
  const st = RUN.st, R = st.R;
  if (R.fixed) return `<div class="track ${R.course}">
    <div class="lane"></div><div class="flag">🏁</div>
    <div class="chaser" id="chaser" style="left:${hpAvalPos(st)}%"><span class="aval">🌨️</span></div>
    <div class="runner ${fullSet() ? 'starry' : ''}" id="runner" style="left:${hpRunnerPos(st)}%">${lanexSVG()}</div>
    <div class="lead" id="gap">${hpGap(st)}</div>
  </div>`;
  const p = Math.max(0, Math.min(100, 100 * st.lead / R.finish));
  const ours = R.course === 'ours';
  return `<div class="track ${R.course}">
    ${ours ? '<div class="spiral"></div>' : ''}<div class="lane"></div><div class="flag">${ours ? '🌀' : '🏁'}</div>
    <div class="chaser">${R.course === 'renard' ? '🦊' : ours ? bearSVG() : '<span class="aval">🌨️</span>'}</div>
    <div class="runner ${fullSet() ? 'starry' : ''}" id="runner" style="left:${p}%">${lanexSVG()}</div>
    <div class="lead" id="gap">${leadText(st)}</div>
  </div>`;
}
function moveRunner() {
  const st = RUN.st, el = document.getElementById('runner'); if (!el) return;
  document.getElementById('falls').textContent = st.falls;
  if (st.R.fixed) {
    el.style.left = hpRunnerPos(st) + '%';
    document.getElementById('chaser').style.left = hpAvalPos(st) + '%';
    document.getElementById('gap').innerHTML = hpGap(st);
    return;
  }
  el.style.left = Math.max(0, Math.min(100, 100 * st.lead / st.R.finish)) + '%';
  document.getElementById('gap').innerHTML = leadText(st);
}
function floatTxt(txt, cls) {
  const el = document.getElementById('runner'); if (!el) return;
  const s = document.createElement('span'); s.className = 'float ' + cls; s.textContent = txt; el.appendChild(s); setTimeout(() => s.remove(), 1200);
}

const KB = ['azertyuiop', 'qsdfghjklm', "wxcvbn'-", 'éèêàçœùâîôëï'];
function keyboardHTML() {
  return `<div class="kb">${KB.map(r => `<div class="kb-row">${[...r].map(c => `<button class="kk" onclick="typeKey('${c === "'" ? "\\'" : c}')">${c}</button>`).join('')}</div>`).join('')}
    <div class="kb-row"><button class="kk wide" onclick="typeKey('back')">⌫</button><button class="kk space" onclick="typeKey(' ')">espace</button><button class="kk ok" onclick="typeKey('ok')">Valider ✓</button></div></div>`;
}

function runBody(q) {
  const audio = q.audio ? `<div class="audio-row"><button class="btn-audio" onclick="playWord('${q.audio}', ${JSON.stringify(q.say).replace(/"/g, '&quot;')}, false)">🔊 Écouter</button><button class="btn-audio slow" onclick="playWord('${q.audio}', ${JSON.stringify(q.say).replace(/"/g, '&quot;')}, true)">🐢 Lentement</button></div>` : '';
  if (q.kind === 'keypad') return `<div class="chrono-q">${q.show || `${q.a} × ${q.b} = <span class="ans" id="ans">?</span>`}</div>${q.confirm ? '<div class="hint">Tape ta réponse, puis ✓</div>' : ''}
    <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="key" onclick="runKey('${d}')">${d}</button>`).join('')}
    <button class="key alt" onclick="runKey('back')" aria-label="Effacer">⌫</button><button class="key" onclick="runKey('0')">0</button><button class="key ok" onclick="runKey('ok')" aria-label="Valider">✓</button></div>`;
  if (q.kind === 'type') return `<div class="prompt">${q.prompt}</div>${audio}
    <div class="typed"><span class="pre">${q.pre}</span><span id="typed"></span><span class="caret">|</span></div>${q.hint ? `<div class="hint">(${q.hint})</div>` : ''}${keyboardHTML()}`;
  const label = o => (q.labels && q.labels[o] != null) ? q.labels[o] : o;
  return `<div class="prompt">${q.prompt}</div>${audio}${q.visual ? `<div class="visual">${q.visual}</div>` : ''}
    <div class="options ${q.options.length === 2 || q.options.every(o => String(label(o)).length <= 4) ? 'two' : ''} ${q.words || q.tiles ? 'words' : ''}">${q.options.map((o, i) => `<button class="opt" onclick="runPick(${i})">${label(o)}</button>`).join('')}</div>`;
}

function showRunQ() {
  stopRun();
  const st = RUN.st, R = st.R, g = RUN.g, w = world(g.world);
  const q = RUN.q = RUN.deck.next(); noteSeen(q); RUN.locked = false; RUN.after = false; RUN.input = '';
  $app.innerHTML = `<div class="game run ${R.course}" style="--c:${w.color}">
    <div class="topbar">
      <button class="btn-icon" onclick="quitRun()" aria-label="Quitter">✕</button>
      <div class="run-title">${g.emoji} ${g.title}</div>
      <span class="pill" title="Chutes">💥 <b id="falls">${st.falls}</b></span>
      <span class="pill carrots">🥕 <b id="carrots">${S.carrots}</b></span>
    </div>
    ${trackHTML()}
    <div class="qcard" id="qc">
      <div class="countdown"><div id="cd"></div><span id="cdt"></span></div>
      ${q.again ? '<div class="again">🔁 Elle revient : celle-là, tu la connais maintenant !</div>' : ''}
      ${runBody(q)}
    </div>
    <div class="feedback" id="fb"></div>
  </div>`;
  if (q.audio) setTimeout(() => playWord(q.audio, q.say, false), 250);
  RUN.t0 = performance.now();
  const tick = () => {
    if (!RUN || RUN.locked) return;
    const cd = document.getElementById('cd'); if (!cd) return;
    const left = R.limit - (performance.now() - RUN.t0) / 1000;
    cd.style.width = Math.max(0, 100 * left / R.limit) + '%'; cd.className = left < 3 ? 'low' : left < R.limit / 2 ? 'mid' : '';
    document.getElementById('cdt').textContent = `⏱ ${Math.max(0, Math.floor(left))}`;
    if (left <= 0) return runResult(false, null);
    RUN.raf = requestAnimationFrame(tick);
  };
  tick();
}
const runDt = () => (performance.now() - RUN.t0) / 1000;

function runPick(i) {
  if (!RUN || RUN.locked) return;
  const q = RUN.q, ok = q.options[i] === q.answer, btns = document.querySelectorAll('.run .opt');
  btns[i].classList.add(ok ? 'correct' : 'wrong'); if (!ok) btns[q.options.indexOf(q.answer)].classList.add('correct');
  btns.forEach(b => b.disabled = true);
  runResult(ok, runDt());
}
function runKey(k) {
  if (!RUN || RUN.locked || RUN.q.kind !== 'keypad') return;
  const r = keypadStep(RUN.q, RUN.input, k); RUN.input = r.input;
  if (k !== 'ok') document.getElementById('ans').textContent = RUN.input || '?';
  if (r.result != null) runResult(r.result, runDt());
}
function typeKey(k) {
  if (!RUN || RUN.locked || RUN.q.kind !== 'type') return;
  if (k === 'back') RUN.input = RUN.input.slice(0, -1);
  else if (k === 'ok') {
    if (!RUN.input.trim()) return;
    const q = RUN.q, ok = (q.accept || [q.answer]).map(norm).includes(norm(RUN.input));
    return runResult(ok, runDt());
  } else if (RUN.input.length < 30) RUN.input += k;
  document.getElementById('typed').textContent = RUN.input;
}

function runResult(ok, t) {
  if (!RUN || RUN.locked) return;
  RUN.locked = true; cancelAnimationFrame(RUN.raf);
  const st = RUN.st, q = RUN.q, R = st.R, before = st.lead;
  runAnswer(st, ok, t); noteResult(q, ok);
  if (!ok) st.missed.push(q.right);
  noteStats(S, q, ok, t, R.limit);
  saveOpenRun(S, st, RUN.start);
  const fb = document.getElementById('fb'), qc = document.getElementById('qc'); qc.classList.add('done');
  if (ok) {
    if (RUN.id === 'erreurs' && S.miss[q.key]) S.miss[q.key]--;
    if (R.fixed && hpRight(S, q.key, isoDay(new Date()))) RUN.cured++;
    let c = 0; if (!q.again) { c = R.carrot; S.carrots += c; RUN.earned += c; }
    const el = document.getElementById('carrots'); if (el) { el.textContent = S.carrots; el.parentElement.classList.add('bump'); }
    const gain = R.fixed ? 'Porte franchie !' : `+${st.lead - before} d'avance`;
    sfx.ok(); qc.classList.add('flash-green'); floatTxt(R.fixed ? '✓' : `+${st.lead - before}`, 'up');
    fb.className = 'feedback show ok';
    fb.innerHTML = `<div class="fb-title">⛷️ ${pick(CHEERS)} <span class="plus">${gain}${c ? ` · +${c} 🥕` : ''}</span></div>`;
    save(); moveRunner();
    RUN.timer = setTimeout(runAfter, 750);
  } else {
    noteMiss(S, q.key); RUN.deck.again(q);
    if (q.kind === 'keypad') document.getElementById('ans').innerHTML = `${RUN.input ? `<s>${RUN.input}</s> ` : ''}${q.answer}`;
    if (q.kind === 'type') document.getElementById('typed').innerHTML = RUN.input ? `<s>${RUN.input}</s>` : '';
    sfx.ko(); qc.classList.add('flash-red'); floatTxt(R.fixed ? '🌨️' : '−5', 'down');
    fb.className = 'feedback show ko';
    fb.innerHTML = `<div class="fb-title">💥 Oups ! Pirouette a chuté${t == null ? ' (temps écoulé)' : ''}${R.fixed ? ` : l'avalanche se rapproche (${st.falls} / ${R.maxFalls + 1})` : ' : −5'}</div>
      <div class="fb-right">La bonne réponse : <b>${q.right}</b></div><div class="fb-ex">${q.explain || ''}</div>
      <button class="btn-main" onclick="runAfter()">Je repars ⛷️</button>`;
    save(); moveRunner();
    if (q.audio) setTimeout(() => playWord(q.audio, q.say, false), 500);
    setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
  }
}
/* Après la réponse : le poursuivant avance, puis question suivante ou fin */
function runAfter() {
  if (!RUN || RUN.after) return; RUN.after = true; clearTimeout(RUN.timer);
  const st = RUN.st;
  if (!st.over && !st.R.fixed) { runChase(st); moveRunner(); document.querySelector('.chaser').classList.add('lunge'); }
  RUN.timer = setTimeout(st.over ? endRun : showRunQ, st.over ? 900 : 650);
}

function endRun() {
  const st = RUN.st, R = st.R, id = RUN.id, g = RUN.g, won = st.over === 'won';
  RUN.ended = true;
  const before = Object.fromEntries(OPENABLE().map(k => [k, isOpen(S, k)]));
  const bonus = won ? winBonus(S, id) : 0, bonusSkipped = won && !bonus && R.bonus;
  const res = recordRun(S, st);
  S.carrots += bonus;
  const med = median(st.times);
  record(id, st.right, st.n, res.stars, `${won ? 'gagnée' : 'rattrapée'} · ${st.falls} chute${st.falls > 1 ? 's' : ''}${med ? ' · médiane ' + fmtS(med) : ''}`, runSec());
  const opened = OPENABLE().filter(k => !before[k] && isOpen(S, k)).map(k => game(k).title);
  const fox = R.course === 'renard', hp = !!R.fixed, bear = BEAR_NAME[id];
  const msg = hp ? (won ? `Tu as franchi les ${R.fixed} portes du Hors-piste !` : 'L\'avalanche t\'a rattrapée… Ces erreurs, tu les connais déjà un peu mieux. Pirouette remonte et réessaie !')
    : bear ? (won ? `${bear} n'a pas pu te suivre : tu es sortie du vortex !` : `${bear} t'a rattrapée… Les ours polaires sont patients, et toi aussi : rejoue quand tu veux !`)
    : won ? (fox ? `Goupil abandonne ! Tu as ${R.finish} pas d'avance.` : 'Tu as distancé l\'avalanche !')
    : (fox ? 'Goupil t\'a rattrapée… Tu peux rejouer autant que tu veux !' : 'L\'avalanche t\'a rattrapée… Pirouette remonte et réessaie !');
  $app.innerHTML = `${header("go('#')")}
  <section class="result">
    <div class="rabbit-wrap ${won ? 'dance' : 'idle'}" id="rb">${lanexSVG()}</div>
    <h1>${g.emoji} ${g.title}</h1>
    <div class="big-stars">${starsHTML(res.stars)}</div>
    <p class="msg"><b>${msg}</b></p>
    <p class="score">${st.right} bonne${st.right > 1 ? 's' : ''} réponse${st.right > 1 ? 's' : ''} · ${st.falls} chute${st.falls > 1 ? 's' : ''}${med ? ` · temps médian ${fmtS(med)}` : ''}</p>
    <p class="earned">Tu as gagné <b>${RUN.earned + bonus} 🥕</b>${bonus ? ` (dont ${bonus} de bonus de victoire !)` : bonusSkipped ? ' (le bonus de victoire, c\'est une fois par jour : reviens demain !)' : ''}</p>
    ${res.newTail ? `<p class="record">🌠 Une nouvelle queue étoilée pousse à Pirouette ! (${S.tails.length} / 9)</p>` : ''}
    ${res.ninth ? `<p class="record big">🌟 Pirouette est une Lanex aux neuf queues !</p>` : ''}
    ${res.goldTail ? `<p class="record big gold-txt">✨ Une queue d'or ! On croyait que les Lanex s'arrêtaient à neuf…</p>` : ''}
    ${res.constellation ? `<p class="record">🌌 Tu as allumé ${CONSTELLATION[id]} dans le Terrier !</p>` : ''}
    ${res.allStars3 ? `<p class="record big">🌀 Le Vortex t'obéit, Pirouette !</p>` : ''}
    ${hp && RUN.cured ? `<p class="shop-hint">❄️ ${RUN.cured} erreur${RUN.cured > 1 ? 's' : ''} guérie${RUN.cured > 1 ? 's' : ''} : tapée${RUN.cured > 1 ? 's' : ''} juste deux jours différents, elle${RUN.cured > 1 ? 's' : ''} quitte${RUN.cured > 1 ? 'nt' : ''} le hors-piste !</p>` : ''}
    ${opened.map(t => `<p class="shop-hint">🔓 Nouvelle piste ouverte : <b>${t}</b></p>`).join('')}
    ${id === 'slalom_rouge' || id === 'geant_rouge' ? (won && !isOpen(S, id.replace('rouge', 'noir')) ? `<p class="shop-hint">⚫ Pour ouvrir la piste noire : gagne la rouge avec <b>1 chute au plus</b>.</p>` : '') : ''}
    ${won && id.endsWith('_noir') && !res.surprise && !S.surprise ? `<p class="shop-hint">${st.falls <= 3 ? '✅ Piste noire propre (3 chutes au plus) : elle compte pour le coffre !' : `Pour le coffre, il faut 3 chutes au plus (tu en as fait ${st.falls}). Réessaie !`}</p>` : ''}
    ${st.missed.length ? `<p class="msg">À revoir : <b>${[...new Set(st.missed)].join(' · ')}</b></p>` : ''}
    <div class="result-btns">
      ${res.surprise ? `<button class="btn-main gold" onclick="go('#surprise')">🎁 Ouvrir le coffre !</button>` : ''}
      <button class="btn-main" onclick="startRun('${id}')">🔁 Rejouer</button>
      <button class="btn-main alt" onclick="go('#monde/${g.world}')">🗺️ Autres jeux</button>
      <button class="btn-main alt" onclick="go('#')">🏠 Accueil</button>
    </div>
  </section>`;
  if (won) { sfx.win(); confetti(res.stars || 1); }
  if (res.surprise) setTimeout(() => { if (location.hash === '#course/' + id) go('#surprise'); }, 3500);
}
function quitRun() {
  if (confirm('Quitter la course ? Tes carottes déjà gagnées sont gardées.')) { stopRun(); closeOpenRun(S); save(); const w = RUN.g.world; RUN = null; go('#monde/' + w); }
}

/* Clavier physique (ordinateur) pendant une course */
document.addEventListener('keydown', e => {
  if (!RUN || !document.querySelector('.run')) return;
  const q = RUN.q;
  if (RUN.locked) { if (e.key === 'Enter' && document.querySelector('#fb .btn-main')) runAfter(); return; }
  if (q.kind === 'keypad') { if (/^[0-9]$/.test(e.key)) runKey(e.key); else if (e.key === 'Backspace') runKey('back'); else if (e.key === 'Enter') runKey('ok'); return; }
  if (q.kind === 'type') {
    if (e.key === 'Enter') typeKey('ok'); else if (e.key === 'Backspace') typeKey('back');
    else if (e.key.length === 1 && /[a-zàâçéèêëîïôœùûü' -]/i.test(e.key)) typeKey(e.key.toLowerCase());
    e.preventDefault(); return;
  }
  const k = parseInt(e.key, 10); if (k >= 1 && k <= q.options.length) runPick(k - 1);
});

// une course laissée en route quand la page a été fermée : notée « abandonnée »
if (closeOpenRun(S)) save();
route();
