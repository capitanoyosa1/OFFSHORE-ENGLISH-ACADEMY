/* OFFSHORE ENGLISH ACADEMY — varied full-frame lesson scenes V25
   Reuses the existing speaking bubble. No second instructor or course-data changes. */
(() => {
  'use strict';
  if (window.OEASceneEnhancerInstalled) return;
  window.OEASceneEnhancerInstalled = true;

  const SCENES = [
    { id: 'bridge', re: /bridge|navigation|watchkeep|radar|passage plan|captain|master|watch handover|position|heading|course|collision|lookout/i, src: 'assets/assistant-radio-speaking.png' },
    { id: 'radio', re: /vhf|radio|gmdss|mayday|pan-pan|communication|call sign|channel|distress|urgency/i, src: 'assets/assistant-radio-speaking.png' },
    { id: 'engine', re: /engine|machinery|generator|pump|compressor|valve|maintenance|lubricat|cooling|fuel|electrical/i, src: 'assets/assistant-engine-thinking.png' },
    { id: 'dp', re: /dynamic positioning|\bdp\b|thruster|position reference|consequence analysis|joystick/i, src: 'assets/assistant-platform.png' },
    { id: 'deck', re: /deck|cargo|loading|discharg|crane|lifting|mooring|hose|secur|anchor|winch/i, src: 'assets/assistant-deck-explaining.png' },
    { id: 'safety', re: /safety|fire|lifeboat|lifejacket|emergency|muster|evacuat|hazard|risk|danger|warning|unsafe|permit to work|stop work/i, src: 'assets/assistant-deck-listening.png' },
    { id: 'platform', re: /platform|offshore installation|jack-up|rig|production|wellhead|subsea|personnel transfer/i, src: 'assets/assistant-platform.png' },
    { id: 'listening', re: /listening|question|repeat|read.?back|understand|confirm|clarif/i, src: 'assets/assistant-deck-listening.png' },
    { id: 'technical', re: /technical|explain|procedure|specification|inspection|report|documentation|grammar|vocabulary/i, src: 'assets/assistant-engine-thinking.png' },
    { id: 'encouragement', re: /review|assessment|exam|completion|congratulat|well done|excellent|progress/i, src: 'assets/assistant-encouraging.png' }
  ];
  let lastPhrase = '';
  let lastSrc = '';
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
      #oeaSpeakingBubble img{display:block!important;width:auto!important;height:auto!important;max-width:min(96%,900px)!important;max-height:64vh!important;min-width:0!important;min-height:0!important;flex:0 1 auto!important;object-fit:contain!important;object-position:center!important;background:#102d43!important;border-radius:12px!important;animation:none!important}
      @media(max-width:600px){#oeaSpeakingBubble img{max-width:98%!important;max-height:62vh!important}#oeaSpeakingBubble{padding:10px!important;gap:10px!important}}
    `;
    document.head.appendChild(style);
  }
  function chooseScene(lesson, phrase) {
    const phraseMatch = SCENES.find(scene => scene.re.test(phrase));
    const lessonMatch = SCENES.find(scene => scene.re.test(lesson));
    const preferred = phraseMatch || lessonMatch;
    // When the phrase or lesson identifies a scene, keep the instructor in that exact
    // shipboard context. Rotation is only a fallback when no semantic match exists.
    if (preferred) return preferred.src;
    const candidate = SCENES[advance % SCENES.length];
    advance++;
    if (candidate.src === lastSrc && SCENES.length > 1) return SCENES[advance++ % SCENES.length].src;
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
    if (phrase !== lastPhrase || pendingClick) {
      const lesson = getLessonText();
      const src = chooseScene(lesson, phrase);
      lastPhrase = phrase;
      pendingClick = false;
      if (src !== lastSrc) {
        lastSrc = src;
        img.onerror = () => { img.onerror = null; img.style.visibility = 'hidden'; };
        img.onload = () => { img.style.visibility = 'visible'; };
        img.src = src;
        img.alt = 'Virtual maritime English instructor for ' + phrase;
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
