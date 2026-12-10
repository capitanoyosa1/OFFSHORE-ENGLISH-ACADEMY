/* OFFSHORE ENGLISH ACADEMY — lesson-based full-frame scene enhancer
   Load AFTER oea-update.js. Reuses the existing speaking bubble; creates no second bubble. */
(() => {
  'use strict';
  if (window.OEASceneEnhancerInstalled) return;
  window.OEASceneEnhancerInstalled = true;

  const SCENES = [
    { id: 'bridge', re: /bridge|navigation|watchkeep|radar|passage plan|captain|master|watch handover|position|heading|course|collision|lookout|daily communication|introduction|greeting/i, src: 'assets/bridge-navigation.jpg' },
    { id: 'radio', re: /vhf|radio|gmdss|mayday|pan-pan|communication|call sign|channel|distress|urgency/i, src: 'assets/radio-vhf.jpg' },
    { id: 'engine', re: /engine|machinery|generator|pump|compressor|valve|maintenance|lubricat|cooling|fuel|electrical/i, src: 'assets/engine-room.jpg' },
    { id: 'dp', re: /dynamic positioning|\bdp\b|thruster|position reference|consequence analysis|joystick/i, src: 'assets/dp-operations.jpg' },
    { id: 'deck', re: /deck|cargo|loading|discharg|crane|lifting|mooring|hose|secur|anchor|winch/i, src: 'assets/deck-cargo.jpg' },
    { id: 'safety', re: /safety|fire|lifeboat|lifejacket|emergency|muster|evacuat|hazard|risk|danger|warning|unsafe|permit to work|stop work/i, src: 'assets/safety-emergency.jpg' },
    { id: 'platform', re: /platform|offshore installation|jack-up|rig|production|wellhead|subsea|personnel transfer/i, src: 'assets/offshore-platform.jpg' },
    { id: 'listening', re: /listening|question|repeat|read.?back|understand|confirm|clarif/i, src: 'assets/listening-questions.jpg' },
    { id: 'technical', re: /technical|explain|procedure|specification|inspection|report|documentation|grammar|vocabulary/i, src: 'assets/technical-explanation.jpg' },
    { id: 'encouragement', re: /review|assessment|exam|completion|congratulat|well done|excellent|progress/i, src: 'assets/encouragement.jpg' }
  ];

  const FALLBACKS = [
    'assets/bridge-navigation.jpg', 'assets/radio-vhf.jpg', 'assets/engine-room.jpg',
    'assets/dp-operations.jpg', 'assets/deck-cargo.jpg', 'assets/safety-emergency.jpg',
    'assets/offshore-platform.jpg', 'assets/listening-questions.jpg',
    'assets/technical-explanation.jpg', 'assets/encouragement.jpg'
  ];

  function lessonText() {
    const parts = [
      document.getElementById('lessonModule')?.textContent,
      document.getElementById('lessonTitle')?.textContent,
      document.getElementById('lessonObjective')?.textContent,
      document.querySelector('#lesson .content.active')?.textContent?.slice(0, 900)
    ];
    return parts.filter(Boolean).join(' ').toLowerCase();
  }

  function stableIndex(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i++) hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
    return Math.abs(hash) % FALLBACKS.length;
  }

  function addDisplayRules() {
    if (document.getElementById('oeaSceneDisplayRules')) return;
    const style = document.createElement('style');
    style.id = 'oeaSceneDisplayRules';
    style.textContent = `
      #oeaSpeakingBubble img {
        display:block!important;
        width:auto!important;
        height:auto!important;
        max-width:min(96%, 900px)!important;
        max-height:64vh!important;
        min-width:0!important;
        min-height:0!important;
        flex:0 1 auto!important;
        object-fit:contain!important;
        object-position:center center!important;
        background:#102d43!important;
        border-radius:12px!important;
        animation:none!important;
      }
      @media(max-width:600px){
        #oeaSpeakingBubble img{max-width:98%!important;max-height:62vh!important}
        #oeaSpeakingBubble{padding:10px!important;gap:10px!important}
      }
    `;
    document.head.appendChild(style);
  }

  function applyScene() {
    addDisplayRules();
    const bubble = document.getElementById('oeaSpeakingBubble');
    if (!bubble || !bubble.classList.contains('show')) return;
    const img = bubble.querySelector('img');
    if (!img) return;

    const text = lessonText();
    const matched = SCENES.find(scene => scene.re.test(text));
    const src = matched ? matched.src : FALLBACKS[stableIndex(text || 'offshore academy')];
    if (img.dataset.oeaLessonScene === src && img.getAttribute('src') === src) return;

    img.dataset.oeaLessonScene = src;
    img.onerror = () => {
      img.onerror = null;
      const next = FALLBACKS[(FALLBACKS.indexOf(src) + 1 + FALLBACKS.length) % FALLBACKS.length];
      if (next !== src) { img.dataset.oeaLessonScene = next; img.src = next; }
    };
    img.src = src;
    img.alt = 'Complete offshore maritime training scene';
  }

  const observer = new MutationObserver(() => applyScene());
  observer.observe(document.documentElement, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ['class'], characterData: true
  });
  document.addEventListener('click', event => {
    if (event.target.closest('[data-speak], [data-tab], [data-l], [data-m]')) {
      requestAnimationFrame(applyScene);
      setTimeout(applyScene, 120);
    }
  }, true);
  window.addEventListener('pageshow', applyScene);
  applyScene();
})();
