/* OFFSHORE ENGLISH ACADEMY — section assessment engine V4 */
(function(){
  'use strict';
  const $=(s,root=document)=>root.querySelector(s);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const storeKey='oea_section_tests_v2';
  const sections=['vocabTest','dialogueTest','readingTest','grammarTest'];
  const listen=(value,label='Listen')=>{const encoded=encodeURIComponent(String(value??''));return '<span class="audio-unit"><button type="button" class="action" data-speak="'+esc(encoded)+'">🔊 '+esc(label)+'</button><button type="button" class="action" data-practice="'+esc(encoded)+'">🎙 Repeat</button><span class="practice-note"></span></span>';};
  function readScores(){try{return JSON.parse(localStorage.getItem(storeKey)||'{}')}catch(_){return {};}}
  function writeScore(key,score,total){try{const all=readScores();all[key]={score,total,at:new Date().toISOString(),version:2};localStorage.setItem(storeKey,JSON.stringify(all));return true;}catch(_){return false;}}
  function seededShuffle(items,seedText){
    const values=items.slice();
    let seed=2166136261;
    for(const ch of String(seedText||'')){seed^=ch.charCodeAt(0);seed=Math.imul(seed,16777619);}
    for(let i=values.length-1;i>0;i--){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const j=seed%(i+1);
      [values[i],values[j]]=[values[j],values[i]];
    }
    return values;
  }
  function stableOptions(correct,pool,seedText=''){
    const values=[...new Set([correct,...pool].filter(v=>v!==undefined&&v!==null&&String(v).trim()))].slice(0,5);
    const marked=values.map(v=>({v,correct:String(v)===String(correct)}));
    return seededShuffle(marked,String(seedText)+'|'+String(correct)+'|'+values.join('|'));
  }
  function normalize(items){
    const seen=new Set(),out=[];
    (items||[]).forEach(q=>{if(!q||!q.q)return;const sig=String(q.q).trim().toLowerCase();if(seen.has(sig))return;seen.add(sig);
      const opts=Array.isArray(q.opts)?q.opts:q.options?.map(o=>o.v);
      const answer=Number.isInteger(q.a)?q.a:(Array.isArray(q.options)?q.options.findIndex(o=>o.correct):-1);
      if(!opts||answer<0||answer>=opts.length)return;
      const values=opts.map((v,i)=>({v:String(v),correct:i===answer}));
      const shuffled=seededShuffle(values,sig+'|'+values.map(x=>x.v).join('|'));
      out.push({q:String(q.q),options:shuffled,why:String(q.why||'Review the lesson explanation and confirm the operational meaning.')});
    });
    return out;
  }
  function renderQuiz(panel,id,title,questions,lessonKey){
    if(!panel)return;
    panel.querySelectorAll('.section-test[data-test-id="'+id+'"]').forEach(n=>n.remove());
    if(!questions.length)return;
    const box=document.createElement('section');box.className='section-test panel';box.dataset.testId=id;
    box.innerHTML='<h3>Section test · '+esc(title)+'</h3><p class="muted">Answer all five questions. A score of 80% or higher is required. You may review and retake this test.</p>';
    questions.forEach((q,i)=>{
      const item=document.createElement('div');item.className='quizq';
      item.innerHTML='<b>'+ (i+1)+'. '+esc(q.q)+'</b>'+listen(q.q,'Listen to question');
      q.options.forEach((o,j)=>{const row=document.createElement('div'),lab=document.createElement('label');lab.innerHTML='<input type="radio" name="'+id+'_'+i+'" value="'+j+'"> '+esc(o.v);row.appendChild(lab);row.insertAdjacentHTML('beforeend',listen(o.v,'Listen'));item.appendChild(row);});
      const fb=document.createElement('div');fb.className='feedback hidden';fb.id=id+'_fb'+i;item.appendChild(fb);box.appendChild(item);
    });
    const result=document.createElement('p');result.className='feedback';result.id=id+'_result';box.appendChild(result);
    const btn=document.createElement('button');btn.type='button';btn.className='primary';btn.textContent='CHECK SECTION TEST';
    btn.addEventListener('click',()=>{
      let score=0,answered=0;
      questions.forEach((q,i)=>{const selected=box.querySelector('input[name="'+id+'_'+i+'"]:checked');const fb=$('#'+id+'_fb'+i,box);fb.classList.remove('hidden');
        if(selected){answered++;const chosen=q.options[Number(selected.value)];if(chosen?.correct)score++;fb.textContent=chosen?.correct?'✓ Correct. '+q.why:'Review: '+q.why;}
        else fb.textContent='Not answered. Review this question.';
      });
      if(answered<questions.length){result.textContent='You answered '+answered+'/'+questions.length+'. Complete every question to receive a score.';return;}
      const saved=writeScore(lessonKey+'_'+id,score,questions.length);
      result.textContent='Section result: '+score+'/'+questions.length+' ('+Math.round(score/questions.length*100)+'%). '+(score/questions.length>=.8?'Passed. Section requirement completed.':'Not passed yet. Review the explanations and try again.')+(saved?'':' Your score could not be saved on this device; check storage and retake the test.');
      if(typeof window.refreshReviewGate==='function')window.refreshReviewGate();
    });
    box.appendChild(btn);
    const saved=readScores()[lessonKey+'_'+id];
    if(saved)result.textContent='Previous result: '+saved.score+'/'+saved.total+' ('+Math.round(saved.score/saved.total*100)+'%). '+(saved.score/saved.total>=.8?'Passed. You can retake the test.':'Not passed. Retake after reviewing.');
    const translation=panel.querySelector('.section-translation');if(translation)panel.insertBefore(box,translation);else panel.appendChild(box);
  }
  function makeVocabulary(c){return normalize((c.vocabulary||[]).map(w=>({q:'What is the Spanish meaning of “'+w.en+'”?',opts:[w.es,...(c.vocabulary||[]).filter(x=>x!==w).map(x=>x.es)],a:0,why:'“'+w.en+'” means “'+w.es+'”.'})));}
  function makeDialogue(c){
    const lines=c.dialogue||[],speakers=[...new Set(lines.map(x=>x[0]))];
    return lines.slice(0,5).map(line=>({q:'Who says: “'+line[1]+'”',options:stableOptions(line[0],speakers,line[1]),why:'This line belongs to '+line[0]+'.'}));
  }
  function makeReading(c){
    const exam=normalize(c.exam?.reading_questions||[]),comp=normalize(c.comprehension||[]);
    const merged=[...exam,...comp];
    if(merged.length>=5)return merged.slice(0,5);
    const sentences=String(c.reading||'').split(/(?<=[.!?])\s+/).filter(x=>x.length>35);
    sentences.forEach((sentence,i)=>{if(merged.length<5)merged.push({q:'According to the reading, is this statement correct? “'+sentence+'”',options:[{v:'True',correct:true},{v:'False',correct:false}],why:'This statement is taken directly from the lesson reading.'});});
    return merged.slice(0,5);
  }
  function makeGrammar(c){
    const exam=normalize(c.exam?.grammar_questions||[]),quiz=normalize(c.quiz||[]);
    const merged=[...exam,...quiz];
    const examples=c.grammar?.examples||[];
    examples.forEach((example,i)=>{
      if(merged.length<5)merged.push({q:'Which sentence is an example of “'+(c.grammar?.title||'the grammar focus')+'”?',options:stableOptions(example,examples.filter((_,j)=>j!==i).concat((c.phrases||[]).map(p=>p.en))),why:'This sentence is one of the lesson examples for '+(c.grammar?.title||'the grammar focus')+'.'});
    });
    const explanation=String(c.grammar?.explain||'');
    if(merged.length<5&&explanation)merged.push({q:'Which rule is explained in this lesson?',options:stableOptions(explanation,[String(c.grammar?.title||''),'Use an unrelated tense and omit the subject.','Avoid confirming the time or action.']),why:explanation});
    return merged.slice(0,5);
  }
  function lessonKey(mi,lesson){return 'm'+(mi+1)+'_l'+lesson.id;}
  window.oeaSectionTestsPassed=function(mi,li){
    const lesson=window.OEA_MODULES?.[mi]?.lessons?.[li];if(!lesson)return false;
    const key=lessonKey(mi,lesson),scores=readScores();
    return sections.every(id=>{const s=scores[key+'_'+id];return !!s&&s.total>0&&s.score/s.total>=.8;});
  };
  window.renderOEASectionTests=function(mi,li){
    const lesson=window.OEA_MODULES?.[mi]?.lessons?.[li];if(!lesson)return;
    const c=lesson.content||{},key=lessonKey(mi,lesson);
    renderQuiz($('#c-vocab'),'vocabTest','Vocabulary',makeVocabulary(c),key);
    renderQuiz($('#c-dialogue'),'dialogueTest','Dialogue',makeDialogue(c),key);
    renderQuiz($('#c-reading'),'readingTest','Reading',makeReading(c),key);
    renderQuiz($('#c-grammar'),'grammarTest','Grammar',makeGrammar(c),key);
    if(typeof window.refreshReviewGate==='function')window.refreshReviewGate();
  };
})();