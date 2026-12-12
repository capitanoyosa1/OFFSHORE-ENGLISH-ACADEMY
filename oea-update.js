/* OEA add-on patch — keep existing cover image unchanged.
   Load AFTER the main inline script and BEFORE assessment-engine.js. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const PARTS_KEY = 'oea_ship_parts_v1';
const ORIGINAL_COVER = 'assets/cover-ship.jpg'; // deliberately not modified
const scenes = {
  bridge: ['assets/assistant-radio.png','assets/assistant-radio-speaking.png','assets/assistant-encouraging.png'],
  deck: ['assets/assistant-deck.png','assets/assistant-deck-explaining.png','assets/assistant-deck-listening.png'],
  engine: ['assets/assistant-engine.png','assets/assistant-engine-thinking.png','assets/assistant-engine.png'],
  platform: ['assets/assistant-platform.png','assets/assistant-platform.png','assets/assistant-encouraging.png']
};
const getParts = () => { try { const value=JSON.parse(localStorage.getItem(PARTS_KEY)||'[]'); return Array.isArray(value)?[...new Set(value.filter(x=>Number.isInteger(x)&&x>=0&&x<16))].sort((x,y)=>x-y):[]; } catch(_) { return []; } };
const setParts = a => { try { const clean=Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<16))].sort((x,y)=>x-y):[]; localStorage.setItem(PARTS_KEY,JSON.stringify(clean)); return true; } catch(_) { return false; } };
const allLessonsDone = idx => {
  const d = typeof done === 'function' ? done() : {};
  const mod = COURSE_MODULES[idx];
  return !!mod && mod.lessons.every(l => d[idx+'-'+l.id] === true);
};
const unlocked = idx => idx===0 || Array.from({length:idx},(_,i)=>i).every(allLessonsDone);
const partNames = ['Keel','Hull','Main deck','Superstructure','Bridge','Mast','Navigation array','VHF antennas','Cargo deck','Crane','Deck equipment','Thrusters','Safety systems','Offshore equipment','Final fittings','Completed vessel'];
const rankLevels = ['Third Officer Deck · Level 1','Third Officer Deck · Level 2','Third Officer Deck · Level 3','Second Officer Deck · Level 1','Second Officer Deck · Level 2','Second Officer Deck · Level 3','Chief Officer Deck · Level 1','Chief Officer Deck · Level 2','Chief Officer Deck · Level 3','Master · Level 1','Master · Level 2','Master · Level 3','DP Operator · Level 1','DP Operator · Level 2','DP Operator · Level 3','Senior DP · Level 1','Senior DP · Level 2','Senior DP · Level 3','Master DP · Level 1','Master DP · Level 2','Master DP · Level 3'];
const RANK_POINTS = 200;

function addCSS(){
 if($('#oeaPatchStyles')) return;
 const st=document.createElement('style'); st.id='oeaPatchStyles';
 st.textContent=`
 .notice{color:#203647!important}.notice b,.notice strong{color:#142d40!important}
 .tap-word{display:inline-block;cursor:pointer;padding:1px 2px;border-bottom:2px dotted #147ca2;border-radius:3px;touch-action:manipulation}
 .tap-word:active,.tap-word:focus{background:#ffedb5;outline:2px solid #2583a5}
 .word-meaning{position:sticky;top:58px;z-index:4;box-shadow:0 4px 14px #0015;font-size:15px!important}
 .section-translation .translated-text{white-space:normal!important;line-height:1.65!important}
 .section-translation .translated-text p{margin:0 0 12px;padding:9px 11px;background:#fff;border-left:3px solid #d29a27;border-radius:6px}
 .oea-assistant{display:flex;gap:12px;align-items:center;background:#102d43;color:white;border:1px solid #42657b;border-radius:12px;padding:9px;margin:10px 0}
 .oea-assistant img{width:112px;height:132px;object-fit:contain;object-position:center bottom;border-radius:8px;background:#102d43}
 .oea-speaking-bubble{display:none;position:fixed;right:12px;bottom:14px;z-index:30;width:min(340px,calc(100vw - 24px));background:#102d43;color:#fff;border:1px solid #66879a;border-radius:12px;padding:9px;box-shadow:0 8px 28px #0018;gap:9px;align-items:center}
 .oea-speaking-bubble.show{display:flex}
 .oea-speaking-bubble img{width:118px;height:82px;flex:0 0 118px;object-fit:cover;border-radius:7px;background:#18394f}
 .oea-speaking-bubble span{display:block;font-size:12px;line-height:1.4;max-height:84px;overflow:auto}
 .oea-speaking-bubble b{display:block;color:#e6b85c;font-size:10px;letter-spacing:.5px;margin-bottom:4px}
 .oea-speaking-bubble.term-mode{border-color:#e6b85c}
 @media(max-width:420px){.oea-speaking-bubble{right:8px;bottom:8px;width:calc(100vw - 16px)}.oea-speaking-bubble img{width:100px;height:72px;flex-basis:100px}}
 .oea-assistant b{display:block;color:#e6b85c;font-size:11px;letter-spacing:.7px}
 .oea-assistant span{display:block;font-weight:800;margin:5px 0}
 .oea-assistant small{display:block;color:#c6d9e4;line-height:1.4}
 .oea-exit-row{display:flex;justify-content:flex-end;margin:8px 0}
 .oea-exit{background:#a72a2a!important;border:1px solid #ef9b9b!important;color:white!important}
 .oea-ship-panel{background:#102d43;border:1px solid #355c73;border-radius:14px;padding:14px;margin:14px 0;color:#fff}
 .oea-ship-panel h3{margin:0 0 5px;color:#e6b85c}
 .oea-ship-svg{width:100%;height:auto;display:block;max-height:190px}
 .oea-part{fill:#e6b85c;opacity:.15;stroke:#f5d48d;stroke-width:1.4}
 .oea-part.on{opacity:1}
 .oea-ship-progress{height:9px;background:#294354;border-radius:12px;overflow:hidden;margin:8px 0}
 .oea-ship-progress i{display:block;height:100%;background:#e6b85c}
 .oea-locked{opacity:.55;filter:grayscale(.8);cursor:not-allowed!important;position:relative}
 .oea-lock-note{display:block;color:#f2c66e;font-size:11px;margin-top:5px}
 .oea-module-state{display:inline-block;margin-top:5px;font-size:11px;color:#f2c66e}
 @media(max-width:420px){.oea-assistant img{width:88px;height:88px}}
 `;
 document.head.appendChild(st);
}
function shipMarkup(){
 const shapes = [
  '<path d="M240 49 L263 49 L263 54 L240 54 Z"/>',
  '<path d="M57 120 L286 120 L285 145 L58 145 Z"/>',
  '<path d="M82 105 L257 105 L286 120 L57 120 Z"/>',
  '<path d="M220 69 L275 69 L275 105 L220 105 Z"/>',
  '<path d="M235 43 L268 43 L268 69 L235 69 Z"/>',
  '<path d="M247 15 L252 15 L252 43 L247 43 Z"/>',
  '<path d="M229 57 L236 57 L236 63 L229 63 Z"/>',
  '<path d="M270 25 L275 25 L275 50 L270 50 Z"/>',
  '<path d="M92 91 L127 91 L127 105 L92 105 Z"/>',
  '<path d="M140 79 L147 79 L165 104 L158 104 Z"/>',
  '<path d="M151 96 L183 96 L183 105 L151 105 Z"/>',
  '<path d="M65 159 L90 159 L85 166 L70 166 Z"/>',
  '<path d="M184 83 L202 83 L202 105 L184 105 Z"/>',
  '<path d="M278 93 L291 93 L291 105 L278 105 Z"/>',
  '<path d="M99 80 L116 80 L116 91 L99 91 Z"/>',
  '<path d="M36 132 L58 146 L285 146 L316 132 L302 159 L76 159 Z"/>'
 ];
 return `<svg class="oea-ship-svg" viewBox="0 0 350 180" role="img" aria-label="Barco que se construye con 16 piezas">${shapes.map((s,i)=>s.replace('<path','<path id="oeaPart'+i+'" class="oea-part"')).join('')}<path d="M20 169 Q75 160 120 169 T220 169 T330 169" fill="none" stroke="#6bb6d0" stroke-width="3"/><path d="M25 176 Q80 168 135 176 T245 176 T330 176" fill="none" stroke="#6bb6d0" stroke-width="2" opacity=".55"/></svg>`;
}
function rankState(){
 const points=Math.max(0,Number(stats().points)||0);
 const unlockedCount=Math.min(rankLevels.length,Math.floor(points/RANK_POINTS));
 const currentIndex=Math.max(0,unlockedCount-1);
 const current=unlockedCount===0?'Candidate · Unranked':rankLevels[currentIndex];
 const next=rankLevels[unlockedCount]||null;
 const progress=unlockedCount>=rankLevels.length?100:Math.min(100,(points-unlockedCount*RANK_POINTS)/RANK_POINTS*100);
 return {points,unlockedCount,current,next,progress};
}
function rankMarkup(){
 const r=rankState();
 return `<div class="oea-rank-panel" id="oeaRankPanel"><h3>CAREER RANK & ACHIEVEMENTS</h3><span class="muted">Ranks are earned through study points; course modules still unlock only in sequence.</span><span class="oea-rank-current">${r.current}</span><div class="oea-ship-progress"><i id="oeaRankProgress" style="width:${r.progress}%"></i></div><b id="oeaRankPoints">${r.points} / ${r.unlockedCount>=rankLevels.length?'MAX':(r.unlockedCount+1)*RANK_POINTS} points</b><p class="muted" id="oeaNextRank">${r.next?'Next achievement: '+r.next:'All career ranks unlocked.'}</p><div class="oea-rank-badges">${rankLevels.map((name,i)=>i<r.unlockedCount?`<span class="oea-rank-badge">${name}</span>`:`<span class="oea-rank-locked">${name}</span>`).join('')}</div></div>`;
}
function updateRank(){
 const panel=$('#oeaRankPanel');if(!panel)return;const r=rankState();
 panel.querySelector('.oea-rank-current').textContent=r.current;
 const bar=$('#oeaRankProgress');if(bar)bar.style.width=r.progress+'%';
 const points=$('#oeaRankPoints');if(points)points.textContent=r.points+' / '+(r.unlockedCount>=rankLevels.length?'MAX':(r.unlockedCount+1)*RANK_POINTS)+' points';
 const next=$('#oeaNextRank');if(next)next.textContent=r.next?'Next achievement: '+r.next:'All career ranks unlocked.';
 panel.querySelectorAll('.oea-rank-badge,.oea-rank-locked').forEach((el,i)=>{const on=i<r.unlockedCount;el.className=on?'oea-rank-badge':'oea-rank-locked';});
}
function renderShip(){
 const home=$('#home'); if(!home||$('#oeaShipPanel')) return;
 const parts=getParts();
 const panel=document.createElement('section');panel.id='oeaShipPanel';panel.className='oea-ship-panel';
 panel.innerHTML=`<h3>BUILD YOUR OFFSHORE VESSEL</h3><p class="muted">Complete each module to earn one ship component. English learning comes first.</p>${shipMarkup()}<div class="oea-ship-progress"><i style="width:${parts.length/16*100}%"></i></div><b id="oeaShipCount">${parts.length}/16 components earned</b>${rankMarkup()}<p class="muted" id="oeaShipNext">${parts.length===16?'Your vessel is complete. All 16 modules finished!':parts.length?`Next component: ${partNames[parts.length]}`:'Start Module 01 to begin building your vessel.'}</p>`;
 const training=home.querySelector('h2'); if(training) training.parentNode.insertBefore(panel,training);
}
function updateShip(){
 const panel=$('#oeaShipPanel');if(!panel)return;
 const parts=getParts(),n=parts.length;
 panel.querySelectorAll('.oea-part').forEach((p,i)=>p.classList.toggle('on',parts.includes(i)));
 const bar=panel.querySelector('.oea-ship-progress i');if(bar)bar.style.width=(n/16*100)+'%';
 const b=$('#oeaShipCount');if(b)b.textContent=n+'/16 components earned';
 updateRank();
 const p=$('#oeaShipNext');if(p)p.textContent=n===16?'Your vessel is complete. All 16 modules finished!':n?`Next component: ${partNames[n]}`:'Start Module 01 to begin building your vessel.';
}
function awardParts(){
 const d=done(),parts=getParts();let changed=false;
 COURSE_MODULES.forEach((m,i)=>{
  if(unlocked(i)&&m.lessons.every(l=>d[i+'-'+l.id]===true)&&!parts.includes(i)){parts.push(i);changed=true;}
 });
 if(changed&&!setParts(parts)){window.showStorageWarning?.('Lesson completion is saved, but the ship component could not be saved. Free device storage and reopen the home screen to retry.');}
 updateShip();
}
function addAssistant(){
 const lesson=$('#lesson');if(!lesson||$('#oeaAssistant'))return;
 const box=document.createElement('div');box.id='oeaAssistant';box.className='oea-assistant';
 box.innerHTML='<img id="oeaAssistantImage" src="assets/assistant-radio.png" alt="Anime maritime English instructor"><div><b>OFFSHORE ENGLISH ACADEMY · VIRTUAL INSTRUCTOR</b><span id="oeaAssistantScene">Bridge · VHF communication</span><small id="oeaAssistantStatus">Ready. Listen, repeat and practise your maritime English.</small></div>';
 const title=$('#lessonObjective');if(title)title.insertAdjacentElement('afterend',box);
 const bubble=document.createElement('aside');bubble.id='oeaSpeakingBubble';bubble.className='oea-speaking-bubble';bubble.innerHTML='<img src="assets/bridge-navigation.jpg" alt="Maritime training scene"><div><b>LISTEN AND REPEAT</b><span></span></div>';document.body.appendChild(bubble);
}
window.oeaTermPlayback=false;
window.oeaShowSpeakingBubble=function(text,termMode){const bubble=$('#oeaSpeakingBubble');if(!bubble)return;bubble.classList.toggle('term-mode',!!termMode);const image=bubble.querySelector('img');const assistantImage=$('#oeaAssistantImage');if(!termMode&&image&&assistantImage){image.src=assistantImage.src;image.alt='Virtual maritime English instructor';}bubble.querySelector('span').textContent=String(text||'').slice(0,420);bubble.classList.add('show');const assistant=$('#oeaAssistant');if(assistant)assistant.classList.toggle('hidden',!!termMode);};
window.oeaHideSpeakingBubble=function(){const bubble=$('#oeaSpeakingBubble');if(bubble){bubble.classList.remove('show');bubble.style.backgroundImage='';}const assistant=$('#oeaAssistant');if(assistant)assistant.classList.remove('hidden');};
function scene(){
 const text=(($('#lessonTitle')?.textContent||'')+' '+($('#lessonModule')?.textContent||'')+' '+($('.tab.active')?.textContent||'')).toLowerCase();
 if(/engine|machinery|pump|generator|valve|maintenance/.test(text))return 'engine';
 if(/platform|offshore|rig|installation|personnel transfer/.test(text))return 'platform';
 if(/deck|cargo|crane|mooring|inspection|lifting|secur/.test(text))return 'deck';
 return 'bridge';
}
function updateAssistant(status='Ready. Listen, repeat and practise your maritime English.',pose=0){
 const box=$('#oeaAssistant');if(!box)return;
 const s=scene(),files=scenes[s],img=$('#oeaAssistantImage');
 const index=Math.max(0,Math.min(files.length-1,Number(pose)||0));
 if(img){img.src=files[index]||files[0];img.dataset.pose=String(index);}
 const label={bridge:'Bridge · VHF communication',deck:'Main deck · Cargo and safety',engine:'Engine room · Machinery and maintenance',platform:'Offshore platform · Operations'}[s];
 if($('#oeaAssistantScene'))$('#oeaAssistantScene').textContent=label;
 if($('#oeaAssistantStatus'))$('#oeaAssistantStatus').textContent=status;
}
function setAssistantSpeaking(termMode){
 if(termMode){const assistant=$('#oeaAssistant');if(assistant)assistant.classList.add('hidden');return;}
 updateAssistant('Audio playing. Listen carefully and repeat the phrase.',1);
}
function installModuleLocks(){
 if(typeof window.modules!=='function'||window.modules.__oeaLocked)return;
 const original=window.modules;
 const wrapped=function(){
  const d=done();
  $('#moduleGrid').innerHTML=COURSE_MODULES.map((m,i)=>{
   const n=m.lessons.filter(l=>d[i+'-'+l.id]===true).length,ok=unlocked(i);
   const complete=n===m.lessons.length;
   return `<button class="card ${ok?'':'oea-locked'}" data-m="${i}" ${ok?'':'disabled'}><img class="module-photo" src="${MODULE_PHOTOS[i]}" alt="${escapeHTML(m.title)}" loading="lazy" decoding="async"><b>MODULE ${String(i+1).padStart(2,'0')}</b><strong>${escapeHTML(m.title)}</strong><span class="muted">${n}/8 lessons completed</span><div class="progress"><span style="width:${n/8*100}%"></span></div><span class="oea-module-state">${complete?'✓ MODULE COMPLETE':ok?'UNLOCKED':'🔒 Complete the previous module to unlock'}</span></button>`;
  }).join('');
 };
 wrapped.__oeaLocked=true;window.modules=wrapped;
}
function installLessonLock(){
 if(typeof window.lessons!=='function'||window.lessons.__oeaLocked)return;
 const original=window.lessons;
 const wrapped=function(){
  if(!unlocked(mi)){alert('This module is locked. Complete all eight lessons in the previous module first.');show('modules');return;}
  original.apply(this,arguments);
  const mod=COURSE_MODULES[mi],d=typeof done==='function'?done():{},list=$('#lessonList');
  if(!mod||!list)return;
  [...list.querySelectorAll('[data-l]')].forEach((button,index)=>{
   const previous=mod.lessons[index-1],isUnlocked=index===0||!!previous&&d[mi+'-'+previous.id]===true;
   if(!isUnlocked){button.disabled=true;button.setAttribute('aria-disabled','true');button.title='Complete the previous lesson to unlock this one.';button.classList.add('oea-locked');if(!button.textContent.includes('🔒'))button.textContent+=' 🔒';}
   else{button.disabled=false;button.removeAttribute('aria-disabled');button.removeAttribute('title');button.classList.remove('oea-locked');}
  });
 };
 wrapped.__oeaLocked=true;window.lessons=wrapped;
}
function installExamExit(){
 const exam=$('#examContent');
 if(!exam||!exam.children.length||exam.dataset.oeaExit==='1')return;
 exam.dataset.oeaExit='1';
 const row=document.createElement('div');row.className='oea-exit-row';
 row.innerHTML='<button type="button" class="action oea-exit" id="oeaExitExam">EXIT EXAM · DISCARD ATTEMPT</button>';
 exam.insertBefore(row,exam.firstChild);
}
function exitExam(){
 if(!confirm('Exit this exam? All answers in this unfinished attempt will be discarded. You will return to the lesson material and must start a new attempt. Previously completed lessons and earned ship parts will remain.'))return;
 const exam=$('#examContent');if(exam){exam.replaceChildren();delete exam.dataset.oeaExit;}
 // Clear the private lexical exam data as well as the legacy window property.
 if(typeof currentExamData!=='undefined')currentExamData=null;
 window.currentExamData=null;
 if(typeof examMode!=='undefined')examMode=false;
 $('#tabs')?.classList.remove('hidden');
 $('.translation-tools')?.classList.remove('hidden');
 $('.audio-tools')?.classList.remove('hidden');
 $('#completionPanel')?.classList.remove('hidden');
 document.querySelectorAll('#lesson .content').forEach(x=>x.classList.toggle('active',x.id==='c-vocab'));
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.tab==='vocab'));
 $('#wordMeaning')?.classList.add('hidden');
 if(typeof stopOeaAudio==='function')stopOeaAudio();
 updateAssistant('Exam attempt discarded. Return to study, then start a fresh exam.');
 window.scrollTo(0,0);
}
function installTranslationParagraphs(){
 if(typeof window.translateSection!=='function'||window.translateSection.__oeaParagraphs)return;
 const original=window.translateSection;
 const wrapped=async function(panel,output,status,button){
  const key='m'+mi+'-l'+li+'-'+panel.id;
  let cache={};try{cache=JSON.parse(localStorage.getItem('oea_translation_cache_v1')||'{}')}catch(_){}
  const render=value=>{
   output.replaceChildren();
   String(value||'').split(/\n{2,}|\n/).map(x=>x.trim()).filter(Boolean).forEach(t=>{
    const p=document.createElement('p');p.textContent=t;output.appendChild(p);
   });
   output.classList.remove('hidden');
  };
  if(cache[key]){render(cache[key]);status.textContent='Traducción guardada en este dispositivo.';button.textContent='Ocultar traducción';return;}
  // Preserve the original translation provider and cache logic, then format its text.
  await original.apply(this,arguments);
  if(!output.classList.contains('hidden'))render(output.textContent);
 };
 wrapped.__oeaParagraphs=true;window.translateSection=wrapped;
}
function installCompletionMessage(){
 const gate=$('#reviewGate');
 if(gate)gate.textContent='Pass all five section tests with at least 80% and retest previously missed questions until each has two consecutive correct answers. Complete the online writing and speaking reviews; recurring grammar issue types must be absent in two consecutive reviews. Then pass the comprehensive exam with at least 85% on its objective questions before manually completing this lesson.';
}
function installRankObserver(){const el=$('#points');if(!el||el.dataset.oeaRankObserver==='1')return;el.dataset.oeaRankObserver='1';new MutationObserver(()=>updateRank()).observe(el,{childList:true,characterData:true,subtree:true});}
function checkAndRefresh(){
 addCSS();renderShip();awardParts();addAssistant();updateAssistant();installModuleLocks();installLessonLock();installTranslationParagraphs();installExamExit();installCompletionMessage();installRankObserver();
}
document.addEventListener('click',e=>{
 if(e.target.closest('#oeaExitExam')){exitExam();return;}
 if(e.target.closest('[data-tab]'))setTimeout(()=>updateAssistant(),0);
 if(e.target.closest('[data-m]'))setTimeout(()=>{checkAndRefresh();},0);
 if(e.target.closest('[data-l]'))setTimeout(()=>{checkAndRefresh();},0);
 const speakButton=e.target.closest('[data-speak]');if(speakButton){const termMode=!!speakButton.closest('.term-audio');window.oeaTermPlayback=termMode;setAssistantSpeaking(termMode);}
 if(e.target.closest('[data-practice]'))updateAssistant('Microphone practice active. Speak clearly in English.');
 if(e.target.id==='done')setTimeout(()=>{awardParts();modules();renderShip();},50);
});
const observer=new MutationObserver(()=>{installExamExit();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{checkAndRefresh();observer.observe(document.body,{childList:true,subtree:true});},{once:true});
else {checkAndRefresh();observer.observe(document.body,{childList:true,subtree:true});}
window.addEventListener('storage',e=>{if(e.key==='oea_done'){awardParts();modules();}});
window.addEventListener('online',()=>updateAssistant('Connection restored. Ready to continue studying.'));

// OEA — Instructor flotante al reproducir audio y traducción de vocabulario

const oeaBubbleCSS = document.createElement('style');

oeaBubbleCSS.textContent = `
.oea-assistant{display:flex!important}.oea-assistant.hidden{display:none!important}

#oeaSpeakingBubble{
 position:fixed;
 right:12px;
 bottom:18px;
 z-index:99999;
 width:min(340px,calc(100vw - 24px));
 display:none;
 align-items:center;
 gap:12px;
 padding:11px;
 background:#102d43;
 color:#fff;
 border:2px solid #e6b85c;
 border-radius:16px;
 box-shadow:0 5px 24px #0009;
}

#oeaSpeakingBubble.show{display:flex}

#oeaSpeakingBubble img{
 width:108px;
 height:108px;
 flex:0 0 108px;
 object-fit:contain;
 object-position:center;
 background:#fff;
 border-radius:12px;
 animation:oeaTalk .55s ease-in-out infinite alternate;
}

#oeaSpeakingBubble b{
 display:block;
 color:#e6b85c;
 font-size:11px;
}

#oeaSpeakingBubble span{
 display:block;
 font-size:13px;
 line-height:1.4;
 margin-top:5px;
}

#oeaSpeakingBubble i{
 display:block;
 color:#79d5ed;
 font-size:12px;
 margin-top:5px;
}

@keyframes oeaTalk{
 from{transform:translateY(0)}
 to{transform:translateY(-3px)}
}
`;

document.head.appendChild(oeaBubbleCSS);

let oeaBubbleTimer = null;
let oeaAudioStarted = false;

function oeaHideBubble(){
 const bubble = document.getElementById('oeaSpeakingBubble');

 if(bubble){
  bubble.classList.remove('show');
 }

 clearTimeout(oeaBubbleTimer);
}

function oeaShowBubble(phrase){
 let bubble = document.getElementById('oeaSpeakingBubble');

 if(!bubble){
  bubble = document.createElement('div');
  bubble.id = 'oeaSpeakingBubble';

  bubble.innerHTML = `
   <img alt="Virtual maritime English instructor">
   <div>
    <b>OFFSHORE ENGLISH ACADEMY</b>
    <span></span>
    <i>● SPEAKING</i>
   </div>
  `;

  document.body.appendChild(bubble);
 }

 const p = String(phrase || '').toLowerCase();

 let img = 'assets/assistant-radio-speaking.png';

 if(/warning|danger|emergency|fire|stop|caution|unsafe|mayday/.test(p)){
  img = 'assets/assistant-radio-speaking.png';
 }
 else if(/\?|what|where|when|who|which|how|why|confirm|could you/.test(p)){
  img = 'assets/assistant-deck-listening.png';
 }
 else if(/engine|pump|valve|generator|machinery|maintenance/.test(p)){
  img = 'assets/assistant-engine-thinking.png';
 }
 else if(/deck|cargo|crane|mooring|lifting|secure/.test(p)){
  img = 'assets/assistant-deck-explaining.png';
 }
 else if(/platform|offshore|transfer|installation/.test(p)){
  img = 'assets/assistant-platform.png';
 }
 else if(/hello|good morning|welcome|thank you|well done/.test(p)){
  img = 'assets/assistant-encouraging.png';
 }

 bubble.querySelector('img').src = img;
 bubble.querySelector('span').textContent = phrase;
 bubble.classList.add('show');
}

// Mostrar el instructor al pulsar la bocina.
document.addEventListener('click', event => {
 const target = event.target;

 if(!target || !target.closest) return;

 const stop = target.closest('#stopOeaAudio');

 if(stop){
  oeaHideBubble();
  return;
 }

 const button = target.closest('[data-speak]');

 if(!button) return;

 let phrase = '';

 try{
  phrase = decodeURIComponent(button.dataset.speak || '');
 }catch(error){
  phrase = button.dataset.speak || '';
 }

 oeaAudioStarted = false;

 oeaShowBubble(phrase);

 clearTimeout(oeaBubbleTimer);

 oeaBubbleTimer = setTimeout(() => {
  if(!oeaAudioStarted){
   oeaHideBubble();
  }
 },15000);

},true);

// Ocultar la burbuja al terminar o detener el audio.
const oeaStatus = document.getElementById('oeaAudioStatus');

if(oeaStatus && typeof MutationObserver !== 'undefined'){
 new MutationObserver(() => {
  const status = oeaStatus.textContent || '';

  if(/Playing in/i.test(status)){
   oeaAudioStarted = true;
   clearTimeout(oeaBubbleTimer);
  }

  if(/Audio finished|Audio stopped|Audio error|not supported|Could not start|There is no text/i.test(status)){
   oeaHideBubble();
  }
 }).observe(oeaStatus,{
  childList:true,
  subtree:true,
  characterData:true
 });
}

// Mostrar la traducción cerca de la palabra seleccionada.
const oeaOriginalWordMeaning = window.showWordMeaning;

if(typeof oeaOriginalWordMeaning === 'function'){
 window.showWordMeaning = async function(word,el){
  const box = document.getElementById('wordMeaning');

  const positionNote = () => {
   if(!box || !el) return;

   const rect = el.getBoundingClientRect();
   const height = box.offsetHeight || 55;
   const width = box.offsetWidth || 220;

   let top = rect.top - height - 10;

   if(top < 8){
    top = Math.min(window.innerHeight - height - 8, rect.bottom + 8);
   }

   const left = Math.max(8,Math.min(rect.left,window.innerWidth - width - 8));

   box.style.position = 'fixed';
   box.style.zIndex = '100000';
   box.style.width = 'max-content';
   box.style.maxWidth = 'calc(100vw - 24px)';
   box.style.margin = '0';
   box.style.top = top + 'px';
   box.style.left = left + 'px';
  };

  const result = oeaOriginalWordMeaning.call(this,word,el);
  positionNote();

  await result;
  positionNote();
 };
}

 
// Mostrar la traducción junto a la palabra pulsada.
let oeaWordAnchor = null;
const oeaWordBox = document.getElementById('wordMeaning');

function oeaPositionWordNote(){
 const box = oeaWordBox;
 const anchor = oeaWordAnchor;
 if(!box || !anchor || !anchor.isConnected || box.classList.contains('hidden')) return;

 const rect = anchor.getBoundingClientRect();
 const boxHeight = box.offsetHeight || 52;
 const boxWidth = Math.min(box.offsetWidth || 240, window.innerWidth - 16);
 let top = rect.top - boxHeight - 9;

 if(top < 8) top = Math.min(window.innerHeight - boxHeight - 8, rect.bottom + 9);
 const left = Math.max(8, Math.min(rect.left, window.innerWidth - boxWidth - 8));

 box.style.position = 'fixed';
 box.style.top = top + 'px';
 box.style.left = left + 'px';
 box.style.right = 'auto';
 box.style.bottom = 'auto';
 box.style.width = 'max-content';
 box.style.maxWidth = 'calc(100vw - 16px)';
 box.style.zIndex = '100000';
 box.style.margin = '0';
}

if(oeaWordBox){
 const style = document.createElement('style');
 style.textContent = '#wordMeaning.word-meaning{position:fixed!important;z-index:100000!important;box-sizing:border-box;max-width:calc(100vw - 16px);box-shadow:0 4px 16px #0018;}';
 document.head.appendChild(style);

 new MutationObserver(() => {
  requestAnimationFrame(oeaPositionWordNote);
 }).observe(oeaWordBox,{
  childList:true,
  subtree:true,
  characterData:true,
  attributes:true,
  attributeFilter:['class']
 });
}

document.addEventListener('click',event => {
 const word = event.target.closest && event.target.closest('[data-word]');
 if(!word) return;
 oeaWordAnchor = word;
 requestAnimationFrame(oeaPositionWordNote);
 setTimeout(oeaPositionWordNote,80);
});

window.addEventListener('scroll',oeaPositionWordNote,{passive:true});
window.addEventListener('resize',oeaPositionWordNote);

// Refuerzo de visibilidad de la burbuja del instructor.
document.addEventListener('click',event => {
 const button = event.target.closest && event.target.closest('[data-speak]');
 if(!button) return;

 setTimeout(() => {
  const bubble = document.getElementById('oeaSpeakingBubble');
  const status = document.getElementById('oeaAudioStatus')?.textContent || '';

  if(bubble && !/Audio finished|Audio stopped|Audio error|not supported|Could not start|There is no text/i.test(status)){
   bubble.classList.add('show');
  }
 },80);
});
// Burbuja amplia para mostrar al instructor completo.
const oeaFullBubbleStyle = document.createElement('style');

oeaFullBubbleStyle.textContent = `
#oeaSpeakingBubble{
  position:fixed!important;
  inset:8px!important;
  width:auto!important;
  height:auto!important;
  max-width:none!important;
  max-height:none!important;
  box-sizing:border-box!important;
  z-index:999999!important;
  display:none;
  flex-direction:column!important;
  justify-content:center!important;
  align-items:center!important;
  gap:14px!important;
  padding:16px!important;
  overflow:auto!important;
  text-align:center!important;
  background:#102d43!important;
  border:2px solid #e6b85c!important;
  border-radius:18px!important;
}

#oeaSpeakingBubble.show{
  display:flex!important;
}

#oeaSpeakingBubble img{
  display:block!important;
  width:auto!important;
  height:auto!important;
  max-width:94%!important;
  max-height:68vh!important;
  flex:0 1 auto!important;
  object-fit:contain!important;
  object-position:center!important;
  background:#fff!important;
  border-radius:14px!important;
}

#oeaSpeakingBubble b{
  font-size:14px!important;
}

#oeaSpeakingBubble span{
  font-size:17px!important;
  line-height:1.5!important;
}
`;

document.head.appendChild(oeaFullBubbleStyle);
})();
/* OFFSHORE ENGLISH ACADEMY — V29 exam approval gate
   This approval gate is included at the end of oea-update.js.
   Keeps existing course data, localStorage keys, points and review workflow.
   Objective exam pass mark: 85%.
*/
(() => {
  "use strict";

  if (window.__OEA_V29_EXAM_GATE_INSTALLED__) return;
  window.__OEA_V29_EXAM_GATE_INSTALLED__ = true;

  const PASS_MARK = 85;

  function currentLessonKey() {
    try {
      const lesson = COURSE_MODULES?.[mi]?.lessons?.[li];
      if (!lesson || lesson.id == null) return null;
      return `${mi}-${lesson.id}`;
    } catch (_) {
      return null;
    }
  }

  function readExamResult(key) {
    if (!key) return null;
    try {
      return JSON.parse(localStorage.getItem(`oea_exam_v2_${key}`) || "null");
    } catch (_) {
      return null;
    }
  }

  function evaluateAndSaveExam(key) {
    const result = readExamResult(key);
    if (!result) return null;

    const correct = Number(result.correct);
    const total = Number(result.total);
    if (!Number.isInteger(correct) || !Number.isInteger(total) || total !== 15 || correct < 0 || correct > total) {
      return null;
    }

    const percent = Math.round((correct / total) * 10000) / 100;
    const passed = (correct / total) >= (PASS_MARK / 100);
    const updated = {
      ...result,
      passMark: PASS_MARK,
      percent,
      passed
    };

    try {
      localStorage.setItem(`oea_exam_v2_${key}`, JSON.stringify(updated));
    } catch (_) {
      return null;
    }
    return updated;
  }

  // Wrap the existing comprehensive-exam submitter without replacing its
  // questions, review checks, feedback, or existing score calculation.
  const originalSubmit = window.submitComprehensiveExam;
  if (typeof originalSubmit === "function") {
    window.submitComprehensiveExam = async function (...args) {
      const keyBeforeSubmit = currentLessonKey();
      const startedAt = Date.now();
      const returned = await originalSubmit.apply(this, args);

      // Only evaluate a result written by this submission. An incomplete or
      // offline retry must not re-display a stale result from an earlier try.
      const submittedResult = readExamResult(keyBeforeSubmit);
      const savedAt = Date.parse(submittedResult?.at || '');
      if (!Number.isFinite(savedAt) || savedAt < startedAt) return returned;
      const result = evaluateAndSaveExam(keyBeforeSubmit);
      if (result) {
        const reviewsDone=typeof reviewIsDone==='function'&&reviewIsDone(keyBeforeSubmit,'writing')&&reviewIsDone(keyBeforeSubmit,'speaking');
        const message = result.passed && reviewsDone
          ? `EXAMEN APROBADO: ${result.percent}% (mínimo ${PASS_MARK}%).`
          : result.passed
            ? `CALIFICACIÓN OBJETIVA: ${result.percent}% (mínimo ${PASS_MARK}%). Tus revisiones de escritura y speaking siguen pendientes; la lección permanece bloqueada.`
            : `EXAMEN NO APROBADO: ${result.percent}%. Necesitas al menos ${PASS_MARK}%. Puedes repetirlo.`;
        window.alert(message);
      }
      return returned;
    };
  } else {
    console.error("[OEA V29] No se encontró submitComprehensiveExam; el control del examen no se instaló.");
  }

  // Stop the existing completion handler before it can award points or mark
  // the lesson complete unless the current lesson has a passed exam.
  document.addEventListener("click", function (event) {
    const button = event.target?.closest?.("#done");
    if (!button) return;

    const key = currentLessonKey();
    const result = readExamResult(key);
    if (!result || result.passed !== true || Number(result.passMark) !== PASS_MARK) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      const detail = result && Number.isFinite(Number(result.percent))
        ? ` Último resultado: ${Number(result.percent)}%.`
        : "";
      window.alert(
        `No puedes completar esta lección todavía. Primero debes aprobar el examen integral con al menos ${PASS_MARK}%.${detail}`
      );
    }
  }, true);

  console.info("[OEA V29] Control de aprobación del examen instalado: 85%.");
})();
