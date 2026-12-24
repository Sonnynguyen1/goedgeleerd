'use strict';
// Practice is independent of mission slots, retries and the final exam.
const monday=()=>dateShift(today(),-((new Date(today()+'T12:00:00Z').getUTCDay()+6)%7));
function restoreExpedition(result,raw){
 result.practice={};
 for(const k of ['farm','ski','hotel']){
  const dict=result.practice[k]={};
  for(const [id] of MathGame.topics.concat([['week']])) {
   const d=raw?.practice?.[k]?.[id];
   if(!d||!validLevel(d.level)||id==='week'&&d.week!==monday())continue;
   const valid=q=>q&&validPending(q,q.topic)&&MathGame.available(d.level).some(a=>a[0]===q.topic&&(id===q.topic||id==='week'));
   dict[id]={level:d.level,week:d.week,good:nonneg(d.good),phase:Math.min(4,nonneg(d.phase)),wrong:Math.min(2,nonneg(d.wrong)),
    recent:Array.isArray(d.recent)?d.recent.filter(a=>typeof a==='string').slice(-14):[],q:valid(d.q)?d.q:null,
    retry:valid(d.retry)?d.retry:null,delay:Math.min(3,nonneg(d.delay))}
  }
 }
}
function suggestedTopics(){
 const stats=current().extras.topicStats;
 function weight(t){const s=stats[t.id];return s?.wrong?s.wrong/(s.attempts+2):0}
 return topicRoute().flat().filter(t=>t.open).sort((a,b)=>weight(b)-weight(a))
}
function practicePicker(){
 const targets=suggestedTopics(),weak=targets.find(t=>current().extras.topicStats[t.id]?.wrong);
 const week=state.practice[currentKey].week;
 const n=week?.week===monday()?week.good:0;
 return '<section class="treasure"><div class="sea-copy"><span>De schatroute</span><h2>Op naar de schatkist</h2><p>Volg de stippellijn en haal je diploma bij de eindtoets.</p></div>'+
 '<button data-free="week" '+(n>=10?'disabled':'')+'><b>Weekmissie · '+n+'/10</b><span>'+(n>=10?'3 bouwsterren verdiend':'10 goed voor 3 bouwsterren')+'</span></button></section>'+
 '<details class="practice-list"><summary>Onbeperkt oefenen per onderwerp</summary><p>Kies zelf wat je wilt oefenen. Ook als de missie nog op slot staat. Elk goed antwoord telt voor je dagreeks en levert € 1 bedrijfsgeld op. Je missies blijven op dezelfde stand.</p>'+
 (weak?'<p><b>Oefentip</b> · '+esc(weak.label)+' ging eerder lastig. Probeer nog een paar sommen.</p>':'')+
 '<div>'+missionTopics(currentKey,state).map(([id,label])=>'<button class="secondary" data-free="'+id+'">'+esc(label)+'</button>').join('')+'</div></details>'
}
let practiceId=null;
function beginPractice(id){
 if(tab!=='sums'||currentKey==='park'||!['week',...missionTopics(currentKey,state).map(t=>t[0])].includes(id))return false;
 const pool=state.practice[currentKey],w=id==='week';
 if(pool[id]?.level!==state.level||w&&pool[id].week!==monday()){
  const phase=w?0:Math.min(4,Math.floor(topicCount(current(),id)/5));
  const good=w&&pool[id]?.week===monday()?pool[id].good:0;
  pool[id]={level:state.level,phase,week:monday(),good,wrong:0,q:null,recent:[],retry:null,delay:0}
 }
 if(w&&pool[id].good>=10)return false;
 topic=null;extraMode='expedition';practiceId=id;extraFeedback=null;
 renderTraining();window.scrollTo({top:0,behavior:'instant'});return true
}
function trainingQuestion(d,week){
 if(d.retry&&!d.delay){
  const q=d.retry;d.retry=null;return q
 }
 const list=suggestedTopics();
 const id=week?list[(d.good%3===0?0:1+Math.floor(d.good*2/3))%list.length].id:practiceId;
 let q;
 for(let i=0;i<30;i++){
  const phase=week?Math.min(4,Math.floor(topicCount(current(),id)/5)):d.phase;
  const n=1+5*(i>15?Math.floor(Math.random()*5):phase)+Math.floor(Math.random()*5);
  q=i%4===3?MathGame.generateWorld(state.level,id,currentKey,'',true):MathGame.missionQuestion(state.level,id,currentKey,n);
  if(!d.recent.includes(fingerprint(q)))break
 }
 d.recent.push(fingerprint(q));d.recent=d.recent.slice(-14);
 if(d.delay>0)d.delay--;
 return q
}
function renderTraining(){
 const d=state.practice[currentKey][practiceId],week=practiceId==='week';
 if(!d||week&&monday()!==d.week){extraBack();return}
 const fb=extraFeedback,done=week&&d.good>=10;
 if(!fb?.next&&!d.q&&!done){d.q=trainingQuestion(d,week);save()}
 const q=fb?.answered||d.q;
 if(!q){extraBack();return}
 const note=Learning.get(q.topic,state.level);
 const next=fb?.next;
 extraPracticeShell(week?'Weekmissie':'Vrij oefenen',week?d.good+' van 10 goed · 3 bouwsterren bij de finish · elke maandag opnieuw':d.good+' goed · onbeperkt · geen tijdslimiet',
  '<details class="tutor" '+(d.wrong>=2?'open':'')+'><summary>Hoe zat het ook alweer?</summary><p>'+esc(note.intro)+'</p><ul>'+note.rules.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul></details>'+
  extraProblem(q)+(next?'':extraInput(q))+(fb?'<div role="status" class="feedback visible '+fb.type+'"><b>'+esc(fb.title)+'</b>'+esc(fb.text)+'</div>':'')+
  (next?'<button class="primary" id="morePractice">'+(done?'Terug naar de schatkaart':'Volgende som')+'</button>':'<p class="small-muted">'+(3-d.wrong)+' '+(d.wrong===2?'poging':'pogingen')+' over · +€ 1 bij een goed antwoord</p>'));
 if(next){
  el('morePractice').addEventListener('click',()=>{if(done)extraBack();else{extraFeedback=null;renderTraining()}});
  el('morePractice').focus({preventScroll:true})
 }else{
  el('extraForm').addEventListener('submit',e=>{e.preventDefault();answerTraining(el('extraAnswer').value)});
  el('extraAnswer').focus({preventScroll:true})
 }
}
function answerTraining(value){
 if(extraMode!=='expedition'||tab!=='sums'||extraFeedback?.next)return false;
 const d=state.practice[currentKey][practiceId],q=d?.q,week=practiceId==='week';
 if(!q||week&&(d.good>=10||d.week!==monday())){extraBack();return false}
 if(!MathGame.parse(value,q.mode).length){
  extraFeedback={title:'Vul een geldig antwoord in.',text:q.mode==='time'?'Bijvoorbeeld 14:25.':'Gebruik cijfers, een komma of een breuk.',type:'try'};
  renderTraining();return false
 }
 const ok=MathGame.correct(value,q);
 recordAnswer(current(),q,value,ok,'training');
 if(ok){
  if(!d.wrong&&d.good%3===2)d.phase=Math.min(4,d.phase+1);
  d.good++;d.wrong=0;d.q=null;
  const won=week&&d.good===10;
  if(won)current().extras.stars+=3;
  extraFeedback={title:won?'Weekmissie gehaald! +3 bouwsterren en € 1':'Goed! +€ 1',text:q.explanation,type:'good',next:true,answered:q}
 }else if(++d.wrong===3){
  d.q=null;d.phase=Math.max(0,d.phase-1);d.wrong=0;
  if(!week&&!d.retry){d.retry=q;d.delay=2}
  extraFeedback={title:'Oplossing: '+q.display+' · geen geld',text:q.explanation+(d.retry===q?' Na twee andere sommen probeer je deze nog eens.':''),type:'info',next:true,answered:q}
 }else extraFeedback={title:'Probeer het nog eens.',text:q.hint,type:'try'};
 save();renderTraining();renderStats();return ok
}
