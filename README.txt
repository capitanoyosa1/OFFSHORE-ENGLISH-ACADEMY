OFFSHORE ENGLISH ACADEMY — V3.1 UPDATE
TRAIN. COMMUNICATE. LEAD. BE READY.

PACKAGE CONTENTS
- index.html: lesson interface, section-by-section Spanish translation and learning checks
- manifest.webmanifest: installable PWA identity and description
- sw.js: offline cache for the application and all course modules
- course-data1.js through course-data16.js: 16 modules / 128 lessons
- assets/: original ship cover and application icons

LANGUAGE SUPPORT
- English remains the main course language.
- Each lesson section (vocabulary, dialogue, reading, grammar, speaking, writing and test) has its own “Ver traducción de esta sección en español” control.
- The control translates the actual visible text of that section when internet is available.
- Successful translations are saved on the device and can be viewed again offline. A section not previously translated still requires an internet connection for its first translation.
- The separate Spanish guidance button provides study instructions; it is not a substitute for the section translation controls.

WRITING AND SPEAKING REVIEW
- Writing review uses LanguageTool's public English grammar endpoint when online. If offline or unavailable, the answer is saved as pending.
- Speaking practice uses browser speech recognition where supported. The displayed comparison is a text estimate, NOT a phonetic pronunciation score.
- A lesson cannot be marked complete until both writing and speaking reviews have a completed status. Pending answers must be submitted again after reconnecting.

OFFLINE USE
- The service worker caches the app shell, original assets and all 16 course-data files.
- Previously requested Spanish section translations are stored locally for offline reference. First-time translations require internet.
- Progress keys preserved: oea_done and oea_stats. Review keys: oea_reviews and oea_pending. Translation cache: oea_translation_cache_v1.
- Do not clear Chrome site data if you want to preserve progress and saved translations.

PUBLISH / UPDATE
Upload the updated index.html, README.txt, manifest.webmanifest and sw.js to the ROOT of the existing GitHub Pages repository, replacing the matching files. Keep course-data1.js through course-data16.js and the assets folder. Connect to the internet and reload the app so the new service worker can install.

For actual vessel operations, always follow the vessel SMS, Master's orders and company procedures. This app is language training, not operational or certification guidance.
