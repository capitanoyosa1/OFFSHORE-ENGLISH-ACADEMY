/* OEA V4 — semantic visual routing for vocabulary and lesson audio.
   Exact term images only; never substitute a generic area image for a named vocabulary term.
   The original main branch is untouched. */
(() => {
  'use strict';
  if (window.OEAVisualMapperInstalled) return;
  window.OEAVisualMapperInstalled = true;

  // Exact vocabulary visuals: original offline diagrams, not generic scene substitutes.
  // Add mappings only when the visual directly teaches the named term.
  const TERM_IMAGES = Object.freeze({
    ...(window.OEA_TERM_IMAGE_MAP || {}),
    'wheelhouse': 'assets/terms/watch-merchant-bridge.jpg',
    'underway': 'assets/terms/underway-fast-giant.jpg',
    'offshore supply vessel': 'assets/terms/offshore-supply-vessel-harvey-condor.jpg',
    'dynamic positioning': 'assets/terms/dp-vessel-hos-black-rock.jpg',
    'maneuvering': 'assets/terms/maneuvering-c-rambler.jpg',
    'entering port': 'assets/terms/entering-port-avery-island.jpg',
    'alongside': 'assets/terms/alongside-fast-hauler-fast-tiger.jpg',
    'crew rank': 'assets/terms/crew-rank-officers.jpg',
    'helm order': 'assets/terms/helm-order-merchant-freighter.jpg',
    'rudder angle indicator': 'assets/terms/rudder-angle-indicator-passenger-ship.jpg',
    'engine telegraph': 'assets/terms/engine-telegraph-photo.jpg',
    'fire main': 'assets/terms/fire-main-photo.jpg',
    'radar overlay': 'assets/terms/radar-overlay-bulk-carrier.jpg',
    'radar range scale': 'assets/terms/radar-range-scale-merchant-tanker.jpg'
  });

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
  }
  // Normalize mapping keys once so hyphens, apostrophes, capitalization and punctuation
  // in vocabulary terms resolve to the same stable, term-specific image path.
  const NORMALIZED_TERM_IMAGES = Object.freeze(Object.fromEntries(
    Object.entries(TERM_IMAGES).map(([term, path]) => [normalize(term), path])
  ));

  function sceneFor(value) {
    const text = normalize(value);
    // Specific shipboard locations take priority over broad terms such as "operation" or "communication".
    if (/chart table|chartroom|nautical chart|passage plan|chart correction|bearing|route planning|navigation|bridge watch|watchkeeping/.test(text)) return 'assets/01_mesa_de_cartas.jpg';
    if (/bow control|forecastle control|foredeck station|bow station|anchor handling|windlass|forward mooring|bow thruster control/.test(text)) return 'assets/02_controles_de_proa.jpg';
    if (/dynamic positioning|\\bdp\\b|dp console|thruster allocation|position reference|consequence analysis|joystick|station keeping/.test(text)) return 'assets/03_consola_dp.jpg';
    if (/socaire|mooring station|mooring operation|mooring line|bollard|fairlead|capstan|winch|heaving line|tugger/.test(text)) return 'assets/04_socaire.jpg';
    if (/deck operation|deck inspection|cargo|loading|discharg|crane|lifting|hose handling|lashing|rigging|worksite|permit to work/.test(text)) return 'assets/05_cubierta.jpg';
    if (/engine|machinery|pump|generator|valve|maintenance|hydraulic|electrical|pressure|actuator|shaft|compressor|fuel|lubricat|cooling/.test(text)) return 'assets/06_departamento_de_maquinas.jpg';
    if (/galley|kitchen|cook|catering|food hygiene|food preparation|cold room|provision|meal service/.test(text)) return 'assets/07_cocina.jpg';
    if (/general communication|general instruction|general briefing|course objective|learning objective|grammar|vocabulary|pronunciation|interview|leadership|crew communication/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    if (/platform|offshore|rig|installation|personnel transfer|wellhead|subsea|weather|wind|wave|current|sea state|swell|visibility/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    if (/radio|vhf|gmdss|communication|call sign|pa system|public address|announcement/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    if (/safety|fire|emergency|muster|lifeboat|risk|hazard|medical|injury|spill|evacuation|man overboard/.test(text)) return 'assets/05_cubierta.jpg';
    if (/crew|personnel|team|officer|department|rank|supervisor|meeting|handover|document|report|checklist|permit|certificate|manifest|invoice|record|email|quotation|purchase order/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    return 'assets/08_instruccion_general_monitor.jpg';
  }
  function termImage(value) {
    const key = normalize(value);
    return NORMALIZED_TERM_IMAGES[key] || '';
  }
  function termKeyForText(value) {
    const key = normalize(value);
    if (NORMALIZED_TERM_IMAGES[key]) return key;
    const padded = ' ' + key + ' ';
    const matches = Object.keys(NORMALIZED_TERM_IMAGES)
      .filter(term => term.length >= 4 && padded.includes(' ' + term + ' '))
      .sort((a,b) => b.length - a.length);
    return matches[0] || '';
  }
  function termImageForText(value) {
    const key = termKeyForText(value);
    return key ? NORMALIZED_TERM_IMAGES[key] : '';
  }
  function activeContext(button, spoken) {
    const isTerm = !!button.closest('.term-audio');
    if (isTerm) {
      const lessonArea = (document.getElementById('lessonTitle')?.textContent || '') + ' ' + (document.getElementById('lessonObjective')?.textContent || '');
      return { kind:'term', term:spoken, src:termImage(spoken) };
    }
    const grammar = !!button.closest('#c-grammar');
    const instruction = grammar || /^(instruction|in this grammar|grammar focus|remember:)/i.test(spoken.trim());
    const lessonArea = (document.getElementById('lessonTitle')?.textContent || '') + ' ' + (document.getElementById('lessonObjective')?.textContent || '');
    const exactPhraseImage = termImageForText(spoken);
    if (exactPhraseImage) return { kind:'term', term:spoken, src:exactPhraseImage };
    const sceneSrc = sceneFor(spoken) || sceneFor(lessonArea) || 'assets/08_instruccion_general_monitor.jpg';
    return instruction ? { kind:'instructor', sceneSrc } : { kind:'scene', sceneSrc };
  }

  document.addEventListener('click', event => {
    const word = event.target.closest('[data-word]');
    if (word) {
      const card = word.closest('.word');
      const title = card?.querySelector('b')?.textContent.replace(/^\s*\d+\.\s*/, '').trim() || '';
      const visualTerm = title && normalize(title).includes(normalize(word.dataset.word)) ? title : (word.dataset.word || '');
      window.oeaLastMeaningTerm = visualTerm;
      const localMeaning = card?.querySelector('.module-word-meaning');
      const globalMeaning = document.getElementById('wordMeaning');
      if (localMeaning) localMeaning.dataset.term = visualTerm;
      if (globalMeaning) globalMeaning.dataset.term = visualTerm;
    }
    const button = event.target.closest('[data-speak]');
    if (!button) return;
    let spoken = '';
    try { spoken = decodeURIComponent(button.dataset.speak || ''); } catch (_) { spoken = button.dataset.speak || ''; }
    const context = activeContext(button, spoken);
    window.oeaVisualContext = context;
    window.oeaTermPlayback = context.kind === 'term';
  }, true);

  function addImage(node, term) {
    if (!node) return;
    const src = termImage(term);
    let img = node.querySelector('.oea-term-image');
    if (!src) { if (img) img.remove(); return; }
    if (!img) {
      img = document.createElement('img');
      img.className = 'oea-term-image';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.style.cssText = 'display:block;width:100%;max-width:360px;max-height:180px;object-fit:contain;object-position:left center;margin:8px 0 2px;border-radius:8px;background:#e7eef1;';
      node.appendChild(img);
    }
    if (img.dataset.term !== normalize(term) || img.getAttribute('src') !== src) {
      img.dataset.term = normalize(term);
      img.alt = 'Maritime vocabulary: ' + term;
      img.src = src;
    }
  }
  const meaningObserver = new MutationObserver(() => {
    const mainMeaning = document.getElementById('wordMeaning');
    const mainTerm = mainMeaning?.dataset?.term || window.oeaLastMeaningTerm || '';
    if (mainMeaning && !mainMeaning.classList.contains('hidden')) addImage(mainMeaning, mainTerm);
    document.querySelectorAll('.module-word-meaning').forEach(node => {
      if (node.classList.contains('hidden')) {
        node.querySelectorAll('.oea-term-image').forEach(image => image.remove());
        return;
      }
      const term = node.dataset.term || node.closest('.word')?.querySelector('[data-word]')?.dataset.word || '';
      addImage(node, term);
    });
  });
  meaningObserver.observe(document.documentElement, { childList:true, subtree:true, characterData:true });
  // Meaning and matching image stay visible until the learner taps the same word again.

  // Inline teaching illustrations: show the relevant visual inside the lesson content,
  // not only in the audio overlay. Exact term artwork wins; otherwise use the lesson area.
  (() => {
    const STYLE_ID = 'oea-inline-illustration-style';
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
        .oea-inline-illustration{display:block;width:100%;max-width:430px;margin:10px 0 12px;padding:8px;background:#e8f0f4;border:1px solid #c7d6df;border-radius:10px}
        .oea-inline-illustration img{display:block;width:100%;max-height:210px;object-fit:contain;object-position:center;background:#fff;border-radius:7px}
        .oea-inline-illustration figcaption{margin-top:5px;color:#526879;font-size:11px;line-height:1.35}
        #lesson .dialogue .oea-inline-illustration,#lesson .exam-question .oea-inline-illustration{max-width:300px}
        @media(max-width:520px){.oea-inline-illustration{max-width:100%}.oea-inline-illustration img{max-height:190px}}
      `;
      document.head.appendChild(style);
    }

    function candidates() {
      const selectors = [
        '#lesson .content .word',
        '#lesson .content .listen-row',
        '#lesson .content .dialogue',
        '#lesson .content .exam-question',
        '#lesson .content > .notice',
        '#lesson .content > .mastery-note',
        '#lesson .content > p',
        '#moduleVocab .word'
      ];
      return [...document.querySelectorAll(selectors.join(','))].filter(node => {
        if (node.closest('.oea-inline-illustration')) return false;
        if (node.querySelector('.oea-inline-illustration')) return false;
        const textValue = (node.innerText || node.textContent || '').trim();
        return textValue.length >= 28;
      });
    }

    function lessonContext() {
      return [
        document.getElementById('lessonModule')?.textContent || '',
        document.getElementById('lessonTitle')?.textContent || '',
        document.getElementById('lessonObjective')?.textContent || ''
      ].join(' ');
    }

    function addInlineIllustration(node) {
      if (!node || node.querySelector(':scope > .oea-inline-illustration')) return;
      const textValue = (node.innerText || node.textContent || '').trim();
      const termNode = node.matches('.word') ? node.querySelector('[data-word]') : null;
      const term = termNode?.dataset?.word || '';
      const isTermCard = !!node.matches('.word');
      const matchedTerm = term || termKeyForText(textValue);
      const exact = term ? termImage(term) : termImageForText(textValue);
      const src = exact || (isTermCard ? '' : sceneFor(textValue + ' ' + lessonContext()));
      if (!src) return;

      const figure = document.createElement('figure');
      figure.className = 'oea-inline-illustration';
      figure.dataset.oeaIllustration = '1';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = exact ? ('Illustration of maritime term: ' + matchedTerm) : 'Illustration of the shipboard area related to this lesson information';
      img.src = src;
      img.onerror = () => { figure.remove(); };
      const caption = document.createElement('figcaption');
      caption.textContent = exact ? ('Technical term: ' + matchedTerm) : 'Shipboard visual context';
      figure.append(img, caption);
      node.appendChild(figure);
    }

    function refreshInlineIllustrations() {
      const moduleVocabularyVisible = !document.getElementById('lessons')?.classList.contains('hidden');
      const lessonVisible = !document.getElementById('lesson')?.classList.contains('hidden');
      if (!moduleVocabularyVisible && !lessonVisible) return;
      candidates().forEach(addInlineIllustration);
    }

    const inlineObserver = new MutationObserver(() => {
      if (inlineObserver._queued) return;
      inlineObserver._queued = true;
      requestAnimationFrame(() => {
        inlineObserver._queued = false;
        refreshInlineIllustrations();
      });
    });
    inlineObserver.observe(document.body, { childList:true, subtree:true, attributes:true, attributeFilter:['class'] });
    document.addEventListener('click', event => {
      if (event.target.closest('[data-l],[data-m],[data-tab]')) setTimeout(refreshInlineIllustrations, 80);
    });
    window.addEventListener('pageshow', refreshInlineIllustrations);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refreshInlineIllustrations, {once:true});
    else refreshInlineIllustrations();
  })();

  window.oeaTermImageFor = termImage;
  window.oeaTermImageForText = termImageForText;
  window.oeaSceneImageFor = sceneFor;
})();