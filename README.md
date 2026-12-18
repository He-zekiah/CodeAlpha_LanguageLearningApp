# LinguaPath – Language Learning App

Duolingo-style language learning app (Yoruba, Spanish, French): lesson path, hearts, XP, daily goal, streak,
flashcards with pronunciation and text-to-speech, quizzes, and sound effects. Installable as a PWA.

## Run
Serve the folder over HTTP (needed for the service worker), e.g. `python3 -m http.server 8000`, then open http://localhost:8000.
Or enable GitHub Pages on the repo and open the Pages link.

## Data storage
Progress is saved in `localStorage`. Optional Firebase sync (Auth + Firestore):
1. Create a Firebase project, add a Web app, and paste its config into `firebase-config.js`.
2. Enable Authentication > Google (and Anonymous), and create a Firestore database.
3. Firestore rules: `match /users/{uid} { allow read, write: if request.auth.uid == uid; }`

## Notes
Speech uses the browser's text-to-speech; some devices have no Yoruba voice, so a pronunciation guide is always shown.

## Recorded audio (recommended for Yoruba)
Browser text-to-speech has no Yoruba voice, so the app plays real recordings when they exist and falls back to
text-to-speech when they don't. Record each word (ask a native speaker), save as MP3 into `audio/` using the
file names listed in `audio-list.csv` (for example `yo_Vocabulary_0.mp3`), and commit them. No code changes needed.

After adding recordings for a language, add its code to `const RECORDED=[]` in `index.html` (for example `['yo']`).
