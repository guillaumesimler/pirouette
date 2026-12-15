---
type: case-note
status: active
created: 2026-12-15
updated: 2026-12-15
case: "[[_revision-games_hub]]"
parent: "[[_revision-games-pirouette_hub]]"
confidentiality: internal
tags: [p/personal, t/revision-games, t/spec]
---

# Spec - Pirouette season 2, extension: le Hors-piste and le Vortex intersidéral

> Ordered by GS on 2026-12-15. Claude Code builds against this file in `guillaumesimler/pirouette`. It extends `specs/2026-12-12_spec_season-2.md`, which stays valid except where this file says otherwise. **This file goes into a public repository: it holds no results of the child.** Her errors are read on her device at run time (§ 2) and never written into the code, the tests or the specs.

## 0. Before the build

1. **The Sunday review fixes come first.** On 2026-12-15 `origin/main` is still `73189d4` (13.12, 10:48). The ten reviewed words and three recordings of Sunday are not published. They should be uncommitted in the local working copy on `Desktop-Gui-Private`. Run `git status` there, show GS the diff, and commit it on his yes as its own commit. Do not start from a fresh clone before this is settled, or they are lost. If they are not found, say so and go on.
2. Commit this file as `specs/2026-12-15_spec_hors-piste-vortex.md`, unchanged except the child's first name: the build's first commit.
3. Read `STORY.md` §§ 4 to 6 before touching the code.

## 1. Frame

| Item | Value |
|---|---|
| Round, child | Pirouette, E. (CM1) |
| Live by | **Thursday 17 December 2026, 07:00**, checked on the live page. Target: Wednesday evening |
| Storage key | `pirouette.v1`, unchanged. New fields with defaults in `DEFAULT` and `migrate()`; nothing renamed |
| Not touched | every existing line of `RUNS`, the nine star tails, the Grande Surprise and its conditions, existing prices |
| Audio | **no new recording needed**: the hors-piste reuses existing ones, the Vortex has none |
| If time is short | build and ship in this order: § 2, § 3, § 4, § 5. Each part must be shippable alone |

## 2. Le Hors-piste: her top errors, typed

A new run, `hors_piste`, in the world `station`, emoji 🏔️, title "Hors-piste · la neige vierge", description "Tes erreurs les plus coriaces. 20 portes, 3 chutes au plus !".

**Opens** when `S.surprise` is set (both black slopes won clean). `isOpen` and `lockText` need a case of their own: "Hors-piste : descends d'abord les deux pistes noires avec 3 chutes au plus !".

### Rules

This run does not use the lead against a chaser. Today a fast, accurate run can end after 5 questions; this one has a fixed length.

- **Exactly 20 questions**, all typed on the existing keyboard, no multiple choice.
- **Won** at the 20th question with **at most 3 falls**. **Lost** at the 4th fall: the avalanche catches her.
- 30 seconds per question. Time out counts as a fall. Speed earns nothing.
- A fall shows the right answer and its rule, clock paused, as in the other runs. **The missed item does not come back in the same descent** (no `deck.again`).
- On screen: the gate counter "Porte 7 / 20", and the avalanche, which moves one step closer at each fall, four steps in all.
- Stars: 3 = won with 0 or 1 fall; 2 = won; 1 = lost, with at least 10 right answers; 0 otherwise.

Chance of winning by accuracy (exact, binomial): 95 % gives 98 %, 90 % gives 87 %, 80 % gives 41 %, 70 % gives 11 %.

### Which questions: her errors, read on the device

The pool is every item she has missed:

| Source | Key | Question |
|---|---|---|
| `S.miss`, words | `w:<id>` | hear the word, type it (`wordQ(w, 'noir')`) |
| `S.miss`, gates | `g:<id>` | type the missing form (`gateQ(x, 'type')`) |
| `S.miss`, verbs | `v:<verb>:<person>` | type the form (`verbQ(v, p, 'type')`) |
| `S.miss`, dictation targets (**new**) | `p:<phrase id>:<target>` | hear the sentence, shown with this one word blank and the others filled in; type the word |
| `S.words` with `wrong > 0`, not already in `S.miss` | `w:<id>` | as above |

**Dictation errors are lost today**: `phraseCheck()` writes no miss. From now on each wrong target adds 1 to `S.miss['p:<id>:<i>']`, on the first pass only, not in the retry. `questionFromKey` (piste des erreurs, as a choice among `t.a` and `t.o`) and `missList` (label: the right word; kind: "dictée") must know the new key.

**Order of the draw**, until there are 20, no item twice, then shuffled:
1. errors she has not yet typed right in the hors-piste today, most missed first;
2. errors she has already typed right today;
3. if still short: ★★★ words, then ★★ words, then verb forms, those never seen first.

**When an error is cured:** it has been typed right in the hors-piste on **two different days**. It then leaves the pool and `S.miss[key]` goes to 0. Keep the days in a new field, `S.hpOk = { key: ['2026-12-17', ...] }`. Any new miss of the item, in any game, clears its days. A cured word stays out even though `S.words[id].wrong` stays above 0.

### Reward

- 4 carrots per right answer, 40 for the win (see § 4 for the daily limit on win bonuses).
- **La queue d'or.** The first win grows a tenth tail, in gold, at the centre of the fan. Store it apart, as `S.goldTail` (ISO date). **Do not add it to `S.tails` or `TAIL_RUNS`**: the "/ 9" texts, the ninth-tail message and the tests depend on nine. `lanexSVG()` draws it when set; the Terrier shows it as its own line. Message: "Une queue d'or ! On croyait que les Lanex s'arrêtaient à neuf…"
- Nothing on this screen suggests a reward outside the game.

## 3. Le Vortex intersidéral: divisions against the polar bears

A new world, `vortex`, season 2: name "Le Vortex intersidéral", emoji 🌀, colour `#3b2fb5`, text "Un trou d'étoiles s'est ouvert au-dessus de la piste. Les ours polaires de la Grande Ourse y patinent… et ils ont faim de queues étoilées !". Track skin: night sky, stars, a slow spiral behind the finish. The chaser is a polar bear drawn in SVG, not the 🐻‍❄️ emoji, which older tablets split in two.

### The three bears

They use the existing run engine (right answer = + whole seconds left, fall = -5, missed item back three questions later), with one addition: **a minimum length**.

| Run | Title | Divisions | Limit | Start | Finish | Pace | Min. questions | Carrots | Win bonus |
|---|---|---|---|---|---|---|---|---|---|
| `ours1` | Flocon, l'ourson de la Petite Ourse | by 2, 3, 4, 5 and 10 | 12 s | 15 | 60 | 3 | 15 | 2 | 10 |
| `ours2` | Boréale, la Grande Ourse | by 2 to 10 | 12 s | 15 | 60 | 4 | 15 | 3 | 20 |
| `ours3` | Polaris, le géant de l'Étoile polaire | by 2 to 10, one in two as a gap: 7 × ? = 56 | 12 s | 15 | 60 | 5 | 15 | 4 | 30 |

**The minimum length.** A new optional field in `RUNS`, `min`. Before question `min`, the lead is capped at `finish` and the run cannot be won; from question `min` on, it is won as soon as the lead reaches `finish`. On screen, while capped: "La sortie du vortex s'ouvre à la question 15 !". A line of `RUNS` without `min` behaves exactly as today.

Win rates, simulated with the engine's model (100,000 runs, rounded), with the median length:

| Typical time, accuracy | `ours1` | `ours2` | `ours3` |
|---|---|---|---|
| 4 s, 90 % | 98 %, 15 questions | 95 %, 19 | 84 %, 30 |
| 5 s, 90 % | 96 %, 19 | 87 %, 31 | 37 %, 62 |
| 4 s, 80 % | 86 %, 20 | 65 %, 28 | 22 %, 39 |

Her real times on divisions are not known: the paces are a first estimate. They are fixed once she has played, like the slopes.

**Opens:** `ours1` after `renard3` is won, `ours2` after `ours1`, `ours3` after `ours2` (`NEEDS`).

### The questions

- **Exact divisions only**, no remainder: from each fact a × b of the tables 2 to 10, the two divisions c ÷ a and c ÷ b (one when a = b). The divisor decides which bear may ask it. `ours1`: 45 divisions by 2, 3, 4, 5, 10; `ours2` and `ours3`: 81.
- Key `d:<c>÷<divisor>`, for example `d:56÷7`. The gap form has the same key: it is the same fact.
- **Weighted to her weak facts:** the first 6 questions come from misses due (`due`), then from the facts with the most errors and slow answers in `S.facts`; the rest by the draw without repeats (`peek`, own bag `ours`).
- Explanation: "56 ÷ 7 = 8, car 7 × 8 = 56".
- **✓ is needed to answer.** The keypad of the foxes accepts the right number as soon as it is typed. With answers from 2 to 10, she could try the digits one by one and never fall. For divisions the answer counts only on ✓, and a wrong ✓ is a fall.
- **Own statistics:** `S.divs`, same shape as `S.facts`. Careful: `runResult()` writes every `keypad` question into `S.facts` with `q.key.slice(2)`; divisions must not go there, or "56÷7" appears among the tables to review. Same care for `S.miss`: a `d:` key needs a label in `missList` and is ignored by the piste des erreurs and the hors-piste.

### Reward

Each bear beaten lights a constellation in the Terrier, once: la Petite Ourse, la Grande Ourse, l'Étoile polaire (`S.stars3`, list of run ids). With all three: "Le Vortex t'obéit, Pirouette !". No tail.

## 4. La Tenue des Étoiles: the magic ski set

Six pieces, a new section of the Terrier, "La Tenue des Étoiles ✨", above the winter shop. Own `season: 'etoiles'`, so the two existing shop filters do not pick them up. Append them at the end of `ITEMS`.

| id | Piece | Slot | Price | Look on the Lanex |
|---|---|---|---|---|
| `batons` | Bâtons de comète | `hand` | 120 | two poles, a comet tail at the tip |
| `casque` | Casque de givre étoilé | `head` | 180 | ice-blue helmet, ears free, small stars |
| `masque` | Masque d'aurore boréale | `eyes` | 260 | green to violet lens |
| `combi` | Combinaison de la Nuit | `body` (new) | 450 | midnight blue suit, silver seams, constellation on the chest; pendant visible |
| `bottes` | Bottes de sept lieues | `boots` (new) | 650 | silver boots with small wings (Texte 7) |
| `skisetoiles` | Skis de la Voie lactée | `feet` | 1 000 | long violet skis, a moving Milky Way on top |

Total 2 660 carrots. The first piece is close at hand; the skis are a goal for the holidays.

- The pieces already owned stay owned; one item per slot, as today. Layer order: suit under scarf, cape and pendant; boots over the suit; skis last.
- For a piece she cannot buy yet, the shop shows a small bar, "90 / 260 🥕", instead of the price alone.
- **The full set worn** (all six): an aurora behind Pirouette everywhere, stars in her wake in the runs, and the title "Lanex des Étoiles" in the Terrier. **Looks only: no piece changes a time, a lead or a fall.**
- Check every piece with the older ones and with 0, 9 and 10 tails, at 60 px wide (the runner on a phone).

**Win bonus once a day.** For `ours1`, `ours2`, `ours3` and `hors_piste`, the win bonus is paid for the first win of the day only; carrots per right answer are always paid. One list in `data2.js`: `BONUS_ONCE_A_DAY`. *Open, GS's call:* adding `renard3` to it. A clean fox 3 run pays up to about 66 carrots for a dozen questions, so the skis could be bought with about 15 short runs of one game. Not applied without his yes.

## 5. Missions, log and report

**Days** (`S2_DAYS`), replacing Thursday and Friday, since the fox and the black slopes may already be won:

| Day | Missions |
|---|---|
| Thursday | `ours1`, `ours2`, `hors_piste`, `d7`, `expr`, `polygones` |
| Friday | `ours3`, `hors_piste`, `d3`, `devin`, `cercle` |

Everything else stays open for replay. `hors_piste` is on both days on purpose: an error is cured only on a second day. So its ✅ must mean "played today with at least 1 star" (from `S.history`), not "won once".

**Runs left unfinished are logged.** Today `quitRun()` writes nothing to `runLog`, while the misses of that run stay in `S.miss`. Keep the run in progress in `S.openRun` after each answer, and clear it in `endRun()`. If one is found on quitting, on starting another run or on loading the page, log it as `{..., won: false, quit: true}` and show it in the report as "abandonnée · 6 questions · 2 chutes". It counts in plays and accuracy, never as a win or a loss, and gives no stars.

**Report (Espace parents and e-mail):**
- a "Hors-piste" line: descents, best number of falls, errors still in the pool, errors cured;
- a "Vortex" line in the Calibrage block: per bear, wins, median time, accuracy;
- "Divisions à revoir", from `S.divs`;
- the constellations, the gold tail, the pieces of the Tenue owned;
- **the e-mail gives today and the day before in full, and one line per earlier day.** The whole log travels in a `mailto:` link and grows every day; some mail apps cut long ones. The Espace parents keeps everything.

## 6. Story (copy into `STORY.md` § 8)

Mastered in the vault, `stories/pirouette_s2.md`, section "Après le coffre".

> Le coffre de Monsieur Chamois est ouvert, mais la montagne n'a pas dit son dernier mot. Derrière la dernière piste noire commence **le Hors-piste** : une neige que personne n'a jamais touchée. Les portes y sont faites des erreurs que Pirouette a laissées derrière elle. Celle qui les franchit toutes, ou presque, voit pousser une queue que les vieux livres ne connaissent pas : **la queue d'or**.
>
> La même nuit, un trou d'étoiles s'ouvre au-dessus de la station : **le Vortex intersidéral**. Les ours polaires des constellations y patinent. **Flocon**, l'ourson de la Petite Ourse, **Boréale**, la Grande Ourse, et **Polaris**, le géant de l'Étoile polaire. Pour leur échapper, il faut savoir partager : chaque division juste donne de l'avance.
>
> Et dans le Terrier, une malle est tombée du ciel : **la Tenue des Étoiles**. Six pièces. Les skis sont taillés dans la Voie lactée.

A short scene plays once, on the first opening after the update (`S.seenVortex`): the sky opens, two buttons, "Voir le Hors-piste" and "Entrer dans le Vortex". Tone as before: kind, never punitive.

## 7. Checks before publishing

`tests.html` shows 0 problems, with these new checks:

- **Hors-piste:** always 20 questions, no item twice, all typed; with 30 errors in a test save, all 20 come from them; with 3 errors, those 3 are in and the rest is filled; won at 3 falls, lost at the 4th; an error typed right twice on one day stays, on two days it leaves, and a new miss brings it back; closed without `S.surprise`, open with it.
- **Dictation errors:** a wrong target lands in `S.miss`, and the sentence with its blank filled gives back the source sentence exactly.
- **Vortex:** every division is exact and its answer is 2 to 10; `ours1` asks only divisors 2, 3, 4, 5, 10; no run is won before question 15; nothing from a division enters `S.facts`; the right digit without ✓ does not answer.
- **Simulation:** at 5 s and 90 %, the three bears give 96 / 87 / 37 % within 5 points.
- **Nothing moved:** the old lines of `RUNS` are identical, and the season 2 win rates still pass.
- **Saves:** a season 2 save with nine tails, the surprise, items and carrots loads intact; tails still nine, surprise date unchanged, rank not lower although four games add 12 possible stars.
- **Bonus:** the second win of a bear on the same day pays no bonus, the next day's does.
- **Unfinished run:** quitting after 6 questions, and closing the page after 6 questions, each give exactly one "abandonnée" line.

By hand, on a tablet and a phone: one hors-piste, one bear, each piece bought on a test save, the report e-mail opened. Then raise `?v=` on every script and style link, publish on GS's go, check the live page, and add to `review.html` the dictation blanks as they will be asked.

`STORY.md` gets the new runs, the `min` field, the keys `d:` and `p:`, the new saved fields and the shop. Add at the head of its § 1: "L'histoire est tenue dans le vault ; cette section en est la copie."

## 8. Out of scope

Divisions with a remainder, a fourth bear, changes to the season 1 games, a new reward outside the game.
