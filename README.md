# Pirouette, le lapin magique 🐰

Révisions de CM1 en jeux (leçons de Toussaint), site statique sans build.

| Monde | Jeux |
|---|---|
| 🌳 Forêt des Nombres | Chasse aux multiples · Multiple ou pas ? · Tables · Défi chrono (15 tables, vert < 5 s, jaune < 10 s) |
| 🏰 Château des Formes | Angles · Polygones · Cercle |
| 🌸 Jardin des Mots | Verbes irréguliers · Compléments circonstanciels · Sujet/verbe |
| 🎧 Grotte de l'Écho | Dictées Texte 8 et 9 (audio) · Son on/en/an/in · Défi ★★★ |
| 📖 Grimoire | Grand Quiz de toutes les leçons |

- Contenu : `data.js`. Moteur des questions : `games.js`. Interface : `app.js`.
- Progression stockée dans le navigateur (`localStorage`). « Espace parents » : journal daté des parties, tables et mots à revoir, bouton « Envoyer le bilan » (partage WhatsApp/SMS/e-mail).
- Audio : `python tools/make_audio.py` (voix fr-FR-DeniseNeural via `edge-tts`) régénère `audio/*.mp3` à partir de `data.js`.
- Test local : `py -m http.server 8765` puis http://localhost:8765 ; vérification automatique : http://localhost:8765/tests.html (doit afficher « 0 problème »).
- **Histoire, règles et recettes de mise à jour : [STORY.md](STORY.md)** — à lire avant toute modification.
