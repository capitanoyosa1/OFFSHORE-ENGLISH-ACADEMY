/* OFFSHORE ENGLISH ACADEMY — section assessment engine */
(function(){
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const storeKey = 'oea_section_tests_v2';
  const listen = (value,label='Listen',termMode=false) => { const encoded=encodeURIComponent(String(value??'')); return `<span class="audio-unit${termMode?' term-audio':''}"><button type="button" class="action" data-speak="${esc(encoded)}">🔊 ${label}</button><button type="button" class="action" data-practice="${esc(encoded)}">🎙 Repeat</button><span class="practice-note"></span></span>`; };
  function readScores(){ try{const value=JSON.parse(localStorage.getItem(storeKey)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{}}catch(_){return {}} }
  function writeScore(key,score,total,mastery){try{if(!Number.isInteger(score)||!Number.isInteger(total)||total<1||total>5||score<0||score>total)return false;const all=readScores(),previous=all[key]&&typeof all[key]==='object'&&!Array.isArray(all[key])?all[key]:{};const oldScore=Number(previous.score),oldTotal=Number(previous.total),keepPrevious=Number.isInteger(oldScore)&&Number.isInteger(oldTotal)&&oldTotal===total&&oldScore>=0&&oldScore<=oldTotal&&oldScore/oldTotal>score/total;all[key]={...previous,score:keepPrevious?oldScore:score,total:keepPrevious?oldTotal:total,lastScore:score,lastTotal:total,at:new Date().toISOString(),mastery};localStorage.setItem(storeKey,JSON.stringify(all));return true}catch(_){return false}}
  function updateMastery(key,questions,outcomes){const previous=readScores()[key]||{},prior=previous.mastery&&typeof previous.mastery==='object'&&!Array.isArray(previous.mastery)?previous.mastery:{},mastery={};questions.forEach((q,i)=>{const identity=JSON.stringify([String(q.q||''),String(q.audio||''),(q.options||[]).map(option=>[String(option.v??''),!!option.correct]).sort((left,right)=>left[0].localeCompare(right[0]))]),stored=prior[i],old=stored&&stored.identity===identity?stored:{},hadHistory=Number(old.incorrect)>0;if(outcomes[i]===true){if(hadHistory){const streak=(Number(old.correctStreak)||0)+1;mastery[i]={identity,question:q.q,why:q.why||'',attempts:(Number(old.attempts)||0)+1,incorrect:Number(old.incorrect)||0,correctStreak:streak,mastered:old.mastered===true||streak>=2,lastOutcome:'correct',lastAt:new Date().toISOString()};}}else{mastery[i]={identity,question:q.q,why:q.why||'',attempts:(Number(old.attempts)||0)+1,incorrect:(Number(old.incorrect)||0)+1,correctStreak:0,mastered:false,lastOutcome:'incorrect',lastAt:new Date().toISOString()};}});return mastery;}
  function renderMastery(panel,mastery){if(!panel)return;panel.replaceChildren();panel.className='mastery-note';const entries=Object.entries(mastery||{}).filter(([,v])=>v&&typeof v==='object'),pending=entries.filter(([,v])=>v.mastered!==true),mastered=entries.length-pending.length;const title=document.createElement('b');title.textContent='CAPTAIN’S REVIEW';panel.appendChild(title);const summary=document.createElement('p');summary.textContent=!entries.length?'No weak points recorded yet. Keep practising and check every answer.':pending.length?`${pending.length} weak point${pending.length===1?'':'s'} still need mastery. Retest until each has two consecutive correct answers. ${mastered} previously weak point${mastered===1?'':'s'} mastered.`:`All ${mastered} previously weak point(s) are mastered.`;panel.appendChild(summary);if(pending.length){const list=document.createElement('ul');pending.forEach(([index,item])=>{const li=document.createElement('li');li.textContent=`Question ${Number(index)+1}: ${item.question||'Review this item'} — attempted ${Number(item.attempts)||1} time(s), missed ${Number(item.incorrect)||1}; correct streak ${Number(item.correctStreak)||0}/2. Explanation: ${item.why||'Review the lesson and try again.'}`;list.appendChild(li);});panel.appendChild(list);}}
  function stableOptions(correct, pool){const values=[...new Set([correct,...pool])].slice(0,4);let seed=[...String(correct)].reduce((n,ch)=>n+ch.charCodeAt(0),0);for(let i=values.length-1;i>0;i--){seed=(seed*9301+49297)%233280;const j=seed%(i+1);[values[i],values[j]]=[values[j],values[i]];}return values.map(v=>({v,correct:v===correct}));}
  function renderQuiz(panel, id, title, questions, lessonKey){
    if(!panel || !questions.length)return;
    const box=document.createElement('section');box.className='section-test panel';box.innerHTML=`<h3>Section test · ${esc(title)}</h3><p class="muted">Answer each question and check your result. Your section score is saved on this device.</p>`;
    questions.forEach((q,i)=>{
      const item=document.createElement('div');item.className='quizq';item.innerHTML=`<b>${i+1}. ${esc(q.q)}</b>${listen(q.audio||q.q,q.audio?(id==='listeningTest'?'Listen to term':'Listen to message'):'Listen to question',id==='listeningTest')}`;
      q.options.forEach((o,j)=>{const row=document.createElement('div');const lab=document.createElement('label');lab.innerHTML=`<input type="radio" name="${id}_${i}" value="${j}"> ${esc(o.v)}`;row.appendChild(lab);row.insertAdjacentHTML('beforeend',listen(o.v,'Listen'));item.appendChild(row)});
      const fb=document.createElement('div');fb.className='feedback hidden';fb.id=`${id}_fb${i}`;item.appendChild(fb);box.appendChild(item);
    });
    const result=document.createElement('p');result.className='feedback';result.id=id+'_result';box.appendChild(result);
    const masteryPanel=document.createElement('div');renderMastery(masteryPanel,readScores()[lessonKey+'_'+id]?.mastery||{});box.appendChild(masteryPanel);
    const btn=document.createElement('button');btn.type='button';btn.className='primary';btn.textContent='CHECK SECTION TEST';
    btn.addEventListener('click',()=>{
      let score=0,answered=0;const outcomes=[];
      questions.forEach((q,i)=>{const selected=box.querySelector(`input[name="${id}_${i}"]:checked`);const fb=$(`#${id}_fb${i}`,box);fb.classList.remove('hidden');if(selected){answered++;const chosen=q.options[+selected.value],correct=!!chosen?.correct;outcomes[i]=correct;if(correct){score++;fb.textContent='✓ Correct. '+(q.why||'')}else fb.textContent='Review: '+(q.why||'Try again after reviewing this section.')}else{outcomes[i]=false;fb.textContent='Not answered. Review this question.';}});
      if(answered<questions.length){result.textContent=`You answered ${answered}/${questions.length}. Complete every question to receive a score.`;return;}
      result.textContent=`Section result: ${score}/${questions.length} (${Math.round(score/questions.length*100)}%). ${score===questions.length?'Excellent work.':'Review the explanations and try again.'}`;
      const resultKey=lessonKey+'_'+id,mastery=updateMastery(resultKey,questions,outcomes);if(!writeScore(resultKey,score,questions.length,mastery)){result.textContent+=' The result and mastery review could not be saved on this device. Free storage or check browser permissions, then submit the test again.';if(window.showStorageWarning)window.showStorageWarning('A section test result could not be saved. Free device storage and retake the section test.');return;}renderMastery(masteryPanel,mastery);const unresolved=Object.values(mastery).filter(x=>x&&x.mastered!==true).length;if(unresolved)result.textContent+=` Captain’s review: ${unresolved} weak point(s) remain; each needs two consecutive correct retest answers.`;else if(Object.keys(mastery).length)result.textContent+=' Captain’s review: all previously weak points are now mastered.';if(typeof window.refreshReviewGate==='function')window.refreshReviewGate();
    });
    box.appendChild(btn);
    const saved=readScores()[lessonKey+'_'+id];if(saved)result.textContent=`Previous result: ${saved.score}/${saved.total} (${Math.round(saved.score/saved.total*100)}%). You can take the test again.`;
    const translation=panel.querySelector('.section-translation');if(translation)panel.insertBefore(box,translation);else panel.appendChild(box);
  }
  function makeVocabulary(c){
    const words=c.vocabulary||[];return words.map((w,i)=>({q:`What is the Spanish meaning of “${w.en}”?`,options:stableOptions(w.es,words.map(x=>x.es)),why:`“${w.en}” means “${w.es}”.`}));
  }
  function makeDialogue(c){
    const lines=c.dialogue||[];
    return lines.slice(0,5).map((line,i)=>{
      const next=lines[i+1];
      if(!next)return null;
      return {
        q:'Listen to the message. Which line follows in this conversation?',
        audio:line[1],
        options:stableOptions(next[1],lines.filter((_,j)=>j!==i+1).map(x=>x[1])),
        why:`The next appropriate line is “${next[1]}” from ${next[0]}. Follow the exchange in its operational sequence.`
      };
    }).filter(Boolean);
  }
  function makeReading(c){
    const source=(c.comprehension||[]);
    return source.slice(0,5).map(q=>{
      const options=q.opts||q.options||[];
      const correctIndex=Number.isInteger(q.a)?q.a:options.findIndex(x=>x===q.answer);
      const correct=options[correctIndex];
      return {
        q:q.q,
        options:stableOptions(correct,options.filter((_,i)=>i!==correctIndex)),
        why:q.why||'Use evidence from the reading passage.'
      };
    }).filter(q=>q.q&&q.options.some(x=>x.correct));
  }
  function makeGrammar(c){
    const source=(c.exam&&c.exam.grammar_questions)||[];
    return source.slice(0,5).map(q=>{
      const options=q.opts||q.options||[];
      const correctIndex=Number.isInteger(q.a)?q.a:options.findIndex(x=>x===q.answer);
      const correct=options[correctIndex];
      return {
        q:q.q,
        options:stableOptions(correct,options.filter((_,i)=>i!==correctIndex)),
        why:q.why||'Review the grammar explanation and compare the sentence structures.'
      };
    }).filter(q=>q.q&&q.options.some(x=>x.correct));
  }
  function makeListening(c){
    const words=c.vocabulary||[];
    return words.slice(0,5).map((w,i)=>({
      q:'Listen to the spoken maritime term. What does it mean?',
      audio:w.en,
      options:stableOptions(w.es,words.filter((_,j)=>j!==i).map(x=>x.es)),
      why:`The spoken term is “${w.en}”, which means “${w.es}”. Listen again and repeat the term.`
    }));
  }
  window.renderOEASectionTests=function(mi,li){
    const lesson=window.OEA_MODULES?.[mi]?.lessons?.[li];if(!lesson)return;const c=lesson.content||{};const key=`m${mi+1}_l${lesson.id}`;
    renderQuiz($('#c-vocab'),'vocabTest','Vocabulary',makeVocabulary(c),key);
    renderQuiz($('#c-vocab'),'listeningTest','Listening',makeListening(c),key);
    renderQuiz($('#c-dialogue'),'dialogueTest','Dialogue',makeDialogue(c),key);
    renderQuiz($('#c-reading'),'readingTest','Reading',makeReading(c),key);
    renderQuiz($('#c-grammar'),'grammarTest','Grammar',makeGrammar(c),key);
  };
})();
