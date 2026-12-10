# Universal Travel Translator

An Android-first, installable Web/PWA travel communication assistant with offline phrase cards, cultural tone guidance, emergency phrases and a lightweight translation interface.

## Current foundation
- Offline phrasebook and cultural guidance stored locally in the app.
- Installable PWA shell with service-worker caching.
- Language, situation and tone selectors.
- Android packaging workflow (Capacitor + GitHub Actions).
- GitHub Pages deployment workflow.

## Honest offline status
The phrasebook, saved interface and included templates work offline after the app has been loaded once. General-purpose neural translation, speech recognition, speech synthesis and camera OCR are **not yet included**; browser speech features may require internet or device-specific support. Downloadable language/model packs are a later phase and must be tested on target devices.

## Development
`npm install`
`npm run dev`

## Build
`npm run build`

## Android
The GitHub Actions workflow creates the Android project in CI, builds a debug APK and uploads it as an artifact. Open the Actions tab to download it after a successful run.
