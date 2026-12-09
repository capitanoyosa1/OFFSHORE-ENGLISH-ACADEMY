/* OFFSHORE ENGLISH ACADEMY — section assessment engine */
(function(){
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const storeKey = 'oea_section_tests_v1';
  const listen = (value,label='Listen') => { const encoded=encodeURIComponent(String(value??'')); return `<span class="audio-unit"><button type="button" class="action" data-speak="${esc(encoded)}">🔊 ${label}</button><button type="button" class="action" data-practice="${esc(encoded)}">🎙 Repeat</button><span class="practice-note"></span></span>`; };
  function readScores(){ try{return JSON.parse(localStorage.getItem(storeKey)||'{}')}catch(_){return {}} }
  function writeScore(key,score,total){const all=readScores();all[key]={score,total,at:new Date().toISOString()};localStorage.setItem(storeKey,JSON.stringify(all));}
  function stableOptions(correct, pool){const values=[...new Set([correct,...pool])].slice(0,4);let seed=[...String(correct)].reduce((n,ch)=>n+ch.charCodeAt(0),0);for(let i=values.length-1;i>0;i--){seed=(seed*9301+49297)%233280;const j=seed%(i+1);[values[i],values[j]]=[values[j],values[i]];}return values.map(v=>({v,correct:v===correct}));}
  function renderQuiz(panel, id, title, questions, lessonKey){
    if(!panel || !questions.length)return;
    const box=document.createElement('section');box.className='section-test panel';box.innerHTML=`<h3>Section test · ${esc(title)}</h3><p class="muted">Answer each question and check your result. Your section score is saved on this device.</p>`;
    questions.forEach((q,i)=>{
      const item=document.createElement('div');item.className='quizq';item.innerHTML=`<b>${i+1}. ${esc(q.q)}</b>${listen(q.q,'Listen to question')}`;
      q.options.forEach((o,j)=>{const row=document.createElement('div');const lab=document.createElement('label');lab.innerHTML=`<input type="radio" name="${id}_${i}" value="${j}"> ${esc(o.v)}`;row.appendChild(lab);row.insertAdjacentHTML('beforeend',listen(o.v,'Listen'));item.appendChild(row)});
      const fb=document.createElement('div');fb.className='feedback hidden';fb.id=`${id}_fb${i}`;item.appendChild(fb);box.appendChild(item);
    });
    const result=document.createElement('p');result.className='feedback';result.id=id+'_result';box.appendChild(result);
    const btn=document.createElement('button');btn.type='button';btn.className='primary';btn.textContent='CHECK SECTION TEST';
    btn.addEventListener('click',()=>{
      let score=0,answered=0;
      questions.forEach((q,i)=>{const selected=box.querySelector(`input[name="${id}_${i}"]:checked`);const fb=$(`#${id}_fb${i}`,box);fb.classList.remove('hidden');if(selected){answered++;const chosen=q.options[+selected.value];if(chosen?.correct){score++;fb.textContent='✓ Correct. '+(q.why||'')}else fb.textContent='Review: '+(q.why||'Try again after reviewing this section.')}else fb.textContent='Not answered. Review this question.';});
      if(answered<questions.length){result.textContent=`You answered ${answered}/${questions.length}. Complete every question to receive a score.`;return;}
      result.textContent=`Section result: ${score}/${questions.length} (${Math.round(score/questions.length*100)}%). ${score===questions.length?'Excellent work.':'Review the explanations and try again.'}`;
      writeScore(lessonKey+'_'+id,score,questions.length);
    });
    box.appendChild(btn);
    const saved=readScores()[lessonKey+'_'+id];if(saved)result.textContent=`Previous result: ${saved.score}/${saved.total} (${Math.round(saved.score/saved.total*100)}%). You can take the test again.`;
    const translation=panel.querySelector('.section-translation');if(translation)panel.insertBefore(box,translation);else panel.appendChild(box);
  }
  function makeVocabulary(c){
    const words=c.vocabulary||[];return words.map((w,i)=>({q:`What is the Spanish meaning of “${w.en}”?`,options:stableOptions(w.es,words.map(x=>x.es)),why:`“${w.en}” means “${w.es}”.`}));
  }
  function makeDialogue(c){
    const lines=c.dialogue||[],speakers=[...new Set(lines.map(x=>x[0]))];
    return lines.slice(0,Math.min(4,lines.length)).map(line=>({q:`Who says: “${line[1]}”`,options:stableOptions(line[0],speakers),why:`This line belongs to ${line[0]}.`}));
  }
  function makeReading(c){
    const text=String(c.reading||'');const sentences=text.split(/(?<=[.!?])\s+/).filter(x=>x.length>35);
    const questions=[];
    if(sentences[0])questions.push({q:`True or false: ${sentences[0]}`,options:stableOptions('True',['False']),why:'This statement is taken directly from the reading passage.'});
    const lower=text.toLowerCase();
    if(lower.includes('instead of guessing'))questions.push({q:'True or false: If information is uncertain, the officer should guess to keep the operation moving.',options:stableOptions('False',['True']),why:'The passage says to report uncertainty instead of guessing.'});
    else if(lower.includes('brief'))questions.push({q:'True or false: The passage recommends communication that is brief, factual and professional.',options:stableOptions('True',['False']),why:'The reading emphasizes brief, factual and professional communication.'});
    if(lower.includes('sms'))questions.push({q:'True or false: Actions must follow the vessel SMS, the Master’s orders and company procedures.',options:[{v:'True',correct:true},{v:'False',correct:false}],why:'This requirement is stated in the reading passage.'});
    return questions.slice(0,3);
  }
  function makeGrammar(c){
    const explanation=String(c.grammar?.explain||'');
    const pieces=explanation.split(/(?<=[.!?])\s+/).filter(x=>x.length>20);
    if(!pieces.length)return [];
    const correct=pieces[0].replace(/[“”]/g,'"');
    const pool=[correct,...(c.grammar.examples||[]).slice(0,3)];
    return [{q:'Which statement is part of the grammar rule explained in this lesson?',options:stableOptions(correct,pool),why:correct}];
  }
  window.renderOEASectionTests=function(mi,li){
    const lesson=window.OEA_MODULES?.[mi]?.lessons?.[li];if(!lesson)return;const c=lesson.content||{};const key=`m${mi+1}_l${lesson.id}`;
    renderQuiz($('#c-vocab'),'vocabTest','Vocabulary',makeVocabulary(c),key);
    renderQuiz($('#c-dialogue'),'dialogueTest','Dialogue',makeDialogue(c),key);
    renderQuiz($('#c-reading'),'readingTest','Reading',makeReading(c),key);
    renderQuiz($('#c-grammar'),'grammarTest','Grammar',makeGrammar(c),key);
  };
})();
