/* OFFSHORE ENGLISH ACADEMY — Scene enhancer for the existing speaking bubble.
   Load AFTER oea-update.js. Does not create a second bubble or change audio controls. */
(() => {
  "use strict";
  if (window.OEASceneEnhancerInstalled) return;
  window.OEASceneEnhancerInstalled = true;

  const SCENES = [
    { re: /dynamic positioning|\bdp2\b|dp system|thruster|position reference|consequence analysis/i, jpg: "assets/dp-operations.jpg", fallback: "assets/assistant-platform.png" },
    { re: /vhf|radio|channel 16|mayday|pan-pan|seelonce|over and out/i, jpg: "assets/radio-vhf.jpg", fallback: "assets/assistant-radio-speaking.png" },
    { re: /engine|generator|pump|compressor|machinery|lubricat|cooling water|valve|maintenance/i, jpg: "assets/engine-room.jpg", fallback: "assets/assistant-engine-thinking.png" },
    { re: /fire|lifeboat|lifejacket|emergency|muster|evacuat|hazard|risk|danger|warning|unsafe|stop work|caution/i, jpg: "assets/safety-emergency.jpg", fallback: "assets/assistant-radio-speaking.png" },
    { re: /platform|offshore installation|jack-up|flare|production deck/i, jpg: "assets/offshore-platform.jpg", fallback: "assets/assistant-platform.png" },
    { re: /cargo|loading|discharg|crane|lifting|mooring|deck operation|hose|secure/i, jpg: "assets/deck-cargo.jpg", fallback: "assets/assistant-deck-explaining.png" },
    { re: /radar|bearing|course|heading|navigation|watchkeeping|bridge|position|passage plan/i, jpg: "assets/bridge-navigation.jpg", fallback: "assets/assistant-radio-speaking.png" },
    { re: /\?|what|where|when|who|which|how|why|confirm|could you|listen|repeat/i, jpg: "assets/listening-questions.jpg", fallback: "assets/assistant-deck-listening.png" },
    { re: /well done|excellent|correct|good job|congratulat|great work|keep it up|welcome|thank you/i, jpg: "assets/encouragement.jpg", fallback: "assets/assistant-encouraging.png" },
    { re: /explain|means|definition|grammar|example|technical/i, jpg: "assets/technical-explanation.jpg", fallback: "assets/assistant-engine-thinking.png" }
  ];

  function applyScene() {
    const bubble = document.getElementById("oeaSpeakingBubble");
    if (!bubble || !bubble.classList.contains("show")) return;
    const img = bubble.querySelector("img");
    const phrase = bubble.querySelector("span")?.textContent || "";
    if (!img) return;

    const selected = SCENES.find(item => item.re.test(phrase)) || SCENES[6];
    if (!selected) return;

    const target = selected.jpg;
    if (img.dataset.oeaScene === target) return;

    img.dataset.oeaScene = target;
    img.onerror = () => {
      img.onerror = null;
      img.src = selected.fallback;
    };
    img.src = target;
    img.alt = "Offshore maritime training scene";
  }

  const observer = new MutationObserver(applyScene);
  observer.observe(document.documentElement, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ["class"], characterData: true
  });
  document.addEventListener("click", () => setTimeout(applyScene, 0), true);
  window.addEventListener("pageshow", applyScene);
  applyScene();
})();
