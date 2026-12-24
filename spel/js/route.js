'use strict';
// Each row after the first two is a choice. A completed branch opens the
// next row. Both branches are still required for world completion.
const syllabus=['getallen','keer','delen','geld','tijd','meten','meetkunde','data','komma','breuken','ratio','procent','verhaal'];
const routeTopics=level=>MathGame.available(level).sort((a,b)=>syllabus.indexOf(a[0])-syllabus.indexOf(b[0]));
function topicRoute(key=currentKey,data=state){
 const s=data.worlds[key],ts=missionTopics(key,data),rows=[];
 for(let i=0;i<ts.length;i+=i<2?1:2){
  const pair=ts.slice(i,i+(i<2?1:2)),prior=rows.at(-1);
  const open=!prior||prior.some(t=>t.done);
  rows.push(pair.map(([id,label])=>{
   const n=topicCount(s,id),retry=retryQueue(s,id).length;
   const started=!!(n||retry||s.pending[id]||s.warmups[id]);
   return {id,label,n,retry,done:n===TARGET&&!retry,open:open||started,step:rows.length+1}
  }))
 }
 return rows
}
const routeEntry=id=>topicRoute().flat().find(t=>t.id===id);
const readyForMission=(s,id)=>!!(s.warmups[id]?.passed||s.progress[id]||s.pending[id]||retryQueue(s,id).length);
function routeHint(rows){
 const next=rows.findIndex(row=>row.some(t=>!t.open));
 if(next===-1)return 'Alle onderwerpen zijn open. Maak ook je herkansingen af om de wereld te voltooien.';
 const before=rows[next-1],after=rows[next].filter(t=>!t.open);
 return 'Rond '+before.map(t=>t.label).join(' of ')+' af om '+after.map(t=>t.label).join(' en ')+' vrij te spelen.'
}
function routeTile(t){
 const {id,label,n,retry,open,done}=t;
 const badge=done?'Voltooid':open?topicPercent(current(),id)+'%':rwIcon('lock')+'Op slot';
 const cta=reviewing(current(),id)?'Herkansen':n||retry?'Ga verder':readyForMission(current(),id)?'Start missie':'Uitleg en voorbeeld';
 return '<button class="mission-card route-tile '+(!open?'tile-locked':done?'tile-done':'tile-open')+'" '+(done?'data-free':'data-topic')+'="'+id+'" '+(!open?'disabled aria-disabled="true"':'')+'><span class="mission-subject-icon">'+subjectIcon(id)+'</span><span class="tile-body"><span class="tile-head"><strong>'+esc(label)+'</strong><span class="tile-tag">'+badge+'</span></span>'+
 (open?missionBar(n,retry)+'<span class="tile-meta"><span>'+n+' / '+TARGET+' goed</span>'+(retry?'<span class="retry-label">'+retry+' '+(retry===1?'som':'sommen')+' te herkansen</span>':'')+(done?'<b>Vrij oefenen</b>':'<b>'+cta+' ›</b>')+'</span>':'')+'</span></button>'
}
function routeBoard(rows){
 const position=rows.findIndex(row=>row.some(t=>t.open&&!t.done));
 return rows.map((row,i)=>{
  let completed=row.every(t=>t.done),open=row.some(t=>t.open);
  return '<section class="route-step '+(i===position?'ship-here ':'')+(completed?'route-done':open?'route-available':'route-wait')+'" aria-label="Stap '+(i+1)+'"><span class="route-pin">'+(completed?'✓':i+1)+'</span><div class="route-pair">'+row.map(routeTile).join('')+'</div></section>'
 }).join('')
}
const firstSkills={
 getallen:['Splits het getal','Bij optellen komt er iets bij. Laat de tientallen staan en tel eerst de losse eenheden op. Bij aftrekken haal je iets weg.'],
 keer:['Tel gelijke groepjes','Het eerste getal vertelt hoeveel groepjes je hebt. Het tweede getal vertelt hoeveel er in elk groepje zitten.'],
 delen:['Verdeel eerlijk','Je verdeelt een totaal in even grote groepen. Zoek de keersom die bij de deelsom hoort.'],
 geld:['Van één naar meer','De prijs per stuk is wat één artikel kost. Neem die prijs zo vaak als je iets koopt.'],
 tijd:['Kijk naar de minuten','Links van de dubbele punt staan de uren, rechts de minuten. Een kwartier duurt 15 minuten en een halfuur duurt 30 minuten. Na 60 minuten begint het volgende uur.'],
 meten:['Van meter naar centimeter','Eén meter bestaat uit 100 centimeter. Voor elke hele meter tel je dus 100 centimeter.'],
 meetkunde:['Volg de rand','De omtrek is de afstand helemaal rondom. Tel alle vier de zijden op. De twee lange kanten zijn even lang en de twee korte ook.'],
 data:['Lees een grafiek of tabel','Zoek de dag uit de vraag. In de grafiek staat het aantal boven de staaf. In de tabel staat het rechts van de dag. Wissel van weergave om je antwoord te controleren.'],
 komma:['Reken met tienden','Het eerste cijfer na de komma telt de tienden. Tien tienden zijn samen één hele. Bij optellen zet je de komma’s onder elkaar.'],
 breuken:['Neem een deel','De onderste 2 in 1/2 verdeelt het geheel in twee gelijke delen. De bovenste 1 zegt dat je één deel neemt. Deel dus door 2.'],
 ratio:['Vergroot evenveel','Als je twee keer zoveel porties maakt, heb je ook twee keer zoveel van elk ingrediënt nodig. Laat beide aantallen met dezelfde factor groeien.'],
 procent:['Zoek de helft','Het hele aantal is 100%. De helft daarvan is 50%. Je vindt die helft door het aantal door 2 te delen.'],
 verhaal:['Wat wordt er gevraagd?','Lees de vraag en zoek de getallen die je nodig hebt. Komt er iets bij? Tel op. Gaat er iets weg? Trek af.']
};
function examplePair(id,avoid){
 const make=()=>MathGame.missionQuestion(state.level,id,currentKey,1);
 let demo=make(),trial=make();
 for(let i=0;i<40&&(trial.answer===demo.answer||trial.answer===avoid||fingerprint(trial)===fingerprint(demo));i++)trial=make();
 if(id==='data')trial.visual.kind='table';
 return {demo,trial,miss:0,passed:false}
}
function validWarmup(x,id){
 if(x?.passed===true)return {passed:true};
 if(validPending(x?.demo,id)&&validPending(x.trial,id))return {demo:x.demo,trial:x.trial,miss:Math.min(3,Math.max(0,Number(x.miss)||0)),passed:false};
 return null
}
function demoDiagram(id,q){
 // The drawing accompanies the worked example only. Leave the second sum unsolved.
 const parts=q.text.match(/\d+/g)?.map(Number)||[];
 const [a,b]=parts;
 const dots=(groups,size)=>'<span class="demo-dots">'+Array.from({length:groups},()=>'<span>'+('<i></i>').repeat(size)+'</span>').join('')+'</span>';
 let html='';
 if(id==='keer')html=dots(a,b);
 if(id==='delen')html=dots(b,q.answer);
 if(id==='getallen'||id==='verhaal'){
  const base=id==='getallen'?a-a%10:0;
  html='<span class="demo-add">'+(base?'<b>'+base+'</b>':'')+'<span>'+('<i></i>').repeat(a-base)+'</span><b>+</b><span>'+('<i></i>').repeat(b)+'</span></span>'
 }
 if(id==='breuken'||id==='procent')html='<span class="demo-strip"><small>Hele aantal &nbsp; '+MathGame.fmt(q.answer*2)+'</small><span><b>'+MathGame.fmt(q.answer)+'</b><b>'+MathGame.fmt(q.answer)+'</b></span></span>';
 if(id==='meten')html='<span class="demo-ruler">'+Array(a).fill('<i></i>').join('')+'</span><small>Elk vak is 100 cm</small>';
 if(id==='geld')html='<span class="demo-cost">'+Array(a).fill('<b>€ '+b+'</b>').join('')+'</span>';
 if(id==='tijd'){
  const clock=(minute)=>{
   const hand=(angle,length,color,width)=>'<path d="M32 32 V'+(32-length)+'" transform="rotate('+angle+' 32 32)" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>';
   return '<svg viewBox="0 0 64 64" width="70" height="70"><circle cx="32" cy="32" r="29" fill="#fffffa" stroke="#22695f" stroke-width="3"/>'+Array.from({length:12},(_,i)=>'<path d="M32 6v4" transform="rotate('+i*30+' 32 32)" stroke="#6b9589" stroke-width="2"/>').join('')+hand(minute*.5,14,'#173d43',4)+hand(minute*6,21,'#c27a26',2.8)+'<circle cx="32" cy="32" r="3" fill="#22695f"/></svg>'
  };
  html='<span class="demo-time">'+clock(a*60+b)+'<b>+'+parts[2]+' min →</b>'+clock(q.answer)+'</span>'
 }
 if(id==='meetkunde')html='<span class="demo-square"><b>'+a+' m</b><span>'+b+' m</span></span>';
 if(id==='ratio')html='<span class="demo-cost"><b>'+a+' porties · '+b+' g</b> × 2 <b>'+a*2+' porties · '+q.answer+' g</b></span>';
 if(id==='komma')html='<span class="demo-cost"><b>'+Math.round(q.answer*10)+' tienden</b> = <b>'+MathGame.fmt(q.answer)+'</b></span>';
 return html?'<div class="demo-art" aria-hidden="true">'+html+'</div>':''
}

function showWarmup(){
 const s=current(),id=topic,entry=routeEntry(id);
 if(!entry?.open||readyForMission(s,id))return;
 const w=s.warmups[id]??=examplePair(id),[title,intro]=firstSkills[id],demo=w.demo,trial=w.trial;
 const visual=q=>q.visual?graphHTML(q.visual):'';
 el('tabContent').innerHTML='<div class="warm-page"><div class="warm-top"><button class="secondary" id="backTopics">Alle onderwerpen</button>'+trophyButton()+'</div><article class="panel warm-panel"><div class="warm-title"><span class="mission-subject-icon">'+subjectIcon(id)+'</span><div><span class="kicker">Stap '+entry.step+' · '+esc(levelData().label)+'</span><h2>'+esc(entry.label)+'</h2></div></div><div class="warm-columns"><section class="warm-demo"><span class="kicker">1 · Zo werkt het</span><h3>'+esc(title)+'</h3><p>'+esc(intro)+'</p><div class="demo-paper"><strong>'+esc(demo.text)+'</strong>'+visual(demo)+demoDiagram(id,demo)+'<p>'+esc(demo.explanation)+'</p><b>Antwoord &nbsp; '+esc(demo.display)+'</b></div></section><section class="warm-trial"><span class="kicker">2 · Probeer het zelf</span><h3>Jouw voorbeeldsom</h3><p>Los deze som op om je 25 sommen te starten. Oefenen kost geen munten en telt niet mee voor je dagreeks.</p>'+visual(trial)+'<strong class="try-problem">'+esc(trial.text)+'</strong>'+(trial.unit?'<span class="small-muted">Antwoord in '+esc(trial.unit)+'</span>':'')+'<form id="trialForm" class="answer-form"><input id="trialAnswer" type="text" autocomplete="off" maxlength="35" aria-label="Antwoord op de voorbeeldsom" placeholder="'+(trial.mode==='time'?'Bijv. 14:25':'Jouw antwoord')+'" inputmode="'+(trial.mode==='time'?'text':'decimal')+'"><button id="trialCheck" type="submit" class="primary">Controleer</button></form><div id="trialFeedback" role="status" aria-live="polite"></div><button id="warmMore" class="text-btn">'+rwIcon('books')+' Meer uitleg</button></section></div></article></div>';
 el('backTopics').addEventListener('click',()=>{topic=null;showSums();renderStats()});
 el('trophyBook').addEventListener('click',showTrophies);
 el('warmMore').addEventListener('click',()=>{lesson=id;navigate('learn')});
 el('trialForm').addEventListener('submit',e=>{e.preventDefault();answerExample(el('trialAnswer').value)});
 if(w.miss)exampleFeedback(w);
 save()
}
function exampleFeedback(w){
 let solved=w.passed,reveal=w.miss>=3,box=el('trialFeedback');
 box.className='trial-note '+(solved?'trial-good':'');
 box.textContent=solved?'Goed gedaan! '+w.trial.explanation:reveal?'Het antwoord is '+w.trial.display+'. '+w.trial.explanation+' Probeer nu een nieuwe voorbeeldsom.':w.trial.hint+' Je hebt nog '+(3-w.miss)+(w.miss===2?' poging.':' pogingen.');
 if(solved||reveal){el('trialAnswer').disabled=true;el('trialCheck').textContent=solved?'Start de 25 sommen':'Nieuwe voorbeeldsom';el('trialCheck').focus()}
 else{el('trialAnswer').focus();el('trialAnswer').select()}
}
function answerExample(value){
 if(tab!=='sums'||!topic||!routeEntry(topic)?.open)return false;
 const s=current(),w=s.warmups[topic];if(!w?.trial)return false;
 if(w.passed){startTopic(topic);return true}
 if(w.miss>=3){s.warmups[topic]=examplePair(topic,w.trial.answer);showWarmup();el('trialAnswer').focus();return false}
 if(!MathGame.parse(value,w.trial.mode).length){
  el('trialFeedback').className='trial-note';el('trialFeedback').textContent=w.trial.mode==='time'?'Vul een tijd in, bijvoorbeeld 14:25.':'Vul je antwoord in met cijfers.';return false
 }
 if(MathGame.correct(value,w.trial)){
  w.passed=true;
  const list=s.history[topic]??=[];list.push(fingerprint(w.demo),fingerprint(w.trial))
 }else w.miss++;
 save();exampleFeedback(w);return w.passed
}

// Both entry points use the same test and resume the same attempt.
function examReady(){
 return currentKey!=='park'&&missionSummary(currentKey,state).complete&&topicRoute().flat().every(t=>t.done)
}
function examAction(e){
 if(!e)return 'Start eindtoets';
 return e.answers.length<e.questions.length?'Toets hervatten':'Bekijk resultaat'
}
function openFinalExam(){
 if(!examReady())return false;
 extraMode='exam';
 if(current().extras.exam)renderExam();else startExam();
 window.scrollTo({top:0,behavior:'instant'});return true
}
function finalExamStep(rows){
 const step=rows.length+1,exam=current().extras.exam,open=examReady(),passed=exam?.passed;
 const count=rows.flat().length,limit=Math.ceil(count*.8),remaining=rows.flat().filter(t=>!t.done).length;
 const mid=exam&&exam.answers.length<exam.questions.length;
 const detail=!open?'Rond nog '+remaining+' '+(remaining===1?'onderwerp':'onderwerpen')+' af, inclusief herkansingen.':
 mid?exam.answers.length+' van '+exam.questions.length+' vragen gemaakt. Je kunt verder waar je was.':
 exam?'Beste score '+exam.best+' van '+exam.bestTotal+'. '+(passed?'Je diploma ligt klaar.':'Bekijk je antwoorden of probeer het opnieuw.'):
 'Eén vraag per onderwerp. Haal minstens '+limit+' van de '+count+' goed voor je diploma en 5 bouwsterren.';
 return '<section class="route-step '+(passed?'route-done':open?'route-available':'route-wait')+'" aria-label="Stap '+step+' · Eindtoets"><span class="route-pin">'+(passed?'✓':step)+'</span><div class="route-pair">'+
 '<button type="button" class="mission-card route-tile exam-finale '+(open?'tile-open':'tile-locked')+'" id="routeExam" '+(open?'':'disabled')+'><span class="mission-subject-icon">'+rwIcon('diploma')+'</span><span class="tile-body"><span class="tile-head"><strong>Eindtoets</strong><span class="tile-tag">'+(!open?rwIcon('lock')+'Op slot':passed?'Diploma behaald':'Laatste stap')+'</span></span><span class="final-note">'+detail+'</span>'+(open?'<b>'+examAction(exam)+' ›</b>':'')+'</span></button></div></section>'
}
