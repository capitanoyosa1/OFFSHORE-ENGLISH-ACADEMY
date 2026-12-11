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
const getParts = () => { try { return JSON.parse(localStorage.getItem(PARTS_KEY)||'[]'); } catch(_) { return []; } };
const setParts = a => localStorage.setItem(PARTS_KEY, JSON.stringify([...new Set(a)].sort((x,y)=>x-y)));
const allLessonsDone = idx => {
  const d = typeof done === 'function' ? done() : {};
  const mod = COURSE_MODULES[idx];
  return !!mod && mod.lessons.every(l => !!d[idx+'-'+l.id]);
};
const unlocked = idx => idx===0 || Array.from({length:idx},(_,i)=>i).every(allLessonsDone);
const partNames = ['Keel','Hull','Main deck','Superstructure','Bridge','Mast','Navigation array','VHF antennas','Cargo deck','Crane','Deck equipment','Thrusters','Safety systems','Offshore equipment','Final fittings','Completed vessel'];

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
 .oea-assistant img{width:112px;height:112px;object-fit:cover;object-position:center top;border-radius:8px;background:#dceaf2}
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
 .oea-rank-panel{background:#f5f8fa;border:1px solid #c6d5df;border-radius:14px;padding:14px;margin:14px 0;color:#183247}
 .oea-rank-panel h3{margin:0 0 10px;color:#173b55}
 .oea-rank-tracks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .oea-rank-track{background:#fff;border:1px solid #d6e0e6;border-radius:10px;padding:10px}
 .oea-rank-track b{display:block;margin-bottom:5px}
 .oea-rank-track small{display:block;color:#506777;line-height:1.4}
 .oea-rank-bar{height:8px;background:#e3eaf0;border-radius:10px;overflow:hidden;margin:8px 0}
 .oea-rank-bar i{display:block;height:100%;background:#267c9b}
 .oea-rank-badges{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
 .oea-rank-badge{border:1px solid #cbd7df;border-radius:20px;padding:5px 9px;font-size:11px;background:#fff;color:#516675}
 .oea-rank-badge.earned{background:#e3f4ea;border-color:#83c29b;color:#175b35;font-weight:800}
 @media(max-width:560px){.oea-rank-tracks{grid-template-columns:1fr}}
 .oea-locked{opacity:.55;filter:grayscale(.8);cursor:not-allowed!important;position:relative}
 .oea-lock-note{display:block;color:#f2c66e;font-size:11px;margin-top:5px}
 .oea-module-state{display:inline-block;margin-top:5px;font-size:11px;color:#f2c66e}
 @media(max-width:420px){.oea-assistant img{width:88px;height:88px}}
 `;
 document.head.appendChild(st);
}
function shipMarkup(){
 const shapes = [
  '<path d="M36 132 L58 146 L285 146 L316 132 L302 159 L76 159 Z"/>',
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
function renderShip(){
 const home=$('#home'); if(!home||$('#oeaShipPanel')) return;
 const parts=getParts();
 const panel=document.createElement('section');panel.id='oeaShipPanel';panel.className='oea-ship-panel';
 panel.innerHTML=`<h3>BUILD YOUR OFFSHORE VESSEL</h3><p class="muted">Complete each module to earn one ship component. English learning comes first.</p>${shipMarkup()}<div class="oea-ship-progress"><i style="width:${parts.length/16*100}%"></i></div><b>${parts.length}/16 components earned</b><p class="muted">${parts.length===16?'Your vessel is complete. All 16 modules finished!':parts.length?`Next component: ${partNames[parts.length]}`:'Start Module 01 to begin building your vessel.'}</p>`;
 const training=home.querySelector('h2'); if(training) training.parentNode.insertBefore(panel,training);
}
function updateShip(){
 const panel=$('#oeaShipPanel');if(!panel)return;
 const parts=getParts(),n=parts.length;
 panel.querySelectorAll('.oea-part').forEach((p,i)=>p.classList.toggle('on',parts.includes(i)));
 const bar=panel.querySelector('.oea-ship-progress i');if(bar)bar.style.width=(n/16*100)+'%';
 const b=panel.querySelector('b');if(b)b.textContent=n+'/16 components earned';
 const p=panel.querySelectorAll('p')[1];if(p)p.textContent=n===16?'Your vessel is complete. All 16 modules finished!':n?`Next component: ${partNames[n]}`:'Start Module 01 to begin building your vessel.';
}
function renderRanks(){
 const home=$('#home');if(!home)return;
 let panel=$('#oeaRankPanel');
 if(!panel){panel=document.createElement('section');panel.id='oeaRankPanel';panel.className='oea-rank-panel';const ship=$('#oeaShipPanel');if(ship)ship.insertAdjacentElement('afterend',panel);else home.appendChild(panel);}
 const d=done();
 const deckTotal=COURSE_MODULES.flatMap((m,i)=>m.lessons.map(l=>!!d[i+'-'+l.id])).filter(Boolean).length;
 const dpTotal=[8,9,10].flatMap(i=>(COURSE_MODULES[i]?.lessons||[]).map(l=>!!d[i+'-'+l.id])).filter(Boolean).length;
 const deck=[['Third Officer Deck L1',8],['Third Officer Deck L2',16],['Third Officer Deck L3',24],['Second Officer Deck L1',32],['Second Officer Deck L2',40],['Second Officer Deck L3',48],['Chief Officer L1',56],['Chief Officer L2',64],['Chief Officer L3',72],['Master L1',80],['Master L2',88],['Master L3',96]];
 const dp=[['DP Operator L1',3],['DP Operator L2',6],['DP Operator L3',8],['Senior DP L1',11],['Senior DP L2',14],['Senior DP L3',16],['Master DP L1',19],['Master DP L2',22],['Master DP L3',24]];
 const track=(items,total,label)=>{
  const earned=items.filter(x=>total>=x[1]),next=items.find(x=>total<x[1]),previous=earned.length?earned[earned.length-1][1]:0;
  const current=earned.length?earned[earned.length-1][0]:label+' · Candidate';
  const pct=next?Math.max(0,Math.min(100,(total-previous)/(next[1]-previous)*100)):100;
  return {current,next:next?.[0]||'All levels completed',total,pct};
 };
 const dtrack=track(deck,deckTotal,'Deck'),ptrack=track(dp,dpTotal,'DP');
 const badges=[...deck.map(([name,n])=>({name,earned:deckTotal>=n})),...dp.map(([name,n])=>({name,earned:dpTotal>=n}))];
 panel.innerHTML='<h3>CAREER RANK PROGRESSION</h3><div class="oea-rank-tracks"><div class="oea-rank-track"><b>Deck pathway · '+dtrack.current+'</b><small>'+deckTotal+'/96 completed lessons · Next: '+dtrack.next+'</small><div class="oea-rank-bar"><i style="width:'+dtrack.pct+'%"></i></div></div><div class="oea-rank-track"><b>DP pathway · '+ptrack.current+'</b><small>'+dpTotal+'/24 DP-related lessons · Next: '+ptrack.next+'</small><div class="oea-rank-bar"><i style="width:'+ptrack.pct+'%"></i></div></div></div><div class="oea-rank-badges">'+badges.map(x=>'<span class="oea-rank-badge '+(x.earned?'earned':'')+'">'+(x.earned?'✓ ':'🔒 ')+x.name+'</span>').join('')+'</div><p class="muted">Ranks are awarded from completed lessons, not from opening a lesson. Deck and DP progress are tracked separately.</p>';
}
function awardParts(){
 const d=done(),parts=getParts();let changed=false;
 COURSE_MODULES.forEach((m,i)=>{
  if(m.lessons.every(l=>!!d[i+'-'+l.id])&&!parts.includes(i)){parts.push(i);changed=true;}
 });
 if(changed)setParts(parts);
 updateShip();
 renderRanks();
}
function addAssistant(){
 const lesson=$('#lesson');if(!lesson||$('#oeaAssistant'))return;
 const box=document.createElement('div');box.id='oeaAssistant';box.className='oea-assistant';
 box.innerHTML='<img id="oeaAssistantImage" src="assets/assistant-radio.png" alt="Anime maritime English instructor"><div><b>OFFSHORE ENGLISH ACADEMY · VIRTUAL INSTRUCTOR</b><span id="oeaAssistantScene">Bridge · VHF communication</span><small id="oeaAssistantStatus">Ready. Listen, repeat and practise your maritime English.</small></div>';
 const title=$('#lessonObjective');if(title)title.insertAdjacentElement('afterend',box);
}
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
function setAssistantSpeaking(){
 updateAssistant('Audio playing. Listen carefully and repeat the phrase.',1);
}
function installModuleLocks(){
 if(typeof window.modules!=='function'||window.modules.__oeaLocked)return;
 const original=window.modules;
 const wrapped=function(){
  const d=done();
  $('#moduleGrid').innerHTML=COURSE_MODULES.map((m,i)=>{
   const n=m.lessons.filter(l=>d[i+'-'+l.id]).length,ok=unlocked(i);
   const complete=n===m.lessons.length;
   return `<button class="card ${ok?'':'oea-locked'}" data-m="${i}" ${ok?'':'disabled'}><b>MODULE ${String(i+1).padStart(2,'0')}</b><strong>${escapeHTML(m.title)}</strong><span class="muted">${n}/8 lessons completed</span><div class="progress"><span style="width:${n/8*100}%"></span></div><span class="oea-module-state">${complete?'✓ MODULE COMPLETE':ok?'UNLOCKED':'🔒 Complete the previous module to unlock'}</span></button>`;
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
 if(typeof window.refreshReviewGate==='function'){window.refreshReviewGate();return;}
 const gate=$('#reviewGate');
 if(gate)gate.textContent='Pass Vocabulary, Dialogue, Listening, Reading and Grammar section tests at 80% or higher, pass the comprehensive exam at 85% or higher, and finish the online writing and speaking reviews. Lesson completion remains manual.';
}
function checkAndRefresh(){
 addCSS();renderShip();renderRanks();awardParts();addAssistant();updateAssistant();installModuleLocks();installLessonLock();installTranslationParagraphs();installExamExit();installCompletionMessage();
}
document.addEventListener('click',e=>{
 if(e.target.closest('#oeaExitExam')){exitExam();return;}
 if(e.target.closest('[data-tab]'))setTimeout(()=>updateAssistant(),0);
 if(e.target.closest('[data-m]'))setTimeout(()=>{checkAndRefresh();},0);
 if(e.target.closest('[data-l]'))setTimeout(()=>{checkAndRefresh();},0);
 if(e.target.closest('[data-speak]'))setAssistantSpeaking();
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
.oea-assistant{display:none!important}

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

// Mostrar el instructor al pulsar cualquier control de audio, incluido el icono sin texto.
function oeaPhraseFromControl(button){const raw=button.dataset.speak||button.dataset.audioText||button.dataset.audio||'';if(raw){try{return decodeURIComponent(raw)}catch(error){return raw}}const label=button.getAttribute('aria-label')||button.title||'';if(label&&!/^(listen|speaker|audio|play audio)$/i.test(label.trim()))return label.replace(/^(listen to|play)\s*/i,'').trim();const host=button.closest('.word,.dialogue,.listen-row,.quizq,.exam-question');if(!host)return '';if(host.matches('.word'))return host.querySelector('b')?.textContent||'';if(host.matches('.listen-row'))return host.querySelector('p')?.textContent||'';const copy=host.cloneNode(true);copy.querySelectorAll('button,.audio-unit,.practice-note').forEach(x=>x.remove());return copy.textContent.replace(/\s+/g,' ').trim();}
document.addEventListener('click', event => {
 const target = event.target;

 if(!target || !target.closest) return;

 const stop = target.closest('#stopOeaAudio');

 if(stop){
  oeaHideBubble();
  return;
 }

 const button = target.closest('[data-speak],[data-audio-text],[data-audio],button[aria-label*="listen" i],button[title*="listen" i],button.speaker,button.audio-icon') || (target.closest('button') && /^(🔊|🔈|🔉|speaker)$/i.test(target.closest('button').textContent.trim()) ? target.closest('button') : null);

 if(!button) return;

 const phrase = oeaPhraseFromControl(button);
 if(!phrase) return;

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
      return JSON.parse(localStorage.getItem(`oea_exam_${key}`) || "null");
    } catch (_) {
      return null;
    }
  }

  function evaluateAndSaveExam(key) {
    const result = readExamResult(key);
    if (!result) return null;

    const correct = Number(result.correct);
    const total = Number(result.total);
    if (!Number.isFinite(correct) || !Number.isFinite(total) || total <= 0) {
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
      localStorage.setItem(`oea_exam_${key}`, JSON.stringify(updated));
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
        const message = result.passed
          ? `EXAMEN APROBADO: ${result.percent}% (mínimo ${PASS_MARK}%).`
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
