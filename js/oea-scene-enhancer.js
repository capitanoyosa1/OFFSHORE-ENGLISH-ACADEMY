/* OFFSHORE ENGLISH ACADEMY — varied full-frame lesson scenes V25
   Reuses the existing speaking bubble. No second instructor or course-data changes. */
(() => {
  'use strict';
  if (window.OEASceneEnhancerInstalled) return;
  window.OEASceneEnhancerInstalled = true;

  const SCENES = [
    { id: 'bridge', re: /bridge|navigation|watchkeep|radar|passage plan|captain|master|watch handover|position|heading|course|collision|lookout/i, src: 'assets/bridge-navigation.jpg' },
    { id: 'radio', re: /vhf|radio|gmdss|mayday|pan-pan|communication|call sign|channel|distress|urgency/i, src: 'assets/radio-vhf.jpg' },
    { id: 'engine', re: /engine|machinery|generator|pump|compressor|valve|maintenance|lubricat|cooling|fuel|electrical/i, src: 'assets/engine-room.jpg' },
    { id: 'dp', re: /dynamic positioning|\bdp\b|thruster|position reference|consequence analysis|joystick/i, src: 'assets/dp-operations.jpg' },
    { id: 'safety', re: /safety|fire|lifeboat|lifejacket|emergency|muster|evacuat|hazard|risk|danger|warning|unsafe|permit to work|stop work/i, src: 'assets/safety-emergency.jpg' },
    { id: 'deck', re: /deck|cargo|loading|discharg|crane|lifting|mooring|hose|secur|anchor|winch/i, src: 'assets/deck-cargo.jpg' },
    { id: 'platform', re: /platform|offshore installation|jack-up|rig|production|wellhead|subsea|personnel transfer/i, src: 'assets/offshore-platform.jpg' },
    { id: 'listening', re: /listening|question|repeat|read.?back|understand|confirm|clarif/i, src: 'assets/listening-questions.jpg' },
    { id: 'technical', re: /technical|explain|procedure|specification|inspection|report|documentation|grammar|vocabulary/i, src: 'assets/technical-explanation.jpg' },
    { id: 'encouragement', re: /review|assessment|exam|completion|congratulat|well done|excellent|progress/i, src: 'assets/encouragement.jpg' }
  ];
  let lastPhrase = '';
  let lastSrc = '';
  let lastMode = '';
  let advance = 0;
  let pendingClick = false;

  function getLessonText() {
    return [
      document.getElementById('lessonModule')?.textContent,
      document.getElementById('lessonTitle')?.textContent,
      document.getElementById('lessonObjective')?.textContent,
      document.querySelector('#lesson .content.active')?.textContent,
      document.querySelector('[data-lesson-title]')?.textContent,
      document.querySelector('main')?.textContent?.slice(0, 1800)
    ].filter(Boolean).join(' ').toLowerCase();
  }
  function getPhrase(bubble) {
    return (bubble.querySelector('span')?.textContent || bubble.textContent || '').trim().toLowerCase();
  }
  function addDisplayRules() {
    if (document.getElementById('oeaSceneDisplayRules')) return;
    const style = document.createElement('style');
    style.id = 'oeaSceneDisplayRules';
    style.textContent = `
      #oeaSpeakingBubble img{display:block!important;width:118px!important;height:82px!important;max-width:42%!important;max-height:110px!important;min-width:100px!important;min-height:0!important;flex:0 0 118px!important;object-fit:contain!important;object-position:center bottom!important;background:#102d43!important;border-radius:8px!important;animation:oeaTalk .55s ease-in-out infinite alternate!important}\n      #oeaSpeakingBubble.term-mode img{object-fit:cover!important;object-position:center!important;animation:none!important}
      @media(max-width:600px){#oeaSpeakingBubble img{max-width:98%!important;max-height:62vh!important}#oeaSpeakingBubble{padding:10px!important;gap:10px!important}}
    `;
    document.head.appendChild(style);
  }
  function chooseScene(lesson, phrase) {
    const phraseMatch = SCENES.find(scene => scene.re.test(phrase));
    const lessonMatch = SCENES.find(scene => scene.re.test(lesson));
    const preferred = phraseMatch || lessonMatch;
    const ordered = preferred ? [preferred, ...SCENES.filter(scene => scene !== preferred)] : SCENES;
    const candidate = ordered[advance % ordered.length];
    advance++;
    if (candidate.src === lastSrc && ordered.length > 1) return ordered[advance++ % ordered.length].src;
    return candidate.src;
  }
  function applyScene() {
    addDisplayRules();
    const bubble = document.getElementById('oeaSpeakingBubble');
    if (!bubble || !bubble.classList.contains('show')) return;
    const img = bubble.querySelector('img');
    if (!img) return;
    const phrase = getPhrase(bubble);
    if (!phrase) return;
    const mode = bubble.classList.contains('term-mode') ? 'term' : 'instructor';
    const modeChanged = mode !== lastMode;
    if (phrase !== lastPhrase || pendingClick || modeChanged) {
      const lesson = getLessonText();
      const src = chooseScene(lesson, phrase);
      lastPhrase = phrase;
      lastMode = mode;
      pendingClick = false;
      if (src !== lastSrc || modeChanged) {
        lastSrc = src;
        if (mode === 'term') {
          img.onerror = () => { img.onerror = null; img.style.visibility = 'hidden'; };
          img.onload = () => { img.style.visibility = 'visible'; };
          img.src = src;
          img.alt = 'Maritime term context image';
          bubble.style.backgroundImage = '';
        } else {
          bubble.style.backgroundImage = `linear-gradient(90deg, rgba(16,45,67,.94), rgba(16,45,67,.78)), url("${src}")`;
          bubble.style.backgroundSize = 'cover';
          bubble.style.backgroundPosition = 'center';
        }
      }
    }
  }
  const observer = new MutationObserver(() => applyScene());
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'], characterData: true });
  document.addEventListener('click', event => {
    if (event.target.closest('[data-speak]')) {
      pendingClick = true;
      requestAnimationFrame(applyScene);
      setTimeout(applyScene, 100);
      setTimeout(applyScene, 260);
    }
  }, true);
  window.addEventListener('pageshow', applyScene);
  applyScene();
})();
