OFFSHORE ENGLISH ACADEMY
V4 AUDIT REPAIR — WORKING BRANCH

COURSE STRUCTURE
- 16 progressive modules and 128 lessons.
- 640 distinct lesson vocabulary terms (five per lesson).
- 512 lesson-specific operational phrases with Spanish support.
- 128 distinct reading passages and 128 lesson dialogues.
- 128 progressive grammar focuses.
- Five grammar assessment questions per lesson (640 total).
- Five reading comprehension questions per lesson (640 total).
- Six- or seven-line operational dialogues and five unique, lesson-specific speaking prompts per lesson.
- Lesson writing tasks and a comprehensive examination for every lesson.
- Final Master interview module focused on offshore command and operations.

LEARNING METHOD
English is the primary learning language. Spanish support is optional by section and individual word. The course develops practical maritime English, not seamanship or a substitute for operational training.
The supplied SMCP reference notes guide standard communication practice. Lesson-specific phrases and examples are original teaching material unless explicitly identified as SMCP wording.

ASSESSMENT
Five section tests are active in each lesson:
1. Vocabulary — five questions.
2. Listening — five questions with audio.
3. Dialogue — five audio-sequence comprehension questions: hear a line and select the next line.
4. Reading — five comprehension questions.
5. Grammar — five lesson-specific questions.

Each section requires at least 80%. Missed questions are tracked locally as weak topics; each previously missed item must receive two consecutive correct answers in retests before the section is considered mastered. The best section score is retained. LanguageTool issue categories from writing and speaking reviews are also tracked locally; each previously identified grammar issue must be absent in two consecutive reviews before that review gate is considered mastered. The comprehensive examination also requires all dialogue turns, a final spoken report and five written responses. The comprehensive exam objective score contains 15 questions (five vocabulary, five grammar and five reading) and is checked against an 85% pass mark; stale scores with a different question count cannot unlock a lesson. Writing and speaking transcript reviews depend on an online language service; speech recognition is not phonetic pronunciation scoring. Inline word translation is disabled during the comprehensive exam; exiting discards the unfinished attempt. The learner manually marks a lesson complete only after the required gates are satisfied.

AUDIO AND INSTRUCTOR
- English text-to-speech is available for lesson text and phrases.
- STOP cancels playback and hides the speaking bubble.
- A full-body instructor panel remains visible in lesson view; normal phrase playback changes pose and opens the speaking bubble.
- Vocabulary-term playback hides the instructor portrait and shows a topic-matched maritime scene. This is category-level imagery, not a unique photograph for every term.
- Microphone recognition requires a supported browser, permission and internet connection.

IMAGES
- The 16 module cards use 16 distinct existing image assets selected to match module subjects.
- Topic scene images are available for bridge, radio, engine, DP, deck, safety, platform, listening and technical content.
- Unique photographs for every lesson and every vocabulary term are not yet complete.
- The cover remains a static ship image; the requested looping vessel-and-waves video is still pending.

OFFLINE / PWA
- The service worker caches the app shell, 16 course-data files, assessment engine, update script, instructor resources, module-card images, icons and manifest.
- Repository-size estimate for the required offline cache: approximately 2.92 MiB, plus up to 0.46 MiB of optional topic scenes (about 3.38 MiB total if all optional scenes are fetched). Actual transfer/storage may vary with browser cache overhead.
- Offline study and locally saved progress are intended to remain available after a successful online installation. The app checks for a new Service Worker on load while online and refreshes an already-controlled page once when the new worker takes control.
- Writing/speaking reviews and speech recognition require internet. Offline submissions remain pending until reviewed online; queued text reviews retry automatically on reconnect or app startup while online. Failed requests remain queued.
- TTS offline availability depends on the English voice installed in the device's Android Text-to-speech engine.
- Cache key: oea-course-v4-audit-repair-20261211az.

IMPORTANT LIMITS
This is an audit-repair branch, not a production release or a claim of commercial launch readiness. No full Android/browser end-to-end test has been completed in this turn. Exact per-lesson/per-term imagery, the cover video, pronunciation guidance for most terms, live offline behavior and final SMCP/manual cross-check remain open.

TECHNICAL FILES
- index.html — application interface and lesson rendering.
- assessment-engine.js — active section-test generator.
- oea-update.js — instructor, progression, ship rewards and exam-exit support.
- js/oea-scene-enhancer.js — topic scene selection for the speaking bubble.
- sw.js — PWA service worker and offline cache.
- course-data1.js through course-data16.js — course content.
- manifest.webmanifest — installable PWA configuration.
- SMCP_REFERENCE_NOTES.txt — notes summarising the reference manual used in course design.
- V4-AUDIT-CHECKPOINT-2026-12-11.txt — detailed recovery log and pending work.

INSTALLATION
Deploy the complete package to the configured GitHub Pages branch only after final approval and testing. Do not insert duplicate scripts manually. Do not clear site data if existing progress, points, reviews or translations must be preserved.
