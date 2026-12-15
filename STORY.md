# Pirouette — l'histoire, la conception et comment la faire évoluer

Ce document sert à reprendre le site d'une session à l'autre sans tout redécouvrir. Il décrit ce qui **existe** (l'histoire, les mécanismes, les règles à ne pas casser) et la **marche à suivre** pour une mise à jour. Le dossier côté vault (`70_personal/revision-games/`) pointe ici ; il ne recopie rien.

Première version : décembre 2026, pour deux jours de révision à la maison (CM1), d'après les leçons 6 à 10 et 15 et les dictées des Textes 8 et 9.

**Saison 2 (la Station des Neiges)** : semaine du 14 décembre 2026, Textes 5, 6 et 7, d'après la spec `specs/2026-12-12_spec_season-2.md` (copie du vault). La saison 1 reste jouable sous « Saison 1 : l'automne » ; la page d'accueil ouvre sur la saison 2. Voir § 8.

**Extension du 15 décembre (le Hors-piste, le Vortex intersidéral, la Tenue des Étoiles)** : d'après `specs/2026-12-15_spec_hors-piste-vortex.md`. Voir § 8, « Après le coffre ».

---

## 1. L'histoire

L'histoire est tenue dans le vault ; cette section en est la copie.

**Pirouette** est un lapin magique blanc aux oreilles roses. Le vent d'automne a dispersé ses formules magiques dans **cinq mondes**. L'enfant l'aide à les retrouver en révisant.

- Chaque **bonne réponse** lui donne une **carotte** 🥕 (« Miam ! »).
- Chaque jeu se gagne avec **1 à 3 étoiles** ⭐ ; trois étoiles = « une formule magique retrouvée ».
- Le total d'étoiles fait monter son **pouvoir magique** : Petit lapin (0) → Apprenti sorcier (12) → Magicien (24) → Grand Enchanteur (36).
- Avec ses carottes, l'enfant **habille Pirouette** dans son **Terrier** : il garde ses accessoires et les porte dans tous les jeux.

Ton : bienveillant, jamais punitif. Une erreur déclenche « Oups ! Pirouette t'explique » puis la règle de la leçon ; le lapin baisse les oreilles, puis revient. Les messages s'adressent à l'enfant par son prénom (réglable dans l'Espace parents).

## 2. Les mondes et les jeux

| Monde | Id du jeu | Jeu | Leçon source |
|---|---|---|---|
| 🌳 La Forêt des Nombres | `chasse` | La chasse aux multiples (grille de 12 nombres à toucher) | Leçon 7 |
| | `multiples` | Multiple ou pas ? + trouve l'intrus | Leçon 7 |
| | `tables` | Les tables magiques (QCM) | tables 2 à 10 |
| | `chrono` | Défi chrono : 15 multiplications, vert < 5 s, jaune < 10 s, rouge sinon | tables 2 à 10 |
| 🏰 Le Château des Formes | `angles` | L'angle mystère : aigu, droit, obtus ; notation <i>BAC</i> ; sommet | Leçon 6 |
| | `polygones` | Noms des polygones, triangles et quadrilatères particuliers (codages) | Leçon 8 |
| | `cercle` | Centre, rayon, diamètre, disque ; rayon ↔ diamètre | Leçon 9 |
| 🌸 Le Jardin des Mots | `conj` | Présent de faire, aller, dire, venir, prendre, voir, vouloir, pouvoir | Leçon 15 |
| | `cc` | Compléments circonstanciels : lieu, temps, manière, cause | Leçon 10 |
| | `sujet` | Accord sujet-verbe et « quel est le sujet ? » | Leçon « Le sujet et le verbe » |
| 🎧 La Grotte de l'Écho | `dictee8` | Dictée audio, Texte 8 (mots ★ et ★★) | Texte 8 *Sans famille* |
| | `dictee9` | Dictée audio, Texte 9 (mots ★ et ★★) | Texte 9 *Histoires naturelles* |
| | `sons` | Le son on / en / an / in : la lettre qui manque | tableau du Texte 9 |
| | `defi` | Défi ★★★ : les mots niveau CM2 des deux textes | Textes 8 et 9 |
| 📖 Le Grimoire Magique | `quiz` | Le Grand Quiz : 12 questions tirées de toutes les leçons | toutes |

**Missions du jour** (`MISSIONS` dans `games.js`) : Jour 1 = `dictee8, chasse, chrono, angles, conj, cc` ; Jour 2 = `dictee9, sons, chrono, polygones, cercle, sujet, quiz`. Une mission est cochée dès qu'un jeu a 1 étoile.

## 3. Les règles du jeu (l'économie)

| Mécanisme | Valeur | Où |
|---|---|---|
| Partie normale | 10 questions (Grand Quiz 12, chasse 6 grilles) | `games.js` |
| Étoiles | ≥ 90 % = 3, ≥ 70 % = 2, ≥ 50 % = 1 | `finish()` dans `app.js` |
| Carottes | +1 par bonne réponse, +5 pour 3 étoiles | `resolve()`, `finish()` |
| Chrono | vert +2, jaune +1 ; 3 ★ = 12 verts, 2 ★ = 12 verts ou jaunes, 1 ★ = 8 justes | `chronoAnswer()`, `finishChrono()` |
| Deuxième chance | les questions ratées reviennent une fois à la fin, sans compter dans la note (+1 carotte si juste) | `nextQ()` |
| Dictée adaptative | les mots ratés reviennent plus souvent (score = erreurs × 3 − vus + hasard) | `pickWords()` |
| Boutique | Nœud 10 · Lunettes 25 · Cape 45 · Baguette 70 · Chapeau 100 · Ailes 140 · Couronne 200 🥕 ; un objet par emplacement (`head`, `eyes`, `neck`, `back`, `hand`, `wings`) | `ITEMS` dans `app.js` |
| Carottes de départ | 5 | `DEFAULT` |

Repère : une journée de mission complète rapporte environ 70 à 100 carottes, de quoi acheter 3 ou 4 objets ; la couronne se mérite sur deux jours.

## 4. Comment c'est construit

- `index.html` charge six scripts, dans cet ordre : `data.js` (le **contenu** de la saison 1), `data2.js` (le contenu de la saison 2 et la table `RUNS`), `games.js` (les **générateurs** de questions, le catalogue `WORLDS` / `GAMES` / `MISSIONS`), `games2.js` (la logique de la saison 2 sans affichage : sauvegarde, mots, courses, ouvertures, queues, simulation), `app.js` (l'**interface**, Pirouette, la boutique, l'Espace parents), `app2.js` (la Lanex, la révélation, les courses à l'écran, les dictées de phrases, la surprise ; c'est lui qui lance le premier affichage). Aucun build.
- Chaque lien de `index.html` porte `?v=s2-1`. **Changer ce numéro à chaque publication** qui touche les scripts ou le style : sinon une tablette peut garder un vieux fichier en cache et le mélanger avec les nouveaux.
- **Une question** est un objet : `{type:'choice', prompt, options, answer, explain, visual?, audio?, say?, order?, labels?}` ou `{type:'grid', numbers, correct, explain}`. Le moteur l'affiche, corrige, montre l'explication. Les figures (angles, polygones, cercle) sont des SVG générés au hasard à chaque partie.
- **Pirouette** est un SVG dans `rabbitSVG()` ; chaque accessoire est une couche affichée si l'objet est porté. Humeurs CSS : `idle`, `happy` (saut), `sad` (secoue la tête), `dance`.
- **L'audio** : `audio/<id>.mp3`, généré par `tools/make_audio.py` (voix `fr-FR-DeniseNeural`, vitesse −15 %) à partir des blocs JSON de `data.js` (`AUDIO_DATA`) et `data2.js` (`S2DATA`) : tout élément qui a un `id` et un `say` a son enregistrement. Si un fichier manque, le navigateur lit le mot avec sa propre voix.
- **Un mot** s'écrit une fois, avec l'endroit où se loge l'erreur : `gap` est le mot avec **un seul** segment entre crochets (`"un po[m]pier"`), `alt` les trois segments faux (`["n","mm","nn"]`). Les fausses orthographes de la piste bleue et des dictées (`wrongsOf`), les lettres à toucher de la piste rouge et le mot à taper de la piste noire en sont tirés. `cat` (`nom`, `verbe`, `adj`, `mot`) donne l'aide de la piste noire (« verbe à l'infinitif », « au masculin »).
- **La progression** : tout est dans `localStorage`, clé **`pirouette.v1`**, sur l'appareil de l'enfant. L'Espace parents (`#parents`) montre le journal daté, les tables lentes ou fausses, les mots à revoir, et le bouton « Envoyer le bilan ».

## 5. Règles à ne pas casser

1. **Ne jamais changer la clé `pirouette.v1`**, ni le nom du dépôt ou de la page : l'enfant perdrait ses carottes, ses étoiles et ses accessoires, et l'icône de l'écran d'accueil ne marcherait plus. Tous les sites sous `guillaumesimler.github.io` partagent le même stockage : un nouveau site prend une **autre** clé.
2. **Garder les `id` des jeux et des mots** : les scores et les statistiques y sont attachés. On ajoute, on ne renomme pas.
3. **Dictée : une seule orthographe juste parmi les quatre.** Les trois fausses ne doivent jamais être un vrai mot qui se prononce pareil (pas « point » pour « poing », pas « glissé » pour « glisser »), ni un autre mot de la liste. Elles ne diffèrent du mot qu'entre les crochets de `gap`. Pour un mot ambigu, faire dire une petite phrase (`say`) ou changer la consigne (`prompt`, comme pour « est-ce »).
4. **Seulement des prénoms et le niveau de classe** dans le dépôt, qui est public. Aucun résultat ne quitte l'appareil sans le geste d'une personne (le bouton de bilan).
5. **Lancer `tests.html` après chaque modification** (voir § 6) : il doit afficher « 0 problème ». Il vérifie aussi les règles de la saison 2 (ouverture de la noire, queues, surprise, passage d'une sauvegarde de saison 1) et que le moteur retrouve les chances de victoire de la spec à 5 points près.
6. **Les valeurs des pistes (`RUNS`) ne bougent pas pendant la semaine** (spec : piste noire fixe). Le bloc « Calibrage » de l'Espace parents sert à décider avant la semaine suivante, pas à corriger en cours.
7. **La Grande Surprise n'est décrite nulle part** dans le code ni le dépôt : l'écran dit seulement « Parles-en à papa ! ».

## 6. Faire une mise à jour — recettes

Toujours : photographier les nouvelles leçons → écrire le contenu dans `data.js` → générer l'audio si besoin → ouvrir `tests.html` → tester à la main sur tablette et téléphone → publier.

**Tester en local**
```powershell
py -m http.server 8765
```
puis http://localhost:8765 (le site) et http://localhost:8765/tests.html (la vérification).

Attention au cache : `tests.html` recharge toujours la dernière version de `data.js` et `games.js`, mais le site lui-même peut garder l'ancienne. Après une modification, recharger le site avec **Ctrl+F5**. En ligne, GitHub Pages peut servir l'ancienne version pendant une dizaine de minutes.

**Ajouter des mots de dictée** (nouveau Texte 10, par exemple)
1. Dans `data.js` (bloc `AUDIO_DATA.dictee`) ou `data2.js` (bloc `S2DATA.words`), ajouter une ligne par mot : `{"id":"<unique, sans accent>","t":10,"s":<1|2|3 étoiles>,"w":"<bonne orthographe>","cat":"<nom|verbe|adj|mot>","say":"<ce que dit la voix>","gap":"<le mot avec [le segment piège]>","alt":["<faux 1>","<faux 2>","<faux 3>"],"tip":"<astuce facultative>"}`. `alt` contient seulement les segments faux (`""` = rien). Le bloc doit rester du **JSON valide** (guillemets doubles, pas de virgule finale).
2. Générer les enregistrements manquants (seuls les nouveaux sont créés) :
   ```powershell
   py -m pip install edge-tts
   py tools/make_audio.py
   ```
3. Dans `games.js`, ajouter le jeu : `{ id: 'dictee10', world: 'echo', emoji: '…', title: 'Dictée — Texte 10', desc: '…', make: makeDictee(10) }`.

**Ajouter une leçon au Grand Quiz** : ajouter des lignes `{q, a, o:[3 fausses], e}` dans `QUIZ` (`data.js`). Le quiz en tire 12 au hasard.

**Ajouter des phrases** : `CC` (compléments, `[[groupe]]` entre doubles crochets), `SV` (accords, `▢` à la place du verbe), `SUJET`, `CONJ` (un verbe = ses 6 formes + 4 fausses formes plausibles).

**Ajouter un jeu** : écrire une fonction `makeXxx()` qui renvoie un tableau de questions (utiliser `mc(prompt, bonne, [fausses], {explain, visual, order})`), puis une ligne dans `GAMES` avec un `world` existant. Le jeu apparaît dans son monde ; l'ajouter à `MISSIONS` s'il doit être dans la mission du jour.

**Ajouter un monde** : une ligne dans `WORLDS` (`id`, `name`, `emoji`, `color`, `story`) ; la page d'accueil le montre tout seul.

**Nouvelles missions** (une nouvelle semaine) : ajouter `3: [...]`, `4: [...]` dans `MISSIONS` et les onglets dans `renderHome()` (aujourd'hui `[1, 2]`).

**Saison 2 : portes, verbes, phrases, pistes** (tout dans `data2.js`)
- Une porte : `{"id":"g49","s":"<phrase avec ▢>","a":"<c'est|s'est|ces|ses|sait|sais>","e":"<explication>","say":"<la phrase complète>"}` ; au moins 6 portes par forme.
- Un verbe : `VERBS.<infinitif> = { f: [6 formes], near: [6 × 3 formes proches] }` ; une phrase de verbe dans `VSENT` : `{s, v, p (0 = je … 5 = ils), src}`.
- Une dictée de phrase : `{"id","game":"d6a|d6b|d7|d3","text":"… {0} … {1}","targets":[{a, o:[fausses], e}],"say"}` ; `text` avec les bonnes réponses doit redonner `say` exactement.
- Une piste : une ligne de `RUNS` (`course`, `level`, `limit` secondes, `start`, `finish`, `pace`, `carrot`, `bonus`) et une ligne dans `RUN_GAMES` (`games2.js`). Champs facultatifs : `min` (pas de victoire avant cette question, l'avance plafonne à `finish` ; une ligne sans `min` marche comme avant), `fixed` + `maxFalls` (longueur fixe, perdue à la chute `maxFalls + 1`, sans avance ni poursuivant : le hors-piste), `divisors` et `gap` (les ours). Un bonus de victoire payé une fois par jour : ajouter l'id à `BONUS_ONCE_A_DAY` (`data2.js`).
- Les journées : `S2_DAYS` dans `games2.js` (date et liste des jeux).
- Après tout ajout : `review.html` montre le contenu tel qu'il sera joué, pour une relecture.

**Ajouter un accessoire** : une ligne dans `ITEMS` (`id`, `name`, `slot`, `price`, `emoji`) et sa couche dans `rabbitSVG()` (`${isOn('<id>') ? `<g class="acc">…</g>` : ''}`). Le total d'étoiles maximum et le rang se recalculent seuls ; ajuster les seuils de `rank()` si on ajoute beaucoup de jeux. Les objets d'hiver portent `season:2` ; leur couche est dans `lanexSVG()` (`app2.js`), qui porte aussi toutes les couches de la saison 1. La Tenue des Étoiles porte `season:'etoiles'` (sa propre section du Terrier) et deux emplacements nouveaux, `body` et `boots`. Ordre des couches : combinaison sous l'écharpe, la cape et le pendentif ; bottes par-dessus la combinaison ; skis en dernier. Vérifier une nouvelle couche avec les anciens objets et 0, 9 et 10 queues, à 60 px de large.

**Publier** : commit puis push sur `main` ; GitHub Pages met le site à jour en une minute environ. Vérifier en ligne (`curl` sur la page et sur un mp3). Le mode de publication à suivre (branche et pull request, ou directement `main`) est une décision du vault (R4), pas de ce fichier.

## 7. Pistes pour la suite (idées, rien n'est décidé)

- **Une version pour Sarah** : même moteur, autre animal et autre clé de stockage, consignes lues à voix haute, moins de texte, gros boutons.
- **Le kit réutilisable** (R2 dans le vault) : extraire le moteur, le lapin, l'Espace parents, `make_audio.py` et `tests.html` dans un dépôt modèle, pour qu'une nouvelle série soit seulement un nouveau `data.js`.

## 8. Saison 2 : la Station des Neiges

L'histoire de la saison 2 est tenue dans le vault (`stories/pirouette_s2.md`) ; ceci en est la copie.

**L'histoire.** L'hiver est arrivé sur la Forêt des Nombres. Une nuit d'étoiles, Pirouette se réveille changée : pelage noir, yeux violets, une goutte d'améthyste au cou. Elle découvre qu'elle est **une Lanex**, un lapin magique de la lignée des renards des étoiles. Les Lanex font pousser **des queues étoilées**, une à chaque grand exploit ; les plus sages en ont **neuf**. **Goupil**, le renard, rôde entre les sapins et voudrait les attraper. Là-haut, la **Station des Neiges** : le moniteur, **Monsieur Chamois**, garde un grand coffre doré, **la Grande Surprise**, qu'il n'ouvre que pour l'élève qui descend **les deux pistes noires** sans presque tomber. Pirouette est **elle** dans toute la saison 2. La révélation se joue une fois, à la première ouverture (`#lanex`, image `img/lanex.jpg`).

**Les parcours.** Le **Slalom des Mots** (mots des Textes 5 à 9 et portes *c'est / s'est*, *ces / ses*, *sait / sais*) et le **Géant des Verbes** (12 verbes au présent) ont chacun trois pistes 🔵 🔴 ⚫, avec l'avalanche derrière. Dans la forêt, la **Course du Renard** 1, 2, 3 (tables). La **piste des erreurs** ne reprend que ce qui a été raté.

**Le moteur des courses** (`runInit`, `runAnswer`, `runChase` dans `games2.js`) : bonne réponse = + les secondes entières qui restent ; erreur ou temps écoulé = −5, la règle s'affiche, le chrono s'arrête, on touche pour repartir, et la question revient plus tard dans la course. Après chaque question, le poursuivant avance de son rythme. Gagné à l'avance d'arrivée, perdu à 0.

| Piste | Temps | Départ | Arrivée | Rythme | 🥕 par réponse | Bonus victoire |
|---|---|---|---|---|---|---|
| Renard 1 / 2 / 3 | 10 s | 10 | 50 | 2 / 2,5 / 3 | 1 / 2 / 3 | 10 / 20 / 30 (renard 3 : à la première victoire du jour seulement, depuis le 15/12) |
| Slalom et Géant bleus | 15 s | 25 | 60 | 6 | 1 | 10 |
| Slalom et Géant rouges | 15 s | 25 | 60 | 4 | 2 | 20 |
| Slalom et Géant noirs (on tape) | 20 s | 25 | 60 | 6 | 3 | 30 |

**Tirage sans répétition** (`peek`, `noteSeen`, `noteResult` dans `games2.js`) : chaque réserve (faits du renard, mots par piste, portes, formes de verbes, phrases de verbes) est un tour mélangé gardé dans la sauvegarde (`bags`) ; une question ne revient qu'une fois toutes les autres de sa réserve montrées, et un nouveau tour commence par celles vues il y a le plus longtemps (`recent`). Un mot vu en bleue sort aussi des réserves rouge et noire. **Seule exception, une question ratée** : elle revient dans la même course, trois questions plus loin, puis dans les premières de la course suivante (`due` = 2, −1 par bonne réponse ; au plus 6 ratées par course, 4 portes). `tests.html` le vérifie sur 8 courses de suite.

Une question reposée ne rapporte pas de carotte. Étoiles : 3 = gagnée avec 2 chutes au plus ; 2 = gagnée ; 1 = la moitié de l'avance d'arrivée atteinte.

**Ouvertures.** Rouge après la bleue gagnée ; renard 2 après renard 1, etc. **La noire s'ouvre quand la rouge du même parcours est gagnée avec 1 chute au plus**, sans date. **Neuf queues** : une par course gagnée (3 renards, 3 slaloms, 3 géants), une seule fois chacune ; « Pirouette est une Lanex aux neuf queues ! » à la neuvième. **La Grande Surprise** : les deux noires gagnées avec 3 chutes au plus ; elle est datée et l'Espace parents affiche « Grande surprise débloquée le … ».

**Boutique d'hiver** : écharpe 50 · bonnet 80 · moufles 110 · lunettes de ski 150 · luge 200 · skis 280 · traîneau 400 🥕. Les objets de la saison 1 restent et vont sur la Lanex.

**Journées** (`S2_DAYS`, environ 35 à 40 minutes avec un rappel de maths de la saison 1) : lundi `renard1, slalom_bleu, geant_bleu, d6a, pronoms, gj, chasse` · mardi `renard2, slalom_rouge, geant_rouge, d6b, jenous, onom, angles` · mercredi repos · jeudi et vendredi : revus le 15 décembre, voir « Après le coffre » plus bas. La journée se choisit toute seule d'après la date.

**Espace parents.** Journal des courses (chutes, temps médian, justesse, ratés), bloc **Calibrage** (par parcours : victoires, temps médian, justesse, et la chance de gagner la noire simulée avec ses chiffres ; sans noire jouée, on part de la rouge avec un temps × 1,3 pour taper), liste des ratés, compteur de queues. Un champ **e-mail** (gardé sur l'appareil) pré-adresse le bilan : le bouton « ✉️ Envoie ton bilan » apparaît sur l'accueil quand la mission du jour est finie ; il ouvre un e-mail prêt, il reste à appuyer sur Envoyer.

**Chances de gagner** (spec § 2, vérifiées par `tests.html` avec un temps de réponse log-normal) : à 5 s et 90 % justes, renard 1 / 2 / 3 ≈ 84 / 71 / 48 % ; piste noire à 9 s, 90 / 80 / 70 % justes ≈ 97 / 76 / 34 % ; ours 1 / 2 / 3 ≈ 96 / 87 / 37 %.

### Après le coffre (extension du 15 décembre)

Tenue dans le vault, `stories/pirouette_s2.md`, section « Après le coffre » ; ceci en est la copie.

> Le coffre de Monsieur Chamois est ouvert, mais la montagne n'a pas dit son dernier mot. Derrière la dernière piste noire commence **le Hors-piste** : une neige que personne n'a jamais touchée. Les portes y sont faites des erreurs que Pirouette a laissées derrière elle. Celle qui les franchit toutes, ou presque, voit pousser une queue que les vieux livres ne connaissent pas : **la queue d'or**.
>
> La même nuit, un trou d'étoiles s'ouvre au-dessus de la station : **le Vortex intersidéral**. Les ours polaires des constellations y patinent. **Flocon**, l'ourson de la Petite Ourse, **Boréale**, la Grande Ourse, et **Polaris**, le géant de l'Étoile polaire. Pour leur échapper, il faut savoir partager : chaque division juste donne de l'avance.
>
> Et dans le Terrier, une malle est tombée du ciel : **la Tenue des Étoiles**. Six pièces. Les skis sont taillés dans la Voie lactée.

Une courte scène se joue une fois, à la première ouverture après la mise à jour (`#ciel`, `S.seenVortex`) : le ciel s'ouvre, deux boutons, « Voir le Hors-piste » et « Entrer dans le Vortex ».

**Le Hors-piste** (`hors_piste`, monde `station`, ouvert par la Grande Surprise). 20 portes exactement, toutes à taper ; 30 s par question, temps écoulé = chute, la vitesse ne rapporte rien ; gagné à la 20e avec 3 chutes au plus, perdu à la 4e chute (l'avalanche avance d'un cran par chute). Une question ratée ne revient pas dans la même descente. Étoiles : 3 = gagné avec 0 ou 1 chute ; 2 = gagné ; 1 = perdu avec au moins 10 justes. 4 🥕 par bonne réponse, 40 pour la victoire (une fois par jour). Première victoire : **la queue d'or**, gardée à part (`S.goldTail`), jamais dans `S.tails` ni `TAIL_RUNS` (les « / 9 » en dépendent).
- *Les questions* (`horsPisteKeys`) : ses erreurs (`S.miss` et les mots de `S.words` avec `wrong > 0`), d'abord celles pas encore tapées juste aujourd'hui, les plus ratées en tête, puis celles déjà tapées juste aujourd'hui ; s'il en manque, des mots ★★★, puis ★★, puis des formes de verbes, jamais vus d'abord.
- *Guérison* : une erreur tapée juste au hors-piste **deux jours différents** sort du tirage et `S.miss[clé]` passe à 0 ; les jours sont dans `S.hpOk`. Un nouveau raté, dans n'importe quel jeu, efface ses jours.
- *Les dictées de phrases* écrivent maintenant leurs ratés : chaque cible fausse au premier passage ajoute 1 à `S.miss['p:<id phrase>:<n° cible>']`. Au hors-piste, la phrase est montrée avec ce seul mot en blanc ; sur la piste des erreurs, avec les choix de la dictée. `review.html` les montre tous.

**Le Vortex intersidéral** (monde `vortex`, ours polaire en SVG, pas l'émoji). Trois ours, le moteur des courses avec le champ `min` = 15 :

| Course | Divisions | Temps | Départ | Arrivée | Rythme | 🥕 | Bonus (1×/jour) |
|---|---|---|---|---|---|---|---|
| `ours1` Flocon | par 2, 3, 4, 5, 10 (45) | 12 s | 15 | 60 | 3 | 2 | 10 |
| `ours2` Boréale | par 2 à 10 (81) | 12 s | 15 | 60 | 4 | 3 | 20 |
| `ours3` Polaris | par 2 à 10, une sur deux en « 7 × ? = 56 » | 12 s | 15 | 60 | 5 | 4 | 30 |

Ouvertures : `ours1` après `renard3`, puis l'un après l'autre. Divisions exactes seulement, clé `d:<c>÷<diviseur>` (la forme à trou a la même clé). Les 6 premières questions : ses ratées dues, puis ses faits les plus ratés ou lents ; le reste au tirage sans répétition (sac `ours`). **La réponse ne compte qu'au ✓** (`keypadStep`), sinon on essaierait les chiffres un par un. Statistiques à part, `S.divs` (jamais dans `S.facts`) ; une clé `d:` est ignorée par la piste des erreurs et le hors-piste. Chaque ours battu allume une constellation au Terrier (`S.stars3`) ; pas de queue. Les rythmes sont une première estimation, à fixer quand elle aura joué.

**La Tenue des Étoiles** (au Terrier, au-dessus de la boutique d'hiver) : bâtons de comète 120 · casque de givre étoilé 180 · masque d'aurore boréale 260 · combinaison de la Nuit 450 · bottes de sept lieues 650 · skis de la Voie lactée 1 000 🥕 (2 660 en tout). Une barre « 90 / 260 🥕 » tant qu'une pièce n'est pas achetable. Les six portées : aurore derrière Pirouette, étoiles dans son sillage, titre « Lanex des Étoiles ». Seulement l'apparence : aucune pièce ne change un temps, une avance ou une chute.

**Journées, révisées** : jeudi `ours1, ours2, hors_piste, d7, expr, polygones` · vendredi `ours3, hors_piste, d3, devin, cercle`. Le ✅ du hors-piste veut dire « joué aujourd'hui avec au moins 1 étoile ».

**Courses laissées en route** : la course en cours est gardée dans `S.openRun` après chaque réponse. Si on la retrouve (on quitte, on lance une autre course, on recharge la page), elle est notée « abandonnée · 6 questions · 2 chutes » : comptée dans les parties et la justesse, jamais comme victoire ou défaite, sans étoile.

**Le bilan** ajoute une ligne Hors-piste (descentes, meilleur nombre de chutes, erreurs à guérir, guéries), le Vortex dans le Calibrage, les divisions à revoir, les constellations, la queue d'or et la Tenue. **L'e-mail** donne aujourd'hui et la veille en entier, une ligne par jour plus ancien (le lien `mailto:` grandit chaque jour et certaines messageries coupent les longs) ; l'Espace parents garde tout.

**Champs ajoutés à la sauvegarde** (valeur par défaut dans `DEFAULT` et `migrate()`, rien de renommé) : `hpOk`, `goldTail`, `openRun`, `divs`, `stars3`, `seenVortex`.
