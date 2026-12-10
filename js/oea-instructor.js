
/* OFFSHORE ENGLISH ACADEMY — Virtual Instructor */
(function () {
  "use strict";

  if (window.OEAInstructor && window.OEAInstructor.__installed) return;

  const ROOT = "assets/instructor/";

  const SCENES = {
    bridge: ROOT + "bridge-navigation.jpg",
    radio: ROOT + "radio-vhf.jpg",
    engine: ROOT + "engine-room.jpg",
    dp: ROOT + "dp-operations.jpg",
    deck: ROOT + "deck-cargo.jpg",
    safety: ROOT + "safety-emergency.jpg",
    platform: ROOT + "offshore-platform.jpg",
    listening: ROOT + "listening-questions.jpg",
    technical: ROOT + "technical-explanation.jpg",
    warning: ROOT + "warning-risk.jpg",
    praise: ROOT + "encouragement.jpg"
  };

  const css = `
  #oea-instructor-bubble {
    position: fixed;
    z-index: 99999;
    right: 12px;
    bottom: 12px;
    width: min(390px, calc(100vw - 24px));
    max-height: min(52vh, 430px);
    display: none;
    background: #071827;
    color: white;
    border: 1px solid #d9ad55;
    border-radius: 16px;
    box-shadow: 0 12px 38px #0009;
    overflow: hidden;
    font-family: system-ui, sans-serif;
  }

  #oea-instructor-bubble.oea-visible {
    display: grid;
    grid-template-columns: 116px minmax(0, 1fr);
    animation: oea-in .18s ease-out;
  }

  #oea-instructor-bubble img {
    width: 116px;
    height: 100%;
    min-height: 142px;
    max-height: 230px;
    object-fit: cover;
    object-position: center top;
    background: #102d43;
  }

  #oea-instructor-copy {
    padding: 11px 12px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  #oea-instructor-label {
    font-size: 10px;
    letter-spacing: 1.1px;
    color: #e6b85c;
    font-weight: 800;
  }

  #oea-instructor-phrase {
    font-size: 13px;
    line-height: 1.4;
    overflow: auto;
    overflow-wrap: anywhere;
    max-height: 150px;
  }

  #oea-instructor-speaking {
    font-size: 10px;
    color: #a9c1cf;
  }

  #oea-instructor-bubble.oea-talking
  #oea-instructor-speaking:after {
    content: "";
    display: inline-block;
    width: 6px;
    height: 6px;
    margin-left: 6px;
    border-radius: 50%;
    background: #e6b85c;
    animation: oea-pulse .8s infinite alternate;
  }

  @keyframes oea-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes oea-pulse {
    from { opacity: .35; transform: scale(.8); }
    to { opacity: 1; transform: scale(1.2); }
  }

  @media(max-width:420px) {
    #oea-instructor-bubble.oea-visible {
      grid-template-columns: 94px minmax(0, 1fr);
      width: calc(100vw - 20px);
      right: 10px;
      bottom: 10px;
    }

    #oea-instructor-bubble img {
      width: 94px;
      min-height: 124px;
    }

    #oea-instructor-phrase {
      font-size: 12px;
      max-height: 120px;
    }
  }

  @media(prefers-reduced-motion:reduce) {
    #oea-instructor-bubble.oea-visible {
      animation: none;
    }

    #oea-instructor-bubble.oea-talking
    #oea-instructor-speaking:after {
      animation: none;
    }
  }
  `;

  const style = document.createElement("style");
  style.id = "oea-instructor-styles";
  style.textContent = css;
  document.head.appendChild(style);

  const bubble = document.createElement("aside");
  bubble.id = "oea-instructor-bubble";
  bubble.setAttribute("role", "status");
  bubble.setAttribute("aria-live", "polite");

  bubble.innerHTML = `
    <img alt="Maritime English instructor">
    <div id="oea-instructor-copy">
      <div id="oea-instructor-label">
        OFFSHORE ENGLISH ACADEMY
      </div>
      <div id="oea-instructor-phrase"></div>
      <div id="oea-instructor-speaking">
        INSTRUCTOR SPEAKING
      </div>
    </div>
  `;

  document.body.appendChild(bubble);

  const portrait = bubble.querySelector("img");
  const phrase = bubble.querySelector("#oea-instructor-phrase");
  const label = bubble.querySelector("#oea-instructor-label");

  function contextFor(text) {
    const t = String(text || "").toLowerCase();

    const active = document.querySelector(".content.active");
    const tab = active ? active.id.replace("c-", "") : "";

    const title = (
      document.querySelector("#lessonTitle")?.textContent || ""
    ).toLowerCase();

    if (/vhf|radio|channel 16|mayday|pan-pan|seelonce|over and out/.test(t))
      return ["radio", "VHF RADIO COMMUNICATION"];

    if (/dynamic positioning|dp2|dp system|thruster|position reference|consequence analysis/.test(t))
      return ["dp", "DYNAMIC POSITIONING"];

    if (/engine|generator|pump|compressor|machinery|lubricat|cooling water/.test(t) || /engine/.test(title))
      return ["engine", "ENGINE ROOM"];

    if (/fire|lifeboat|lifejacket|emergency|muster|evacuat|hazard|risk|danger|warning|unsafe|stop work/.test(t))
      return ["safety", "SAFETY & EMERGENCIES"];

    if (/platform|offshore installation|jack-up|flare|production deck/.test(t) || /platform/.test(title))
      return ["platform", "OFFSHORE PLATFORM"];

    if (/cargo|loading|discharg|crane|lifting|mooring|deck operation|hose/.test(t))
      return ["deck", "DECK & CARGO OPERATIONS"];

    if (/radar|bearing|course|heading|navigation|watchkeeping|bridge|position|passage plan/.test(t) || /bridge|navigation/.test(title))
      return ["bridge", "BRIDGE & NAVIGATION"];

    if (tab === "quiz" || tab === "reading" || /question|listen|understand|repeat after me/.test(t))
      return ["listening", "LISTENING & QUESTIONS"];

    if (tab === "grammar" || tab === "vocab" || /explain|means|definition|grammar|example|technical/.test(t))
      return ["technical", "TECHNICAL EXPLANATION"];

    if (/well done|excellent|correct|good job|congratulat|great work|keep it up/.test(t))
      return ["praise", "WELL DONE"];

    if (/warning|caution|risk|danger|hazard|do not|must not|never/.test(t))
      return ["warning", "WARNING & RISK"];

    if (tab === "speaking" || tab === "reading")
      return ["listening", "LISTENING & QUESTIONS"];

    return ["bridge", "MARITIME ENGLISH INSTRUCTOR"];
  }

  function show(text, sceneKey) {
    const selected = SCENES[sceneKey]
      ? sceneKey
      : contextFor(text)[0];

    portrait.src = SCENES[selected];

    portrait.onerror = function () {
      bubble.classList.remove("oea-visible");
    };

    phrase.textContent = String(text || "").trim();
    label.textContent = contextFor(text)[1];

    bubble.classList.add("oea-visible", "oea-talking");
  }

  function hide() {
    bubble.classList.remove("oea-visible", "oea-talking");
    phrase.textContent = "";
  }

  function attach(utterance, sceneKey) {
    if (!utterance ||
        typeof utterance.addEventListener !== "function") {
      return utterance;
    }

    if (utterance.__oeaInstructorBound) return utterance;

    utterance.__oeaInstructorBound = true;

    utterance.addEventListener("start", function () {
      show(utterance.text, sceneKey);
    });

    utterance.addEventListener("end", hide);
    utterance.addEventListener("error", hide);

    utterance.addEventListener("pause", function () {
      bubble.classList.remove("oea-talking");
    });

    utterance.addEventListener("resume", function () {
      bubble.classList.add("oea-talking");
    });

    return utterance;
  }

  window.OEAInstructor = {
    __installed: true,
    show: show,
    hide: hide,
    attach: attach,
    scenes: Object.assign({}, SCENES)
  };

  if (window.speechSynthesis) {
    const nativeCancel = window.speechSynthesis.cancel.bind(
      window.speechSynthesis
    );

    try {
      window.speechSynthesis.cancel = function () {
        hide();
        return nativeCancel();
      };
    } catch (error) {}

    const nativeSpeak = window.speechSynthesis.speak.bind(
      window.speechSynthesis
    );

    try {
      window.speechSynthesis.speak = function (utterance) {
        attach(utterance);
        return nativeSpeak(utterance);
      };
    } catch (error) {}
  }

  document.addEventListener("visibilitychange", function () {
    if (
      document.hidden &&
      window.speechSynthesis &&
      window.speechSynthesis.paused
    ) {
      bubble.classList.remove("oea-talking");
    }
  });

})();
