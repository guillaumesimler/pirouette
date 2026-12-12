# Pirouette — l'histoire, la conception et comment la faire évoluer

Ce document sert à reprendre le site d'une session à l'autre sans tout redécouvrir. Il décrit ce qui **existe** (l'histoire, les mécanismes, les règles à ne pas casser) et la **marche à suivre** pour une mise à jour. Le dossier côté vault (`70_personal/revision-games/`) pointe ici ; il ne recopie rien.

Première version : décembre 2026, pour deux jours de révision à la maison (CM1), d'après les leçons 6 à 10 et 15 et les dictées des Textes 8 et 9.

---

## 1. L'histoire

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

- `index.html` charge trois scripts, dans cet ordre : `data.js` (le **contenu**), `games.js` (les **générateurs** de questions, le catalogue `WORLDS` / `GAMES` / `MISSIONS`), `app.js` (l'**interface**, Pirouette, la boutique, l'Espace parents). Aucun build.
- **Une question** est un objet : `{type:'choice', prompt, options, answer, explain, visual?, audio?, say?, order?, labels?}` ou `{type:'grid', numbers, correct, explain}`. Le moteur l'affiche, corrige, montre l'explication. Les figures (angles, polygones, cercle) sont des SVG générés au hasard à chaque partie.
- **Pirouette** est un SVG dans `rabbitSVG()` ; chaque accessoire est une couche affichée si l'objet est porté. Humeurs CSS : `idle`, `happy` (saut), `sad` (secoue la tête), `dance`.
- **L'audio** : `audio/<id>.mp3`, généré par `tools/make_audio.py` (voix `fr-FR-DeniseNeural`, vitesse −15 %) à partir du bloc JSON `AUDIO_DATA` de `data.js`. Si un fichier manque, le navigateur lit le mot avec sa propre voix.
- **La progression** : tout est dans `localStorage`, clé **`pirouette.v1`**, sur l'appareil de l'enfant. L'Espace parents (`#parents`) montre le journal daté, les tables lentes ou fausses, les mots à revoir, et le bouton « Envoyer le bilan ».

## 5. Règles à ne pas casser

1. **Ne jamais changer la clé `pirouette.v1`**, ni le nom du dépôt ou de la page : l'enfant perdrait ses carottes, ses étoiles et ses accessoires, et l'icône de l'écran d'accueil ne marcherait plus. Tous les sites sous `guillaumesimler.github.io` partagent le même stockage : un nouveau site prend une **autre** clé.
2. **Garder les `id` des jeux et des mots** : les scores et les statistiques y sont attachés. On ajoute, on ne renomme pas.
3. **Dictée : une seule orthographe juste parmi les quatre.** Les trois fausses ne doivent jamais être un vrai mot qui se prononce pareil (pas « point » pour « poing », pas « glissé » pour « glisser »). Pour un mot ambigu, faire dire une petite phrase (`say`) ou changer la consigne (`prompt`, comme pour « est-ce »).
4. **Seulement des prénoms et le niveau de classe** dans le dépôt, qui est public. Aucun résultat ne quitte l'appareil sans le geste d'une personne (le bouton de bilan).
5. **Lancer `tests.html` après chaque modification** (voir § 6) : il doit afficher « 0 problème ».

## 6. Faire une mise à jour — recettes

Toujours : photographier les nouvelles leçons → écrire le contenu dans `data.js` → générer l'audio si besoin → ouvrir `tests.html` → tester à la main sur tablette et téléphone → publier.

**Tester en local**
```powershell
py -m http.server 8765
```
puis http://localhost:8765 (le site) et http://localhost:8765/tests.html (la vérification).

Attention au cache : `tests.html` recharge toujours la dernière version de `data.js` et `games.js`, mais le site lui-même peut garder l'ancienne. Après une modification, recharger le site avec **Ctrl+F5**. En ligne, GitHub Pages peut servir l'ancienne version pendant une dizaine de minutes.

**Ajouter des mots de dictée** (nouveau Texte 10, par exemple)
1. Dans `data.js`, bloc `AUDIO_DATA.dictee`, ajouter une ligne par mot : `{"id":"<unique, sans accent>","t":10,"s":<1|2|3 étoiles>,"w":"<bonne orthographe>","say":"<ce que dit la voix>","opts":["<faux 1>","<faux 2>","<faux 3>"],"tip":"<astuce facultative>"}`. Le bloc doit rester du **JSON valide** (guillemets doubles, pas de virgule finale).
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

**Ajouter un accessoire** : une ligne dans `ITEMS` (`id`, `name`, `slot`, `price`, `emoji`) et sa couche dans `rabbitSVG()` (`${isOn('<id>') ? `<g class="acc">…</g>` : ''}`). Le total d'étoiles maximum et le rang se recalculent seuls ; ajuster les seuils de `rank()` si on ajoute beaucoup de jeux.

**Publier** : commit puis push sur `main` ; GitHub Pages met le site à jour en une minute environ. Vérifier en ligne (`curl` sur la page et sur un mp3). Le mode de publication à suivre (branche et pull request, ou directement `main`) est une décision du vault (R4), pas de ce fichier.

## 7. Pistes pour la suite (idées, rien n'est décidé)

- **La semaine d'Elena** : un sixième monde ou une « Saison 2 » (Pirouette et la forêt d'hiver), en gardant la clé et les carottes acquises ; un « boss » final par monde qui mélange ses jeux ; de nouveaux objets au-dessus de 200 🥕 (traîneau, écharpe) pour garder l'envie.
- **Une version pour Sarah** : même moteur, autre animal et autre clé de stockage, consignes lues à voix haute, moins de texte, gros boutons.
- **Le kit réutilisable** (R2 dans le vault) : extraire le moteur, le lapin, l'Espace parents, `make_audio.py` et `tests.html` dans un dépôt modèle, pour qu'une nouvelle série soit seulement un nouveau `data.js`.
