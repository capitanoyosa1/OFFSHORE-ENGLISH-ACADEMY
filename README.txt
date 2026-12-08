OFFSHORE ENGLISH ACADEMY — COMPLETE UPDATE
TRAIN. COMMUNICATE. LEAD. BE READY.

PACKAGE CONTENTS
- index.html: main course interface, audio playback, speaking and writing review, translations and lesson controls
- assessment-engine.js: independent scored tests for vocabulary, dialogue, reading and grammar in every lesson
- sw.js: updated offline cache for the application, assessment engine, assets and all 16 modules
- manifest.webmanifest: installable PWA identity
- course-data1.js through course-data16.js: original 16 modules / 128 lessons
- assets/: original ship cover and application icons
- course-data.js: retained original support file; do not delete

WHAT WAS UPDATED
1. AUDIO: global text-to-speech controls are now wired to module vocabulary, lesson vocabulary terms and examples, useful phrases, scenario, every dialogue line, full reading, every comprehension question, grammar explanation and examples, every speaking prompt and instruction, writing task, model answer, Knowledge Check questions and answer choices, plus the independent section tests. The player uses English voices, starts playback directly from the tap, splits long passages into short chunks, cancels previous speech, supports STOP, resumes a paused engine, and reports playback errors. Audio depends on the device/browser having an English text-to-speech voice installed and enabled. Open the PWA in an up-to-date browser (preferably Chrome on Android). If the phone has no English TTS voice, install/enable one in Android Settings > Text-to-speech output.
2. SECTION TESTS: vocabulary, dialogue, reading and grammar now each have their own scored test within the corresponding lesson section. Scores are stored locally under oea_section_tests_v1. The original lesson Knowledge Check remains available.
3. SPEAKING: speech recognition is used where supported by the browser and permission is granted. The app compares the recognised transcript with the lesson sample and points out that this is an estimate. It is NOT a phonetic/accent assessment and cannot reliably identify every mispronounced sound. Browser speech recognition normally needs internet and HTTPS.
4. WRITING: LanguageTool checks English grammar and spelling online and returns detected issues, explanations and suggested replacements. If offline or the service is unavailable, the answer is saved as pending. Pending work does not unlock lesson completion.
5. COMPLETION: a lesson is unlocked only after both writing and speaking reviews have status DONE. Pending answers remain locked until reviewed online.
6. SPANISH SUPPORT: English remains the main language. Per-section translation controls and Spanish study help are retained.

IMPORTANT LIMITATIONS
- Speech playback depends on the device's installed TTS engine; this package cannot install Android voices.
- Speech recognition support varies by browser/device and often requires internet. A transcript similarity score is not a true phonetic pronunciation score.
- LanguageTool is an external online grammar service. The app does not claim to validate operational correctness or maritime procedures.
- The new section test engine generates objective questions from the lesson's existing vocabulary, dialogue, reading and grammar data. Reading questions are based only on statements present in the lesson text.

PROGRESS AND DATA
The original course data and design are retained. Existing local progress keys remain unchanged: oea_done, oea_stats, oea_reviews, oea_pending and oea_translation_cache_v1. New section test scores use oea_section_tests_v1. Do not clear browser site data if you want to preserve progress and translations.

REPLACING FILES IN GITHUB
1. Extract this ZIP.
2. Open the extracted OFFSHORE-ENGLISH-ACADEMY-main folder.
3. Upload/replace ALL files and folders from inside that folder in the ROOT of the existing GitHub repository.
4. In particular, make sure assessment-engine.js is uploaded, along with index.html, sw.js, manifest.webmanifest, README.txt, course-data1.js through course-data16.js, course-data.js and the assets folder.
5. Do not upload the outer folder as a nested directory. The index.html file must remain in the repository root.
6. After GitHub Pages finishes deploying, open the site online and refresh it. The new service worker uses cache v11. Do not delete browser site data; the cache is refreshed automatically. If an old version remains visible, close the installed PWA, open the site in Chrome, refresh twice, then reopen it.

For actual vessel operations, always follow the vessel SMS, Master's orders and company procedures. This app is language training, not operational or certification guidance.


AUDIO TEST NOTE
The application code can verify that each control is connected to the corresponding text and that the browser speech engine is invoked. Actual sound output still depends on the Android/iOS text-to-speech engine, installed English voice, device media volume and browser support. Test the voice on the phone after deployment.
