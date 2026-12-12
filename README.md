# Pirouette, le lapin magique 🐰

Révisions de CM1 en jeux, site statique sans build. **Saison 2 : la Station des Neiges** (Textes 5 à 7, courses contre l'avalanche et le renard, Pirouette devient une Lanex). La saison 1 (leçons de Toussaint) reste jouable.

| Saison 2 | Jeux |
|---|---|
| ⛷️ Station des Neiges | Slalom des Mots et Géant des Verbes, pistes bleue / rouge / noire · Piste des erreurs |
| 🦊 Forêt d'hiver | Course du Renard 1, 2, 3 (tables) |
| 🧊 Grotte de l'Écho gelée | Dictées de phrases Textes 6 et 7 · g / ge / j · on / om |
| ❄️ Jardin sous la neige | Pronoms · Je ou nous ? |
| 📜 Grimoire d'hiver | Expressions de Rémi · Devinettes |

| Saison 1 | Jeux |
|---|---|
| 🌳 Forêt des Nombres | Chasse aux multiples · Multiple ou pas ? · Tables · Défi chrono (15 tables, vert < 5 s, jaune < 10 s) |
| 🏰 Château des Formes | Angles · Polygones · Cercle |
| 🌸 Jardin des Mots | Verbes irréguliers · Compléments circonstanciels · Sujet/verbe |
| 🎧 Grotte de l'Écho | Dictées Texte 8 et 9 (audio) · Son on/en/an/in · Défi ★★★ |
| 📖 Grimoire | Grand Quiz de toutes les leçons |

- Contenu : `data.js` (saison 1), `data2.js` (saison 2, table `RUNS`). Moteur : `games.js`, `games2.js`. Interface : `app.js`, `app2.js`.
- Progression stockée dans le navigateur (`localStorage`). « Espace parents » : journal daté des parties, tables et mots à revoir, bouton « Envoyer le bilan » (partage WhatsApp/SMS/e-mail).
- Audio : `python tools/make_audio.py` (voix fr-FR-DeniseNeural via `edge-tts`) crée les `audio/*.mp3` manquants à partir de `data.js` et `data2.js`.
- Test local : `py -m http.server 8765` puis http://localhost:8765 ; vérification automatique : http://localhost:8765/tests.html (doit afficher « 0 problème ») ; relecture du contenu : http://localhost:8765/review.html.
- **Histoire, règles et recettes de mise à jour : [STORY.md](STORY.md)** — à lire avant toute modification.
