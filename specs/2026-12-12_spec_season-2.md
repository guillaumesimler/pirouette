---
type: case-note
status: active
created: 2026-12-12
updated: 2026-12-12
case: "[[_revision-games_hub]]"
parent: "[[_revision-games-pirouette_hub]]"
confidentiality: internal
tags: [p/personal, t/revision-games, t/spec]
---

# Spec - Pirouette season 2: la Station des Neiges

> First spec of the line. Decided in chat on 2026-12-12 ([[2026-12-12_minutes_s1-feedback]]), content from [[2026-12-12_inputs_s2_textes-5-7]], story from [[pirouette_s2]]. Claude Code builds against it in `guillaumesimler/pirouette`. **The first step of the build session is to commit this file to the repository as `specs/2026-12-12_spec_season-2.md`**, so the repository records which spec it was built against (R5, the session's recommendation, applied here pending a ruling).

## 1. Frame

| Item | Value |
|---|---|
| Round, child | Pirouette, E. (CM1). In the repository and the game, the first name season 1 already uses (Espace parents setting) |
| Live by | **Monday 14 December 2026, 07:00**, checked on the live page |
| Mission days | Monday 14, Tuesday 15, Thursday 17, Friday 18 December. No mission on Wednesday |
| Storage key | **`pirouette.v1`, unchanged.** Carrots, items, stars and history carry over. New fields are added with defaults; nothing is renamed |
| Season 1 | stays playable, under a "Saison 1 : l'automne" heading. The home screen opens on season 2 |
| Story | [[pirouette_s2]]: copy it into `STORY.md` as a new § "Saison 2", keep § 1 as season 1 |
| **Pirouette becomes a Lanex** | GS, 16:40. In season 2 Pirouette is **she**, a black rabbit with violet eyes, an amethyst pendant and fox tails full of stars, which grow one by one (§ 6). Redraw the companion in this look (SVG, as the season 1 rabbit), keeping the dress-up slots working. The reference picture is filed in the vault as `pirouette/assets/lanex.png`; **GS adds it to the repository as `img/lanex.png`** for the reveal screen. The first opening of season 2 plays the reveal: "Pirouette découvre qu'elle est une Lanex !" |
| GS's brief | double the intensity of season 1, and difficulty rising inside each topic. She can replay any game as often as she wants |

## 2. The run engine (shared by the fox and the avalanche)

One engine, two skins. GS's mechanics, with the pace counted per question (ruled 16:29).

- A question appears with a countdown (the time limit).
- **Right answer:** Pirouette moves forward by the whole seconds left on the countdown (answered at 6 s of a 10 s limit: +4).
- **Wrong answer or time out:** a fall, **-5**. The right answer and its rule are shown; the clock is paused while she reads it, and she taps to go on. The missed item comes back later in the same run.
- **After every question** the chaser moves forward by its pace.
- She starts with a lead; she **wins** at the finish lead, she **loses** if the chaser reaches her (lead 0 or less).
- On screen: a track with Pirouette ahead and the chaser behind, the gap visible and animated; the count of falls.
- **Every parameter sits in one `RUNS` table in `data.js`**, so GS can change the black slopes on Wednesday with a one-line commit.

| Run | Limit | Start lead | Finish lead | Chaser pace per question | Questions |
|---|---|---|---|---|---|
| Fox 1 / 2 / 3 | 10 s | 10 | 50 | 2 / 2.5 / 3 | tables 2 to 10, typed on the existing keypad |
| Blue slope | 15 s | 25 | 60 | 6 | see § 3 and § 4 |
| Red slope | 15 s | 25 | 60 | 4 | |
| Black slope | 20 s | 25 | 60 | 6, **fixed from the start** (§ 7) | |

Expected outcomes, simulated: fox 2 / 2.5 / 3 are won about 84 / 71 / 48 % of runs at 5 s answers (GS's target). A black slope at 9 s typing is won about 97 / 76 / 34 % of runs at 90 / 80 / 70 % accuracy.

## 3. Le Slalom des Mots (spelling)

**Word pool: 97 words**, the 57 season 1 words (`AUDIO_DATA.dictee`) plus the 40 new ones of Textes 5 and 6 listed in [[2026-12-12_inputs_s2_textes-5-7]]. Where a word is in both, one entry at the lower star (s'arrêter and long become ★). All star levels are used (GS ruling).

| Slope | Words | Format |
|---|---|---|
| 🔵 Blue | ★ | hear the word (audio, replay button), pick the right spelling among 4 |
| 🔴 Red | ★ and ★★ | hear the word, fill in the missing letters: the blank covers the letters where the mistake lives (ss, accent, silent ending, an/en, g/ge/j, m before p/b), letters to tap from a small set |
| ⚫ Black | ★, ★★ and ★★★ | hear the word, type it whole on a French keyboard with é è ê à ç œ and the apostrophe |

**Near distractors (GS: "a slight tougher on the words, or choose words which are very near").** Every wrong spelling differs from the right one by **one** plausible change: a single or double consonant, an accent, a silent final letter, an/en, on/om, s/ss/c/ç, g/ge/j, a silent h, m before p or b. Wrong spellings are never real French words. **Rewrite the season 1 distractors that are far from the word** (for example `aubliger`, `aitouffer`, `l'hairbe`, `un reguard`).

**The homophone gates (GS: "our difficulty is to make a difference between c'est and s'est, or ces, ses and sait").** About one question in three on every slalom slope is a gate: a sentence with a blank, read aloud, to fill with **c'est, s'est, ces, ses, sait or sais**.

| Slope | Gate format |
|---|---|
| Blue | two choices, always a pair: c'est / s'est, ces / ses, sait / sais |
| Red | all six forms |
| Black | typed into the blank |

Each gate's explanation gives the test that decides it:
- **c'est** = cela est (*C'est une belle journée* → *Cela est une belle journée*).
- **s'est** = il ou elle *s'est* + a past participle, from a verb with *se* (*Rémi s'est levé* → *je me suis levé*).
- **ses** = les siens, plural of son / sa (*Rémi prend ses affaires*).
- **ces** = ceux-là, plural of ce / cette (*ces genêts-là*).
- **sait** = il ou elle sait, verb savoir; **sais** = je ou tu sais.

Sentences come from *Sans famille* (Rémi, Vitalis, Capi, Dolce, Zerbino, Joli-Cœur) and from the ski story. Seeds, to be written out to **at least 40 gates, at least 6 per form**:
- *Le singe ▢ caché derrière la grange.* (s'est)
- *▢ le moment de faire une entrée triomphale.* (C'est)
- *Rémi coiffe Dolce et habille ▢ camarades.* (ses)
- *Capi ▢ déjouer les malices du singe.* (sait)
- *▢ bruyères sont plus hautes que Rémi.* (Ces)
- *Je ▢ que la piste noire est difficile.* (sais)

This is the one place where wrong options are real words that sound the same, by design: the sentence makes exactly one right. The hub's rule on spelling choices applies to the words, not the gates.

## 4. Le Géant des Verbes (irregular verbs, present)

GS: "the next task would be with irregular verbs to conjugate in the present". Verbs: the season 1 eight (`CONJ`: faire, aller, dire, venir, prendre, voir, vouloir, pouvoir) plus **être, avoir, devoir, savoir** (from Texte 6 transposé; *savoir* ties to the sait / sais gates). All six persons.

| Slope | Verbs | Format |
|---|---|---|
| 🔵 Blue | season 1 eight | pronoun + verb, pick among 4 |
| 🔴 Red | all twelve | pick among 4 **near** forms (fais / fait / fai / faits; peux / peut / peus / peuts), half the questions as sentences from Texte 6 transposé (*Je ▢ la toilette des chiens avec soin.*) |
| ⚫ Black | all twelve | type the form; sentences and bare pronoun + verb mixed |

Each explanation shows the verb's full present table with the asked form highlighted (season 1's `conjTable`).

## 4b. Les dictées de phrases (la Grotte de l'Écho)

GS 16:45: "dictations of sentence where she should pick the right spelling out of several words". Calm games, not runs, scored with 1 to 3 stars like season 1's games.

- A sentence is read aloud (audio, replay button), then shown with **2 to 4 words to choose**, each among 3 or 4 near spellings (same rule as § 3). She picks each word; the sentence is checked when all are picked; a mistake shows the right word and its rule.
- **Targets inside each sentence:** words of the lists, the homophones of § 3, verb endings and agreements (*ils donnent*, *entrainent*, *les genêts deviennent*), and silent letters.
- **Material: the dictation passages themselves**, split into sentences, by their star markers: Texte 6 (the third-person text, and the je / nous text for the verb endings) and Texte 7, from [[2026-12-12_inputs_s2_textes-5-7]]. Season 1's Textes 8 and 9 passages if they are in the repository.

| Game | Passage | Sentences |
|---|---|---|
| Dictée Texte 6 ★ | Texte 6, section `*` | its sentences, 2 targets each |
| Dictée Texte 6 ★★ | sections `*` and `**`, and the je / nous text | 3 targets each |
| Dictée Texte 7 ★★ | sections `*` and `**` | 3 targets each |
| Dictée ★★★ | every section of Textes 6 and 7 | 4 targets each |

About 8 sentences per game. Tails are for runs only.

## 4c. Les exercices, as in season 1

GS 16:45 and 16:46: *"classes like in season 1"*, *"classes shall be exercises"*. Calm games in season 1's format: about 12 questions, multiple choice, every question with its explanation, missed questions back once at the end, 1 to 3 stars (90 / 70 / 50 %), 1 carrot per right answer. Built on the season 2 lessons ([[2026-12-12_inputs_s2_textes-5-7]]):

| Exercise | World | Content |
|---|---|---|
| **Qui se cache derrière ?** | Jardin des Mots | who a pronoun stands for, in sentences of Textes 6 and 7: *lui, ce dernier, celui-ci, eux, il, ils* → Rémi, Capi, Vitalis, le singe, Rémi et les animaux, le nombre des curieux. The answers E. wrote on her sheets are the reference |
| **Je ou nous ?** | Jardin des Mots | Texte 6 told by Rémi: rewrite the verb from *il / ils* to *je / nous* (*ils vont* → *nous allons*, *il peut* → *je peux*), pick among 4 near forms |
| **g, ge ou j ?** | Grotte de l'Écho | the [ʒ] row of Texte 6, rule: g before e, i, y; j or ge before a, o, u (*nous voyageons*, *jour*, *singe*) |
| **on ou om ?** | Grotte de l'Écho | Texte 5's row, rule: m before p and b (*pompier*); added to season 1's on / en / an / in sounds game as its own exercise |
| **Les expressions de Rémi** | Grimoire | meaning of: par monts et par vaux, faire la sourde oreille, des bottes de sept lieues, avoir beau, en grande tenue, déjouer les malices, une recette, le crépuscule |
| **Les devinettes** | Grimoire | "Qui suis-je ?" riddles in the spirit of Texte 5 (the letter N, the dictionary), written to the level, a few on the words of the lists |

**Season 1 review.** No maths lesson has come with season 2. To keep the maths alive, each mission day also has one season 1 maths exercise, played as in season 1: multiples, angles, polygones, cercle, in turn.

## 5. La Course du Renard (tables)

In la Forêt des Nombres. Season 1's timed keypad, inside the run engine, three foxes (§ 2). Facts drawn from tables 2 to 10, weighted to her slow and wrong facts in `S.facts`. The season 1 "Défi chrono" stays as it is.

## 6. Missions, unlocks and rewards

**Unlocks.** Red opens when blue of the same course is won. **Black opens when red of the same course is won with at most 1 fall** (GS ruling 16:45), whatever the day. Until then the black slope shows "Piste noire : réussis la piste rouge avec 1 chute au plus pour l'ouvrir !" and her best red run's falls. Fox 2 opens after fox 1 is won, fox 3 after fox 2. Everything stays open for replay.

**Day tabs** (Lun / Mar / Jeu / Ven), each about 35 to 40 minutes (GS: double the intensity). A mission's black slope shows as locked until earned; it stays on the list as the goal:

| Day | Missions |
|---|---|
| Monday | Course du Renard 1, Slalom bleu, Géant bleu, Dictée Texte 6 ★, Qui se cache derrière ?, g / ge / j, rappel : chasse aux multiples |
| Tuesday | Course du Renard 2, Slalom rouge, Géant rouge, Dictée Texte 6 ★★, Je ou nous ?, on / om, rappel : angles |
| Thursday | Course du Renard 3, Slalom noir, Géant noir, Dictée Texte 7 ★★, Les expressions de Rémi, rappel : polygones |
| Friday | La piste des erreurs (a blue-format run built only from her missed words, gates and verb forms), Slalom noir, Géant noir, Dictée ★★★, Les devinettes, rappel : cercle |

**Stars per run:** 3 = won with at most 2 falls; 2 = won; 1 = reached half the finish lead.

**Carrots:** 1 per right answer on blue and fox 1, 2 on red and fox 2, 3 on black and fox 3. Win bonus 10 / 20 / 30. Nothing for an answer after a fall's correction.

**The nine star tails** (replace medals and new ranks). Each of the nine runs, won once, grows one tail: fox 1, 2, 3; slalom blue, red, black; géant blue, red, black. Tails show on Pirouette everywhere she appears, fanned behind her, each with its run's name in the Terrier. Nine tails: "Pirouette est une Lanex aux neuf queues !". Season 1's ranks are unchanged.

**Winter shop**, new slots where needed: écharpe 50, bonnet à pompon 80, moufles 110, lunettes de ski 150, luge 200, skis magiques 280, traîneau 400 (1,270 carrots). Season 1 items stay owned.

**La Grande Surprise.** Unlocked when **both black slopes are won with at most 3 falls each**, in any number of attempts. Why the fall limit: replays are unlimited, and at 70 % accuracy a plain black win comes in about 4 runs by luck. A clean run needs about 85 % of the words right, which is what the surprise is meant to reward. The screen: the gold chest opens, confetti, "LA GRANDE SURPRISE ! Parles-en à papa !". **Nothing in the code or the repository says what the surprise is.** The moment is logged with its date and time, and the Espace parents shows "Grande surprise débloquée le ...". Until then, the Terrier shows the closed chest and the two black tails still to grow. The chest needs the two black runs clean; the ninth tail needs all nine runs won, clean or not: they are separate.

## 7. Parents' area and the Wednesday calibration

For every run, log: course, slope, date, won or lost, falls, median answer time, accuracy, and the words, gates or verb forms missed. The report gets a **"Calibrage"** block: per course, the median answer time and accuracy on blue and red, and the black slope's expected win rate under the current `RUNS` values (the engine's simulation, § 8).

The black slope can open on Monday, so it is **not recalibrated during the week**: changing it after she has tried it would move the rules under a promise. Its values are fixed before launch from the simulation. The Calibrage block is there to read, and to set a later season.

## 8. Checks before Monday

- `tests.html` shows 0 problems, with these new checks:
  - every slalom, géant and fox generator produces 30 questions with exactly one right answer; no distractor equals the answer; every spelling distractor is one change away from the word;
  - every gate's answer is one of the six forms, and each form has at least 6 gates;
  - every sentence dictation rebuilds its source sentence exactly when every right word is picked;
  - a season 1 save loads into season 2 with carrots, items, stars and history intact, and no tail;
  - a tail grows once per run, never twice, and the ninth gives the rank;
  - a black slope stays locked after a red win with 2 falls and opens after a red win with 1 fall or none;
  - the run engine, simulated with a fixed seed, reproduces § 2's win rates within 5 points.
- **Audio:** the 40 new words and every gate sentence generated with the existing `tools/make_audio.py` voice. If the cloud session cannot reach the voice service, fall back to the device's voice and say so in the hand-off.
- **Content review page:** `review.html` lists every new word with its distractors, every gate with its answer and explanation, every verb form, every dictation sentence with its targets and options, every exercise question with its answer and explanation. GS reads it on Sunday: a plausible wrong answer key passes every automatic test.
- Live page checked after Pages updates.

## 9. Out of scope

A run for topics other than the tables. Season 1's worlds are not changed beyond the distractor rewrite and the home screen.
