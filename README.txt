OFFSHORE ENGLISH ACADEMY — SMCP / PROGRESSIVE MARITIME ENGLISH UPDATE
TRAIN. COMMUNICATE. LEAD. BE READY.

PACKAGE CONTENTS
- index.html: course interface, Spanish word help, section translation, audio playback, microphone practice, comprehensive exams and manual lesson completion
- assessment-engine.js: compatible assessment helper; the new comprehensive lesson exam is rendered by index.html
- sw.js: service worker cache v14 for the app, all 16 lesson data files, assets and offline shell
- manifest.webmanifest: original installable PWA identity
- course-data1.js through course-data16.js: all 16 modules and 128 lessons, revised
- SMCP_REFERENCE_NOTES.txt: course mapping to the supplied IMO SMCP manual and page references
- CHANGELOG-2026-12-09.txt: summary of modifications
- assets/: original vessel cover, icons and module photographs
- course-data.js: original support file retained

WHAT THIS UPDATE CHANGES
1. SMCP FOUNDATION
   - Course communication is based on the IMO Standard Marine Communication Phrases (SMCP) manual supplied with this update.
   - Training emphasizes short, factual, unambiguous messages, explicit requests and answers, repetition, correction, message markers, numbers, positions, bearings, courses, distances, speed and UTC time.
   - Practical contexts include bridge/watch handover, onboard communication, VHF/VTS, offshore installations, platform/PSV operations, safety, fire, damage control, SAR, cargo handling, loading/unloading, stowage and securing, passenger transfer, inspections and DP communication.
   - The SMCP is a communication reference, not a technical operating manual. Real operations remain governed by the vessel SMS, Master's orders, company procedures and applicable regulations.

2. NEW VOCABULARY
   - Each of the 128 lessons has five lesson-specific vocabulary items / operational collocations.
   - Every lesson has five terms. The 640 lesson placements draw from 315 distinct maritime terms; exact terms do not repeat in the immediately previous lesson, and some return later for spaced reinforcement.
   - Existing module glossaries of 15 terms per module, their Spanish meanings, pronunciation guides and onboard examples are retained.
   - The module glossary remains separate from the rotating lesson vocabulary. Lesson-specific terms are drawn from practical maritime, offshore and onboard contexts.
   - Useful expressions now display English and Spanish together.

3. PRACTICAL, PROGRESSIVE GRAMMAR
   - Every lesson has a different new grammar focus: 128 distinct micro-focuses.
   - Grammar was selected for actual shipboard communication: duties, status reports, instructions, requests, permissions, obligations, incident timelines, maintenance, safety limits, DP, VTS, cargo, passenger transfers, interviews and urgent communication.
   - Each lesson shows the grammar already learned in earlier lessons and provides integrated examples using previous structures.
   - Later speaking, writing and exam tasks require combining new grammar with earlier grammar.
   - Low-value general grammar topics are not treated as a priority unless they support a real onboard communication task.

4. DIALOGUE AND TRANSLATION
   - Each lesson contains a six-turn operational model dialogue with a relevant crew member, technician, DPO, OOW, platform contact, coxswain, shore contact or interviewer.
   - Tap an English word to reveal its Spanish meaning. Known vocabulary is available locally; other words can be translated online and cached on the device.
   - Each lesson section also has an optional full-section Spanish translation. Online translations are cached for later offline consultation.

5. AUDIO AND SPEAKING
   - Every Listen control now has a matching microphone/repeat control.
   - Browser speech recognition captures the spoken transcript and compares recognised words with the target phrase.
   - Open responses can be spoken or typed. Online review checks grammar/spelling in the captured transcript where applicable.
   - IMPORTANT: transcript recognition is not phoneme-level pronunciation analysis. It cannot reliably identify exact mispronounced sounds, accent quality or certify pronunciation. A dedicated audio/phonetic assessment service would be required for that.
   - Microphone recognition normally requires an internet connection, HTTPS and browser microphone permission. Text-to-speech depends on the device's installed English voice.

6. READING AND WRITING
   - Reading comprehension now uses multiple-choice questions with automatic grading and explanations.
   - Writing shows a model operational report before the user's task.
   - Comprehensive exams include five Spanish messages to translate into English.
   - LanguageTool checks English grammar and spelling online and returns brief explanations and suggestions. If offline or unavailable, answers are saved as pending and do not unlock lesson completion.

7. COMPREHENSIVE EXAMS / TEST MODE
   - Every lesson has one integrated exam covering Vocabulary, Grammar, Dialogue, Reading, Speaking and Writing.
   - Dialogue/speaking requires at least five user responses; this update provides six dialogue turns plus a final operational report.
   - Exam questions and prompts are contextualized to the lesson, with answer choices shuffled. Test questions are separate from the study examples.
   - When the exam starts, the study tabs and study material are hidden. They return after the exam is submitted.
   - The final lesson includes a cumulative Master interview assessment for offshore operations in Saudi Arabia, with 16 grammar questions spanning structures taught throughout the course.
   - Hiding study content is an anti-copying aid, not secure exam protection: this is a client-side offline PWA, so a technically experienced user could still inspect local source files.

8. MANUAL LESSON COMPLETION
   - Opening a lesson or starting a test does not mark it complete.
   - The user must manually press “MARK LESSON AS COMPLETED” and confirm that the lesson has been understood.
   - The existing online writing/speaking review gate remains: pending/offline work does not unlock completion.

PROGRESS AND DATA PRESERVATION
- Existing progress keys are retained: oea_done, oea_stats, oea_reviews, oea_pending and oea_translation_cache_v1.
- Existing local lesson-completion records and points are not reset by this package.
- New word translations use oea_word_translations_v1. New comprehensive exam results use oea_exam_<module>-<lesson>.
- Do not clear browser site data if you want to preserve progress, saved reviews and translations.

INSTALL / UPDATE IN GITHUB PAGES
1. Extract this ZIP.
2. Open the folder OFFSHORE-ENGLISH-ACADEMY inside the extracted package.
3. Upload/replace the CONTENTS of that folder in the ROOT of the existing GitHub repository.
4. Ensure index.html, sw.js, assessment-engine.js, manifest.webmanifest, README.txt, course-data1.js through course-data16.js and assets/ are in the repository root.
5. Do not upload the outer folder as a nested directory.
6. Wait for GitHub Pages deployment to finish, then open the site in Chrome and refresh. The service worker cache is now v14 and will update automatically. Do not delete site data or local storage.

IMPORTANT OPERATIONAL DISCLAIMER
This is English-language training. SMCP phrases help make maritime communication clear and standardized; they do not replace the vessel SMS, Master's orders, company procedures, equipment manuals, emergency plans, COLREGs, ITU radio procedures or applicable regulations. Never use a language exercise as an operational instruction.
