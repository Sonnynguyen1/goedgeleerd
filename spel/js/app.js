'use strict';
const app=document.getElementById('app'),worlds=WorldArt.worlds;
const ORDER=['farm','ski','hotel','park'],KEY='rekenwereld-save-v1';
const capacity=key=>worlds[key].plots.length,TARGET=25,MAX_ATTEMPTS=3;
let testMode=false,realState=null;
// Door de server ingevuld bij het openen van /spelen: beheerder of speler met een account.
const toegang=document.documentElement.dataset,isBeheerder=toegang.rol==='beheer';
function initialWorld(key){return {coins:20,builds:key==='park'?[]:[{id:worlds[key].plots[0][0],plot:0}],correct:0,attempts:0,streak:0,best:0,missionLevel:null,warmups:{},progress:{},pending:{},history:{},review:{},errors:{},extras:ownExtras()}}
const validLevel=n=>MathGame.levels.some(v=>v.id===n);
const missionTopics=(key,data)=>key==='park'?[]:routeTopics(data.worlds[key].missionLevel||data.level);
const topicCount=(s,id)=>Math.max(0,Math.min(TARGET,Number(s.progress[id])||0));
const retryQueue=(s,id)=>s.review[id]||[];
const firstRoundCount=(s,id)=>Math.min(TARGET,topicCount(s,id)+retryQueue(s,id).length);
const reviewing=(s,id)=>firstRoundCount(s,id)>=TARGET&&retryQueue(s,id).length>0;
const topicPercent=(s,id)=>Math.round(topicCount(s,id)/TARGET*100);
const hasStarted=(s)=>Object.values(s.progress).some(n=>n>0)||Object.values(s.review).some(q=>q.length)||Object.values(s.errors).some(n=>n>0);
const isAccessible=(key,data)=>testMode||unlocked(key,data);
function missionSummary(key,data){let s=data.worlds[key],ts=missionTopics(key,data);let done=ts.filter(([id])=>topicCount(s,id)===TARGET).length,answered=ts.reduce((n,[id])=>n+topicCount(s,id),0),total=ts.length*TARGET;return {done,topics:ts.length,answered,total,percent:total?Math.floor(answered/total*100):0,complete:!!total&&!!s.missionLevel&&done===ts.length}}
const builtComplete=(key,data)=>worlds[key].plots.every(([id])=>data.worlds[key].builds.some(b=>b.id===id));
function complete(key,data){return builtComplete(key,data)&&(key==='park'?data.tycoon?.coasterLevel===5:missionSummary(key,data).complete)}
function unlocked(key,data){if(key==='park')return true;const i=ORDER.indexOf(key);return i>=0&&((data.unlockedWorlds||[]).includes(key)||ORDER.slice(0,i).every(k=>complete(k,data)))}
function rememberUnlocks(data){data.unlockedWorlds=ORDER.filter(k=>unlocked(k,data))}
function nextWorld(key){return key==='farm'?'ski':key==='ski'?'hotel':null}
// Each world's complete set of missions guarantees enough coins to buy every building,
// even if the player earns no streak bonuses.
function rewardFor(key,level){const budget=worlds[key].plots.reduce((n,p)=>n+p[2],0),slots=TARGET*MathGame.available(level).length;return Math.max(1,Math.ceil(budget/slots))}
function validPending(q,id){return q&&q.topic===id&&typeof q.text==='string'&&typeof q.display==='string'&&typeof q.hint==='string'&&typeof q.explanation==='string'&&Number.isFinite(q.answer)}
function load(){
 let previousSave=null;
 let result={schema:4,siteLayout:1,parkVersion:2,farmGuide:'new',level:8,world:'farm',worlds:{},hasPlayed:false,seriesAwards:[],worldExpansionVersion:2,unlockedWorlds:['farm']},oldSeriesAwards=undefined,wasExpanded=false,oldTycoon=null;
 try{let old=JSON.parse(localStorage.getItem(profileKey())||'null');if(old&&validLevel(old.level)&&worlds[old.world]){previousSave=old;result.welcomed=!!old.welcomed;result.farmGuide=['new','practice','done'].includes(old.farmGuide)?old.farmGuide:'new';
 if(old.dailyMix?.day===today()&&['farm','ski','hotel'].includes(old.dailyMix.key)&&validLevel(old.dailyMix.level)&&Array.isArray(old.dailyMix.queue)&&old.dailyMix.queue.length+old.dailyMix.good===15&&old.dailyMix.queue.every(q=>validPending(q,q?.topic)))result.dailyMix=old.dailyMix;result.balloon=[1,2,3].includes(old.balloon)?old.balloon:0;oldSeriesAwards=old.seriesAwards;oldTycoon=old.tycoon;wasExpanded=old.worldExpansionVersion===2;result.unlockedWorlds=ORDER.filter(k=>k==='farm'||(Array.isArray(old.unlockedWorlds)&&old.unlockedWorlds.includes(k)));result.level=old.level;result.world=old.world;result.hasPlayed=!!old.hasPlayed;for(let key of ORDER){
 let raw=old.worlds?.[key];if(!raw||!Array.isArray(raw.builds))continue;let valid=initialWorld(key),seen=new Set(valid.builds.map(v=>v.id)),occupied=new Set(valid.builds.map(b=>b.plot));
 // Existing ski station purchases are retained but are moved to reserved mountain/dal plots.
 let candidates=raw.builds.filter(b=>b&&worlds[key].plots.some(v=>v[0]===b.id)&&b.id!==valid.builds[0]?.id);
 if(key==='park'&&old.parkVersion!==2){
   // Older versions automatically included a free coaster on every unused profile.
   const active=candidates.length>1||old.tycoon?.coasterLevel>1||old.tycoon?.ops?.park?.coaster?.collected||raw.extras?.decor?.length;
   if(!active)candidates=[];
   else candidates.push({id:'parkGate',plot:1},{id:'ticketBooth',plot:19});
 }
 // Map each saved purchase by ID so an old free placement cannot block another building.
 for(const building of candidates){
 if(seen.has(building.id))continue;
 const plot=WorldArt.siteFor(key,building.id,building.plot);
 if(plot>=0){valid.builds.push({id:building.id,plot,...(Number.isFinite(building.plantedAt)?{plantedAt:building.plantedAt}:{})});seen.add(building.id);occupied.add(plot)}}
 for(const b of valid.builds){
  let oldB=raw.builds.find(x=>x?.id===b.id);
  if(WorldArt.canTurn(b.id)&&[1,2,3].includes(oldB?.turn))b.turn=oldB.turn;
  if([1,2,3].includes(oldB?.border))b.border=oldB.border;
 }
 if(raw.hideLots===true)valid.hideLots=true;
 for(const prop of ['coins','correct','attempts','streak','best'])if(Number.isFinite(raw[prop])&&raw[prop]>=0)valid[prop]=Math.floor(raw[prop]);
 if(validLevel(raw.missionLevel)){valid.missionLevel=raw.missionLevel;for(const [id] of MathGame.available(raw.missionLevel)){
 const intro=validWarmup(raw.warmups?.[id],id);if(intro)valid.warmups[id]=intro;
 let value=raw.progress?.[id];if(Number.isFinite(value))valid.progress[id]=Math.max(0,Math.min(TARGET,Math.floor(value)));
 if(Array.isArray(raw.review?.[id]))valid.review[id]=raw.review[id].filter(q=>validPending(q,id)).slice(0,TARGET-topicCount(valid,id));
 if(validPending(raw.pending?.[id],id)&&topicCount(valid,id)<TARGET){valid.pending[id]=raw.pending[id];if(Number.isFinite(raw.errors?.[id]))valid.errors[id]=Math.max(0,Math.min(MAX_ATTEMPTS-1,Math.floor(raw.errors[id])))}
 if(Array.isArray(raw.history?.[id]))valid.history[id]=raw.history[id].filter(v=>typeof v==='string').slice(-120);
 }}
 // The higher build prices must never strand a returning player. Credit only a real shortfall.
 if(old.schema!==4||!wasExpanded){const remaining=worlds[key].plots.filter(p=>!valid.builds.some(b=>b.id===p[0])).reduce((n,p)=>n+p[2],0),grade=valid.missionLevel||old.level,remainingQuestions=MathGame.available(grade).reduce((n,[id])=>n+TARGET-topicCount(valid,id),0);valid.coins=Math.max(valid.coins,remaining-remainingQuestions*rewardFor(key,grade));}
 restoreExtras(raw,valid);
 // Old snowparks included both advanced runs. Returning players keep them.
 if(!old.siteLayout&&key==='ski'&&seen.has('snowpark')&&seen.has('slope'))valid.extras.upgrades.slope=3;
 result.worlds[key]=valid;}}}catch{}
 for(const key of ORDER)if(!result.worlds[key])result.worlds[key]=initialWorld(key);
 if(result.worlds.farm.builds.length>1)result.farmGuide='done';
 restoreExpedition(result,previousSave);
 Tycoon.restore(result,oldTycoon);
 refundRetiredPurchases(result.tycoon,previousSave);
 // The bigger worlds do not revoke access that was earned in previous releases.
 if(!wasExpanded){const previousCounts={farm:20,ski:11};for(let k of ['farm','ski']){let n=nextWorld(k),s=result.worlds[k],oldComplete=worlds[k].plots.slice(0,previousCounts[k]).every(p=>s.builds.some(b=>b.id===p[0]))&&missionSummary(k,result).complete;if(oldComplete&&unlocked(k,result)&&!result.unlockedWorlds.includes(n))result.unlockedWorlds.push(n)}}
 rememberUnlocks(result);
 if(!unlocked(result.world,result))result.world=ORDER.filter(k=>k!=='park'&&unlocked(k,result)).at(-1)||'farm';
 restoreAchievements(result,oldSeriesAwards);
 return result;
}
let state=load(),selectedWorld=state.world,selectedLevel=state.level,currentKey=state.world,topic=null,lesson='getallen',question=null,selectedPlot=null,finished=false,wrongAttempts=0,toastTimer=null,view='lobby',tab='world',answerDraft='',feedbackState=null,questionRound=null;
const el=id=>document.getElementById(id);
function save(){if(testMode)return true;rememberUnlocks(state);try{localStorage.setItem(profileKey(),JSON.stringify(state));return true}catch{return false}}
function notify(message){let e=el('toast');clearTimeout(toastTimer);e.textContent=message;e.classList.add('show');toastTimer=setTimeout(()=>e.classList.remove('show'),3700)}
function current(){return state.worlds[currentKey]}
function levelData(id=state.level){return MathGame.levels.find(l=>l.id===id)||MathGame.levels[4]}
const coin=(large=false)=>rwIcon('coin',large?'coin-large':'coin-small');
function esc(s){return String(s).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]))}
function toggleTestMode(){
 if(!isBeheerder)return;
 extraMode=null;extraFeedback=null;bookActive=null;clearAchievementNotices();
 if(!testMode){save();realState=state;state=JSON.parse(JSON.stringify(state));testMode=true;for(const key of ORDER){state.worlds[key].coins=Math.max(state.worlds[key].coins,50000);state.worlds[key].extras.stars=9999}state.tycoon.cash=999999;state.tycoon.learned=9999}
 else{testMode=false;state=realState;realState=null}
 lobby();window.scrollTo({top:0,behavior:'instant'});
}
function accountBanner(){
 const tot=toegang.tot?new Date(toegang.tot+'T12:00:00').toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'}):'';
 return '<div class="test-banner"><div><strong>'+(isBeheerder?'Ingelogd als beheerder':'Account '+esc(toegang.account||''))+'</strong>'+(tot?'<p>Werkt tot en met '+tot+'.</p>':'')+'</div><form method="post" action="/uitloggen"><button class="secondary">Uitloggen</button></form></div>';
}
function testBanner(){return '<div class="test-banner '+(testMode?'test-active':'')+'"><div><strong>'+(testMode?'Testmodus actief':'Voor ouders / makers')+'</strong><p>'+(testMode?'Alle werelden zijn toegankelijk. Je hebt testmunten. Niets in deze modus verandert je echte spelvoortgang.':'Bekijk en test alle werelden zonder je echte voortgang te wijzigen.')+'</p></div><button class="secondary" id="testToggle">'+(testMode?'Testmodus afsluiten':'Testmodus openen')+'</button></div>'}
// Balloon stitched in six gores, with a separate swinging basket.
function airshipArt(){return `<button type="button" class="balloon" id="balloon" title="Geef je luchtballon een andere kleur" aria-label="Kleur van de luchtballon veranderen" data-paint="${state.balloon||0}"><svg viewBox="0 0 124 162" aria-hidden="true">
<defs><linearGradient id="silk" x1="0" x2="1" y1="0" y2=".5"><stop stop-color="#ffad5c"/><stop offset=".44" stop-color="#fb633e"/><stop offset="1" stop-color="#bc3d29"/></linearGradient><linearGradient id="linen"><stop stop-color="#fffadf"/><stop offset="1" stop-color="#ffd798"/></linearGradient></defs>
<g class="basket"><path d="M47 103l7 29m22-29-7 29" stroke="#674236" stroke-width="3"/><path d="M48 127h28l-4 18q-10 5-20 0Z" fill="#b46b33"/><path fill="#f3ac50" d="M49 130h15l-1 14H52Z"/><rect x="46" y="125" width="32" height="6" rx="3" fill="#754327"/></g>
<path d="M62 7C26 7 6 29 9 58q2 21 38 51h30q36-30 38-51C118 29 98 7 62 7Z" fill="url(#silk)"/>
<path d="M62 7C32 9 21 28 26 58Q31 86 50 108h8C37 50 47 12 62 7M62 7C92 9 103 28 98 58Q93 86 74 108h-8C87 50 77 12 62 7" fill="url(#linen)"/>
<path d="M12 63q12 11 17 2 13 14 18 2 14 14 30 0 8 12 18-2 7 9 17-2" fill="none" stroke="#ffda71" stroke-width="3.3" stroke-linecap="round"/>
<rect x="44" y="105" width="36" height="9" rx="4" fill="#88402b"/><path d="M19 38Q25 23 39 19" fill="none" stroke="#fff" opacity=".52" stroke-width="5" stroke-linecap="round"/></svg></button>`}
function rideArt(){return `<svg class="train" viewBox="0 0 200 88" aria-hidden="true">
<circle cx="69" cy="50" r="44" fill="#ffce65"/>
<path d="M27 92V53M46 92V40M65 92V34M85 92V42M106 92V61M127 92V71M153 92V68M175 92V56M196 92V45" fill="none" stroke="#bd7450" stroke-width="4"/>
<path d="M-20 79C25 79 32 27 68 33S121 114 206 36" stroke="#934c39" stroke-width="9" fill="none"/>
<path d="M-20 77C25 77 32 25 68 31S121 112 206 34" stroke="#fff6cb" stroke-width="3" fill="none"/>
${[0,1,2].map((n)=>'<g class="carriage" style="--delay:'+(-1.85+n*.5)+'s"><g transform="translate(-12 -24)"><circle cx="11" cy="6" r="5" fill="#744237"/><circle cx="12" cy="7" r="4" fill="#f8b882"/><path d="M3 11h20l-3 9H5Z" fill="'+['#ea5343','#246d69','#ea5343'][n]+'"/><circle cx="8" cy="20" r="2.5" fill="#283f43"/><circle cx="17" cy="20" r="2.5" fill="#283f43"/></g></g>').join('')}
</svg>`}
const routeKeys=['farm','ski','hotel'];
function routeWorld(){return routeKeys.filter(k=>unlocked(k,state)).at(-1)||'farm'}
function levelPicker(key){
 const s=state.worlds[key],fixed=hasStarted(s),n=fixed?s.missionLevel:state.level;
 if(key==='park')return '';
 return '<label class="grade-choice"><span>Rekenniveau</span><select id="grade-'+key+'" '+(fixed?'disabled':'')+' aria-label="Niveau voor '+esc(worlds[key].name)+'">'+MathGame.levels.map(l=>'<option value="'+l.id+'" '+(l.id===n?'selected':'')+'>'+esc(l.label)+'</option>').join('')+'</select></label>'
}
function drawHome(key){
 const canvas=el('preview-'+key);if(!canvas)return;
 if(Valley.cover(key,canvas))return;
 if(!isAccessible(key,state)){
  if(['hotel','ski'].includes(key)&&Valley.previewWorld(key,canvas,worlds[key].plots.map(([id])=>({id,plot:WorldArt.fixedPlot(key,id)})),{upgrades:{slope:3}},motionTime))return;
  return WorldArt.preview(canvas,key)
 }
 const s=state.worlds[key],growth={};
 if(key==='farm')for(const id of ['field','corn','flowerfield']){let x=Tycoon.info(state,key,id);if(x)growth[id]=x.progress}
 if(Valley.previewWorld(key,canvas,s.builds,{...s.extras,growth,pavilion:state.tycoon.pavilion,coasterLevel:state.tycoon.coasterLevel,ticketPrice:state.tycoon.ticketPrice},motionTime))return;
 WorldArt.drawMap(canvas,key,s.builds,null,false,motionTime,{...s.extras,growth,pavilion:state.tycoon.pavilion,coasterLevel:state.tycoon.coasterLevel,ticketPrice:state.tycoon.ticketPrice,showLots:false,home:true})
}
function travelScene(key,main){
 const name=esc(worlds[key].name),open=isAccessible(key,state),s=state.worlds[key],done=complete(key,state),prior=routeKeys[routeKeys.indexOf(key)-1],park=key==='park',ms=missionSummary(key,state);
 const level=park?'Bonuswereld':'Wereld '+(routeKeys.indexOf(key)+1),intro=main&&!state.welcomed&&!state.hasPlayed&&!testMode;
 const sub=park?WorldArt.parkPlan(s.builds).name:ms.percent+'% van de sommen af';
 const goal=done?'Voltooid':open?level:level+' op slot';
 const label=park?'Naar het park':hasStarted(s)||s.builds.length>1||s.missionLevel?'Verder spelen':'Start met spelen';
 const status=!open?'<p class="unlock-copy">Bouw alles in <strong>'+worlds[prior].name+'</strong> en rond daar alle rekenmissies af.</p>':intro?
 '<div class="welcome" id="firstGuide"><p>'+rwIcon('pencil')+'<span>Maak <b>sommen</b> en verdien munten.</span></p><p>'+rwIcon('sprout')+'<span>Tik op een <b>plusje</b> om te bouwen.</span></p><p>'+rwIcon('cash')+'<span>Haal je opbrengst op voor het <b>pretpark</b>.</span></p></div>':
 '<div class="journey-progress"><div><strong>'+s.builds.length+' van '+capacity(key)+' gebouwd</strong><span>'+sub+'</span></div><div class="route-track"><i style="width:'+100*s.builds.length/capacity(key)+'%"></i></div></div>';
 const image='<canvas '+(main&&s.builds.length<=3?'class="closeup" ':'')+'width="'+(main?1440:768)+'" height="'+(main?912:486)+'" aria-label="'+name+'" id="preview-'+key+'"></canvas>';
 return '<article class="destination '+key+(main?' featured':'')+(open?'':' sealed')+'" data-key="'+key+'"><div class="vista">'+image+(main?airshipArt():'')+(!open?'<div class="lock-emblem">'+rwIcon('lock')+'</div>':'')+'</div><div class="travel-copy"><div class="eyebrow">'+rwIcon(!open?'lock':done?'trophy':park?'star':'world')+goal+'</div><'+(main?'h1':'h3')+'>'+name+'</'+(main?'h1':'h3')+'>'+status+(open?'<div class="journey-controls">'+levelPicker(key)+'<button class="primary embark" '+(main?'id="startBtn"':'')+' data-enter="'+key+'">'+label+'</button></div>':'')+'</div></article>'
}
function parkTicket(){
 return '<button class="park-pass" data-enter="park">'+rideArt()+'<span><b>WonderPark</b><small>Bouw met je bedrijfsgeld, zonder sommen.</small></span><strong>'+money(state.tycoon.cash)+' in kas</strong><span class="ticket-stub">Naar het park</span></button>'
}
function lobby(){
 closeMapDialog();view='lobby';selectedWorld=isAccessible(state.world,state)?state.world:routeWorld();
 selectedLevel=state.worlds[selectedWorld].missionLevel||state.level;
 el('menuBtn').hidden=true;
 const daily=seriesStatus(state);
 el('topStatus').textContent=testMode?'Testmodus':'';
 let others=routeKeys.filter(k=>k!==selectedWorld);
 const next=nextWorld(selectedWorld);
 if(next)others=[next,...others.filter(k=>k!==next)];
 if(selectedWorld==='park')others=[routeWorld(),...others.filter(k=>k!==routeWorld())];
 app.innerHTML='<section class="atlas"><div class="home-tools"><h2>'+(state.hasPlayed?'Jouw wereld':'Welkom bij RekenWereld')+'</h2>'+(testMode?'<button class="secondary" id="testToggle">Testmodus afsluiten</button>':'<button id="playerMenu" class="player-name" aria-expanded="false" aria-controls="playerOptions">'+avatarArt(profile().avatar)+esc(profile().name)+'<i></i></button>')+'</div>'+
 (testMode?'':'<div id="playerOptions" hidden>'+profilePanel()+(isBeheerder?testBanner():'')+accountBanner()+'</div>')+
 streakBanner(daily)+'<div id="journey">'+travelScene(selectedWorld,true)+'<div class="home-actions">'+mixCard()+(selectedWorld==='park'?'':parkTicket())+'</div><section class="route-list"><h2>'+(selectedWorld==='park'?'Rekenwerelden':selectedWorld==='farm'?'Volgende werelden':'Andere werelden')+'</h2>'+others.map(k=>travelScene(k,false)).join('')+'</section></div></section>';
 if(!testMode)el('playerMenu').addEventListener('click',()=>{let pane=el('playerOptions');pane.hidden=!pane.hidden;el('playerMenu').setAttribute('aria-expanded',!pane.hidden)});
 el('testToggle')?.addEventListener('click',toggleTestMode);bindProfiles();
 el('streakDetails').addEventListener('click',openRewards);
 el('dailyPush').addEventListener('click',streakAction);
 drawRewardArt();
 el('startMix').addEventListener('click',startMix);
 el('balloon').addEventListener('click',()=>{state.balloon=((state.balloon||0)+1)%4;el('balloon').setAttribute('data-paint',state.balloon);save()});
 el('journey').addEventListener('click',e=>{let b=e.target.closest('[data-enter]');if(!b)return;let key=b.dataset.enter;if(!isAccessible(key,state))return;
 let n=Number(el('grade-'+key)?.value);selectedLevel=validLevel(n)?n:state.level;startWorld(key,selectedLevel)});
 Valley.welcome(selectedWorld);ORDER.forEach(drawHome);
 if(!state.welcomed&&!state.hasPlayed&&!testMode)gameTour.open();
}
function startWorld(key,level=state.level){
 if(el('startTour').open)el('startTour').close();
 closeMapDialog();
 if(!isAccessible(key,state)){notify('Voltooi eerst het vorige level!');return false}
 let w=state.worlds[key];if(key!=='park'){if(w.missionLevel&&hasStarted(w))level=w.missionLevel;if(w.missionLevel!==level){w.missionLevel=level;w.warmups={};w.progress={};w.pending={};w.history={};w.review={};w.errors={};if(w.extras.daily&&!w.extras.daily.rewarded){w.extras.daily.q=null;w.extras.daily.wrong=0}w.extras.exam=null;}state.level=level;}state.welcomed=true;extraMode=null;extraFeedback=null;bookActive=null;state.world=key;state.hasPlayed=true;currentKey=key;topic=null;lesson='getallen';selectedPlot=null;question=null;finished=false;feedbackState=null;answerDraft='';tab='world';save();newGame();window.scrollTo({top:0,behavior:'instant'});return true;
}
// Guide the first purchase using the actual wallet and shop, without blocking free play.
function farmTour(){return currentKey==='farm'&&!testMode&&state.farmGuide!=='done'&&current().builds.length===1}
function fieldGoal(){let price=worlds.farm.plots.find(p=>p[0]==='field')[2];return {price,missing:Math.max(0,price-current().coins)}}
function stepInfo(){
 if(farmTour()){
  const {price,missing}=fieldGoal(),practice=state.farmGuide==='practice',onMap=tab==='world';
  if(!missing)return [3,'Je hebt genoeg munten!',onMap?'Bouw de akker op het gele plusje.':'Je akker kost '+price+' munten. Ga terug naar je boerderij.',onMap?'Bouw de akker':'Terug naar de akker',onMap?'shop':'return'];
  if(!practice&&onMap)return [1,'Je eerste akker','Tik op Bouwen om te zien wat een akker kost.','Bouwen','shop'];
  return [2,'Nog '+missing+' munten voor de akker','Je hebt '+current().coins+' van de '+price+' munten. Elke goede som levert minstens '+rewardFor('farm',state.level)+' munten op.',onMap||!topic?'Maak sommen':'', 'earn'];
 }
 if(currentKey==='park'&&tab==='world'){
  let plan=WorldArt.parkPlan(current().builds),num=WorldArt.guestCount(current().builds,state.tycoon.coasterLevel,state.tycoon.ticketPrice);
  if(!plan.available.length)return null;
  let focus=plan.required&&worlds.park.plots.find(item=>item[0]===plan.required);
  let collect=focus&&state.tycoon.cash<focus[2];
  return [plan.step+1,plan.name+(num?' · '+num+' bezoekers':''),plan.hint,collect?'Naar de kassa':focus?'Bouw '+focus[1].toLowerCase():'Bouwen',collect?'tickets':'shop'];
 }
 return null
}
function refreshGuide(){
 let guide=el('playGuide');if(!guide)return;
 let info=(tab==='world'||tab==='sums')&&stepInfo();guide.hidden=!info;
 if(!info){guide.innerHTML='';return}
 const [step,title,copy,button,action]=info;
 guide.innerHTML='<span class="guide-index">'+step+'</span><div><strong>'+esc(title)+'</strong><p>'+esc(copy)+'</p></div>'+(button?'<button class="primary" data-guide="'+action+'">'+esc(button)+'</button>':'')+(farmTour()?'<button class="skip-step" data-guide="skip" aria-label="Rondleiding overslaan" title="Rondleiding overslaan">×</button>':'');
}
function guideAction(action){
 if(action==='skip'){state.farmGuide='done';save();refreshGuide();if(tab==='world')renderMap();renderStats();return}
 if(action==='tickets')return openBuilding('ticketBooth');
 if(action==='shop'){selectedPlot=null;openBuildShop();return}
 if(action==='earn'&&farmTour()){
  closeMapDialog();selectedPlot=null;state.farmGuide='practice';save();
  if(topic&&topicCount(current(),topic)<TARGET)navigate('sums');
  else {let id=missionTopics('farm',state).find(([id])=>topicCount(current(),id)<TARGET)?.[0];if(id)startTopic(id)}
  window.scrollTo({top:0,behavior:'instant'});return
 }
 if(action==='return'){navigate('world');window.scrollTo({top:0,behavior:'instant'});if(farmTour())openBuildShop()}
}
function parkOpen(){return currentKey!=='park'||WorldArt.guestCount(current().builds)>0}
function trophyContent(){
 const won=achievementDefs(currentKey,state).filter(a=>a[3]||current().extras.earned?.includes(a[0])).length+state.seriesAwards.length;
 return rwIcon('trophy')+'Mijn trofeeën <b>'+won+'</b>';
}
function trophyButton(){return '<button class="medal-book" id="trophyBook">'+trophyContent()+'</button>'}
function showTrophies(){mapDialogOpen('trophies');el('mapDialogContent').innerHTML=dialogHeader('Trofeeën','Bekijk wat je hebt behaald en hoe je de volgende trofee verdient.')+trophyHTML()}
function newGame(){
 view='game';const w=worlds[currentKey],park=currentKey==='park';el('menuBtn').hidden=false;
 const nav=(key,icon,name)=>'<button class="game-tab" data-tab="'+key+'">'+rwIcon(icon)+name+'</button>';
 const funds='<div class="purse" aria-label="Saldo">'+(park?'':'<span title="Spelmunten">'+coin()+'<b id="coins"></b></span><span title="Bouwsterren">'+rwIcon('star')+'<b id="stars"></b></span>')+'<span title="Gezamenlijke bedrijfskas">'+rwIcon('cash')+'€ <b id="cash"></b></span></div>';
 app.innerHTML='<section class="game game-v2 calm '+(park?'park-game':'')+'">'+(testMode?testBanner():'')+
 '<div class="play-heading"><h1>'+esc(w.name)+'</h1>'+funds+'</div>'+
 '<nav class="game-tabs" id="gameTabs" aria-label="Spelnavigatie">'+nav('world','world','Kaart')+(park?'':nav('sums','pencil','Sommen')+nav('learn','books','Uitleg'))+nav('business','chart','Beheer')+
 (park?'':'<button id="moreBtn" aria-controls="moreTabs" aria-expanded="false" class="game-tab">Meer</button><div class="more-tabs" id="moreTabs" hidden>'+nav('challenges','trophy','Uitdagingen')+nav('mistakes','notebook','Foutenboek')+nav('progress','chart','Voortgang')+'<div class="series-quick"><span id="seriesSummary"></span></div></div>')+'</nav><div id="playGuide" class="play-guide" hidden></div><section id="tabContent"></section></section>';
 if(testMode)el('testToggle').addEventListener('click',toggleTestMode);
 if(!park)el('moreBtn').addEventListener('click',()=>{let m=el('moreTabs');m.hidden=!m.hidden;el('moreBtn').setAttribute('aria-expanded',!m.hidden)});
 el('playGuide').addEventListener('click',e=>{let b=e.target.closest('[data-guide]');if(b)guideAction(b.dataset.guide)});
 el('gameTabs').addEventListener('click',e=>{let b=e.target.closest('[data-tab]');if(!b)return;navigate(b.dataset.tab)});
 navigate(tab);
}
function navigate(next){
 if(currentKey==='park'&&!['world','business'].includes(next))return false;
 if(!['world','business','sums','learn','challenges','mistakes','progress'].includes(next)||view!=='game')return;
 if(tab==='sums'&&el('answer')&&!finished)answerDraft=el('answer').value;
 if((tab==='challenges'||tab==='sums')&&next!==tab){extraMode=null;extraFeedback=null}if(tab==='mistakes'&&next!==tab){bookActive=null;bookMessage=''}
 if(next!=='world')closeMapDialog();
 if(currentKey!=='park'){el('moreTabs').hidden=true;let m=el('moreBtn');m.setAttribute('aria-expanded',false);m.classList.toggle('active',['challenges','mistakes','progress'].includes(next))}
 tab=next;el('tabContent').onclick=null;document.querySelectorAll('[data-tab]').forEach(b=>{let active=b.dataset.tab===tab;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(tab==='world')showWorld();else if(tab==='business')showBusiness();else if(tab==='sums')showSums();else if(tab==='learn')showLearn();else if(tab==='challenges')showChallenges();else if(tab==='mistakes')showMistakes();else showProgress();
 renderStats();
}
function showWorld(){
 movingId=null;
 const w=worlds[currentKey],max=capacity(currentKey);
 el('tabContent').innerHTML='<div class="world-view world-v6"><section class="panel map-card" aria-label="Jouw wereldkaart"><div class="land-controls"><span class="build-number" id="builtCount"></span>'+(currentKey==='hotel'?'<span class="hotel-rating" id="hotelRating"></span>':'')+'<button type="button" class="lot-toggle" id="lotToggle"></button><span id="landHint" role="status"></span><button type="button" id="cancelMove" hidden>Annuleren</button></div><div class="map-stage"><div class="map-viewport" id="mapViewport" tabindex="0" aria-label="Wereldkaart. Gebruik zoomknoppen en sleep of scroll om te verplaatsen."><div class="map-content" id="mapContent"><canvas id="mapCanvas" width="1920" height="1216" role="img" aria-label="Grote isometrische bouwkaart met lege en bebouwde plekken. Gebruik de knop Mijn gebouwen als alternatief voor klikken."></canvas><div class="building-popover" id="buildingPopover" role="dialog" aria-label="Gebouw verbeteren" hidden></div></div></div><div class="map-zoom" role="group" aria-label="Kaart zoomen"><button id="zoomOut" aria-label="Uitzoomen" type="button">−</button><button id="zoomFit" aria-label="Hele kaart tonen" type="button"><span id="zoomPercent">100%</span></button><button id="zoomIn" aria-label="Inzoomen" type="button">+</button></div><div class="farm-camera" id="farmCamera" role="group" aria-label="3D-camera" hidden><button type="button" data-orbit="-1" aria-label="Draai naar links" title="Draai naar links"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3 3 8l5 5M3 8h11a6 6 0 1 1 0 12h-4"/></svg></button><button type="button" data-orbit="1" aria-label="Draai naar rechts" title="Draai naar rechts"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m16 3 5 5-5 5m5-5H10a6 6 0 1 0 0 12h4"/></svg></button><button type="button" id="farmLight" title="Wissel tussen dag, nacht en automatisch">Dag/nacht</button></div><div class="map-label" id="mapLabel">Jouw '+esc(w.short.toLowerCase())+'</div><button class="motion-control" id="motionToggle" aria-pressed="false">Beweging pauzeren</button></div><div class="map-footer"><span class="plot-hint"><span class="plot-symbol"></span><span id="plotNotice">Tik op de kaart om te bouwen of te verbeteren.</span></span><div class="map-footer-actions"><button class="secondary" id="clearPlot" hidden>Wis plek</button><button class="secondary" id="ownedJump">Mijn gebouwen</button><button class="secondary" id="decorJump">Versier</button><button class="primary" id="shopJump">Bouwen</button></div></div></section>'+(currentKey==='ski'?'<div class="ski-routes" id="skiRoutes"></div>':'')+'<div class="level-mission" id="mission"></div></div>';
 el('mapCanvas').addEventListener('click',mapClick);
 bindMotion();bindMapCamera();Valley.mount();
 el('lotToggle').addEventListener('click',()=>{current().hideLots=!current().hideLots;save();renderMap()});
 el('cancelMove').addEventListener('click',cancelMove);
 el('buildingPopover').addEventListener('click',e=>{let edit=e.target.closest('[data-layout]');if(edit){editBuilding(edit.dataset.layout);return}
 if(processBusinessAction(e))return;let close=e.target.closest('[data-pop-close]'),u=e.target.closest('[data-upgrade]');if(close){closeMapDialog();selectedPlot=null;renderMap()}if(u&&!u.disabled)upgradeBuilding(u.dataset.upgrade)});
 el('clearPlot').addEventListener('click',()=>{closeMapDialog();selectedPlot=null;renderMap()});
 el('shopJump').addEventListener('click',()=>{selectedPlot=null;renderMap();openBuildShop()});
 el('decorJump').addEventListener('click',openDecorShop);
 el('ownedJump').addEventListener('click',openOwnedBuildings);
 el('mission').addEventListener('click',e=>{if(e.target.closest('#coasterInspect'))openBuilding('coaster');if(e.target.closest('#goSums')){topic=null;question=null;finished=false;feedbackState=null;answerDraft='';navigate('sums')}if(e.target.closest('#goNext')){let key=nextWorld(currentKey);if(key)startWorld(key)}if(e.target.closest('#goOverview'))goHome()});
 renderMap();
}
const edgeNames=['Geen','Bloemen','Lantaarns','Hekje'];
function editTools(b){
 let movable=WorldArt.choices(currentKey,b.id).length>1,rotate=WorldArt.canTurn(b.id);
 return '<div class="edit-actions">'+(rotate?'<button type="button" data-layout="turn" title="Draai een kwartslag">Draai 90°</button>':'')+(movable?'<button type="button" data-layout="move">Verplaats</button>':'<small>'+esc(WorldArt.siteName(currentKey,b.id))+'</small>')+'</div>'+(['slope','snowpark','iceRink','coaster'].includes(b.id)?'':'<button type="button" class="edge-choice" data-layout="edge" aria-label="Kies volgende aankleding voor deze kavel">Kavelrand <strong>'+edgeNames[b.border||0]+'</strong></button>')
}
function editBuilding(action){
 let b=current().builds.find(b=>b.id===inspectedId);if(!b||mapDialogMode!=='building')return false;
 if(action==='move'){
  if(WorldArt.choices(currentKey,b.id).length<2)return false;
  closeMapDialog();movingId=b.id;selectedPlot=b.plot;renderMap();return true
 }
 if(action==='turn'&&WorldArt.canTurn(b.id))b.turn=((b.turn||0)+1)%4;
 else if(action==='edge'&&!['coaster','slope','snowpark','iceRink'].includes(b.id))b.border=((b.border||0)+1)%4;
 else return false;
 save();renderMap();renderBuildingInspector();return true
}
function cancelMove(){movingId=null;selectedPlot=null;renderMap()}
function placeMovedBuilding(index){
 const b=current().builds.find(b=>b.id===movingId);
 if(!b||!WorldArt.choices(currentKey,b.id).includes(index)||current().builds.some(v=>v.plot===index))return false;
 b.plot=index;movingId=null;selectedPlot=null;save();renderMap();notify('Verplaatst! Je niveau en opbrengst blijven behouden.');return true
}
function lotBar(){
 let btn=el('lotToggle');if(!btn)return;
 btn.textContent=current().hideLots?'Kavels tonen':'Kavels verbergen';btn.disabled=!!movingId;
 btn.setAttribute('aria-pressed',String(!current().hideLots));el('cancelMove').hidden=!movingId;
 let label=worlds[currentKey].plots.find(p=>p[0]===movingId)?.[1];
 let count=capacity(currentKey)-current().builds.length;
 if(!movingId&&currentKey==='park'){let plan=WorldArt.parkPlan(current().builds);el('landHint').textContent=plan.required?(current().hideLots?'Kavels verborgen':'Volg het gele plusje'):plan.available.length?plan.available.length+' uitbreidingen beschikbaar':WorldArt.guestCount(current().builds,state.tycoon.coasterLevel,state.tycoon.ticketPrice)+' bezoekers';return}
 if(!movingId&&farmTour()){btn.disabled=true;el('landHint').textContent='Gele plek voor je akker';return}
 let ski='';if(currentKey==='ski'){
 let runs=WorldArt.openRuns(current().builds,current().extras.upgrades.slope||1);
 ski=runs.length?runs.length+(runs.length===1?' afdaling open':' afdalingen open'):'Skiërs komen zodra je de piste én beide stations van één lift hebt.';
 }
 el('landHint').textContent=movingId?'Kies een vrije plek voor '+label+'.':ski||(builtComplete(currentKey,state)?'Je wereld is volgebouwd!':count+(count===1?' bouwplek over':' bouwplekken over'));
}
function mapClick(e){
 if(Valley.busy()||mapDragged){mapDragged=false;return}
 const canvas=el('mapCanvas'),s=current();
 const in3D=Valley.active(),target=in3D?Valley.hit(e):null;
 if(movingId){let i=in3D?(target?.plot??null):WorldArt.pickSlot(canvas,e,currentKey);if(!placeMovedBuilding(i))notify('Tik op een vrij bouwbordje of kies Annuleren.');return}
 if(currentKey==='farm'&&state.tycoon.pavilion&&(in3D?target?.id==='pavilion':WorldArt.hitPavilion(canvas,e))){openPavilion();return}
 let hit=in3D?(target?.id?target:null):WorldArt.pickBusinessBadge(canvas,e,currentKey,s.builds,businessExtras())||WorldArt.pickBuilding(canvas,e,currentKey,s.builds,businessExtras());if(hit){if(mapDialogMode==='building'&&inspectedId===hit.id){closeMapDialog();selectedPlot=null;renderMap()}else openBuilding(hit.id);return}
 let index=in3D?(target?.plot??null):WorldArt.pickSlot(canvas,e,currentKey,s.builds.some(b=>b.id==='slope'));if(index===null){closeMapDialog();selectedPlot=null;renderMap();return}let there=s.builds.find(b=>b.plot===index);if(there){openBuilding(there.id);return}
 if(currentKey==='park'){
  const plan=WorldArt.parkPlan(s.builds),fixed=WorldArt.reservedFor('park',index);
  if(plan.required&&fixed!==plan.required||fixed&&!plan.available.includes(fixed)){notify(plan.hint);return}
 }
 if(farmTour()&&index!==1){notify('Kies het gele plusje voor je akker.');return}
 const site=WorldArt.reservedFor(currentKey,index);
 if((s.hideLots&&!farmTour())||!site||WorldArt.fixedPlot(currentKey,site)!==index||s.builds.some(b=>b.id===site)||(site==='snowpark'&&!s.builds.some(b=>b.id==='slope'))){closeMapDialog();selectedPlot=null;renderMap();return}
 selectedPlot=index;renderMap();openBuildShop();
}
// All building and decoration controls are behind one compact map dialog.
let mapDialogMode=null,inspectedId=null,movingId=null;
function hideBuildingPopover(){let pop=el('buildingPopover');if(pop)pop.hidden=true;}
function closeMapDialog(){movingId=null;const d=el('mapDialog');if(d&&d.open&&typeof d.close==='function')d.close();hideBuildingPopover();mapDialogMode=null;inspectedId=null}
function mapDialogOpen(mode){movingId=null;hideBuildingPopover();mapDialogMode=mode;const d=el('mapDialog');if(!d.open&&typeof d.showModal==='function')d.showModal()}
function dialogHeader(title,sub){return '<div class="map-dialog-head"><div><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p></div><button type="button" class="dialog-x" data-map-close aria-label="Sluiten">×</button></div>'}
function openBuilding(id){let b=current().builds.find(x=>x.id===id);if(!b)return false;closeMapDialog();inspectedId=id;selectedPlot=b.plot;mapDialogMode='building';renderMap();ensurePlotVisible(b.plot);renderBuildingInspector();return true}
function positionBuildingPopover(){let pop=el('buildingPopover'),canvas=el('mapCanvas'),vp=el('mapViewport'),b=current().builds.find(x=>x.id===inspectedId);if(!pop||!canvas||!b||pop.hidden)return;let pos=Valley.active()?Valley.center(b.plot):WorldArt.plotCenter(currentKey,b.plot),rect=canvas.getBoundingClientRect(),width=rect.width,height=rect.height,pw=pop.offsetWidth||248,ph=pop.offsetHeight||150;if(!width||!height)return;
 let left=vp?.scrollLeft||0,top=vp?.scrollTop||0,vw=vp?.clientWidth||width,vh=vp?.clientHeight||height,cx=pos[0]/WorldArt.mapSize.width*width,cy=pos[1]/WorldArt.mapSize.height*height,preferRight=cx+pw+24<=left+vw;if(cx<left-40||cx>left+vw+40||cy<top-50||cy>top+vh+50){hideBuildingPopover();mapDialogMode=null;inspectedId=null;selectedPlot=null;renderMap();return}let x=preferRight?cx+20:cx-pw-20;x=Math.max(left+8,Math.min(left+vw-pw-8,x));let y=Math.max(top+8,Math.min(top+vh-ph-8,cy-ph*.80));pop.style.left=x+'px';pop.style.top=y+'px';pop.style.setProperty?.('--anchor-y',Math.max(14,Math.min(ph-14,cy-y))+'px');pop.classList.toggle('points-left',preferRight);pop.classList.toggle('points-right',!preferRight);}
const MAP_ZOOMS=[1,1.25,1.6,2.0,2.5];
let mapZoomByWorld={farm:0,ski:0,hotel:0,park:0},mapDragged=false,mapDrag=null;
function setMapZoom(index,center=true){const v=el('mapViewport'),content=el('mapContent');if(!v||!content)return;index=Math.max(0,Math.min(MAP_ZOOMS.length-1,index));if(Valley.active())return Valley.zoom(index);let before=MAP_ZOOMS[mapZoomByWorld[currentKey]],after=MAP_ZOOMS[index],oldW=v.scrollWidth||v.clientWidth||1,oldH=v.scrollHeight||v.clientHeight||1,cx=((v.scrollLeft||0)+(v.clientWidth||0)/2)/oldW,cy=((v.scrollTop||0)+(v.clientHeight||0)/2)/oldH;mapZoomByWorld[currentKey]=index;content.style.width=after*100+'%';v.classList.toggle('zoomed',index>0);el('zoomPercent').textContent=Math.round(after*100)+'%';el('zoomOut').disabled=index===0;el('zoomIn').disabled=index===MAP_ZOOMS.length-1;if(center&&before!==after){v.scrollLeft=Math.max(0,cx*(v.scrollWidth||oldW*after/before)-(v.clientWidth||0)/2);v.scrollTop=Math.max(0,cy*(v.scrollHeight||oldH*after/before)-(v.clientHeight||0)/2)}if(index===0){v.scrollLeft=0;v.scrollTop=0}if(mapDialogMode==='building')positionBuildingPopover()}
function ensurePlotVisible(plot){if(Valley.active())return Valley.focus(plot);const v=el('mapViewport'),c=el('mapCanvas');if(!v||!c||!v.clientWidth)return;let q=WorldArt.plotCenter(currentKey,plot),r=c.getBoundingClientRect(),x=q[0]/WorldArt.mapSize.width*r.width,y=q[1]/WorldArt.mapSize.height*r.height;let margin=45;if(x<v.scrollLeft+margin||x>v.scrollLeft+v.clientWidth-margin)v.scrollLeft=Math.max(0,x-v.clientWidth/2);if(y<v.scrollTop+margin||y>v.scrollTop+v.clientHeight-margin)v.scrollTop=Math.max(0,y-v.clientHeight/2)}
function bindMapCamera(){let v=el('mapViewport');mapDragged=false;mapDrag=null;setMapZoom(mapZoomByWorld[currentKey],false);el('zoomOut').addEventListener('click',()=>setMapZoom(mapZoomByWorld[currentKey]-1));el('zoomIn').addEventListener('click',()=>setMapZoom(mapZoomByWorld[currentKey]+1));el('zoomFit').addEventListener('click',()=>Valley.active()?Valley.zoom(0,true):setMapZoom(0));v.addEventListener('scroll',()=>{if(mapDialogMode==='building')positionBuildingPopover()});v.addEventListener('pointerdown',e=>{mapDragged=false;if(Valley.active()||e.pointerType!=='mouse'||e.button!==0||mapZoomByWorld[currentKey]===0||e.target!==el('mapCanvas'))return;mapDrag={id:e.pointerId,x:e.clientX,y:e.clientY,left:v.scrollLeft,top:v.scrollTop}});v.addEventListener('pointermove',e=>{if(!mapDrag||mapDrag.id!==e.pointerId)return;let dx=e.clientX-mapDrag.x,dy=e.clientY-mapDrag.y;if(Math.hypot(dx,dy)>6){if(!mapDragged){mapDragged=true;v.setPointerCapture?.(e.pointerId);if(mapDialogMode==='building'){closeMapDialog();selectedPlot=null;renderMap()}}v.scrollLeft=mapDrag.left-dx;v.scrollTop=mapDrag.top-dy;v.classList.add('dragging');e.preventDefault()}});const end=e=>{if(mapDrag?.id===e.pointerId){mapDrag=null;v.classList.remove('dragging');if(v.hasPointerCapture?.(e.pointerId))v.releasePointerCapture?.(e.pointerId)}};v.addEventListener('pointerup',end);v.addEventListener('pointercancel',end);}
function renderBuildingInspector(){
 let s=current(),id=inspectedId,b=s.builds.find(x=>x.id===id),item=worlds[currentKey].plots.find(p=>p[0]===id),pop=el('buildingPopover');if(!b||!item||!pop)return;
 if(!parkOpen()&&id==='parkGate'){
  pop.innerHTML='<div class="pop-top"><strong>Toegangspoort</strong><button class="pop-close" data-pop-close aria-label="Sluiten">×</button></div><p>Bouw de ticketkassa achter de poort om het park te openen.</p><button class="primary" id="openCounter">Bouw ticketkassa</button>';el('openCounter').addEventListener('click',openBuildShop);pop.hidden=false;positionBuildingPopover();return
 }
 let isCoaster=currentKey==='park'&&id==='coaster',n=s.extras.upgrades[id]||1,cost=upgradeCost(s,id),max=n===3;
 pop.innerHTML='<div class="pop-top"><div><strong>'+esc(item[1])+'</strong><small>'+(isCoaster?'Fase '+state.tycoon.coasterLevel+' / 5':'Niveau '+n+' / 3')+'</small></div><button type="button" class="pop-close" data-pop-close aria-label="Sluiten">×</button></div>'+editTools(b)+(isCoaster?coasterUpgradeHTML(true):'<div class="pop-level"><div class="pop-pips" aria-label="Niveau '+n+' van 3">'+Array.from({length:3},(_,i)=>'<i class="'+(i<n?'earned':'')+'"></i>').join('')+'</div><span>'+improvementBalance()+'</span></div>'+(!max&&architecturalUpgrades[id]?'<div class="upgrade-detail">'+architecturalUpgrades[id][n-1]+'</div>':'')+(max?'<div class="pop-max">Maximaal verbeterd</div>':'<button class="primary pop-upgrade" data-upgrade="'+id+'" '+(!canImprove(cost)?'disabled':'')+'>Verbeter naar niveau '+(n+1)+' <b>'+improvementPrice(cost)+'</b></button>'+(!canImprove(cost)?'<small class="pop-hint">Nog '+improvementShortfall(cost)+' nodig</small>':'')))+operationHTML(currentKey,id,true);pop.style.maxHeight=Math.max(100,(el('mapViewport')?.clientHeight||500)-16)+'px';pop.hidden=false;positionBuildingPopover();

}
function openBuildShop(){
 if(farmTour())selectedPlot=1;
 if(currentKey==='park'){
  let plan=WorldArt.parkPlan(current().builds);
  if(plan.required)selectedPlot=WorldArt.fixedPlot('park',plan.required);
 }
 mapDialogOpen('build');renderShop()}
function openDecorShop(){if(!parkOpen())return;selectedPlot=null;renderMap();mapDialogOpen('decor');renderDecorShop()}
function renderDecorShop(){const s=current();el('mapDialogContent').innerHTML=dialogHeader('Versier je wereld','Kies een versiering voor je kaart.')+'<div class="modal-wallet">'+improvementBalance()+'</div><div class="decor-grid modal-decor">'+DECOR.map(([id,name,icon,cost])=>'<article class="decor-item"><div class="decor-icon">'+rwIcon(icon)+'</div><strong>'+esc(name)+'</strong><button class="secondary" data-decor="'+id+'" '+(s.extras.decor.includes(id)||!canImprove(cost)?'disabled':'')+'>'+(s.extras.decor.includes(id)?'✓ Geplaatst':'Plaats · '+improvementPrice(cost))+'</button></article>').join('')+'</div>'}
function openOwnedBuildings(){mapDialogOpen('owned');renderOwnedBuildings()}
function renderOwnedBuildings(){let s=current(),w=worlds[currentKey];el('mapDialogContent').innerHTML=dialogHeader('Mijn gebouwen','Kies een gebouwd object om het te bekijken en te verbeteren.')+'<div class="owned-grid">'+s.builds.map(b=>{let item=w.plots.find(x=>x[0]===b.id),n=b.id==='coaster'?state.tycoon.coasterLevel:s.extras.upgrades[b.id]||1;return '<button class="owned-card" data-inspect="'+b.id+'"><canvas id="owned-'+b.id+'" width="200" height="140" aria-hidden="true"></canvas><span><strong>'+esc(item[1])+'</strong><small>'+(b.id==='coaster'?'Fase '+n+' / 5':'Niveau '+n+' / 3')+'</small></span><b>★ '+n+'</b></button>'}).join('')+'</div>';for(const b of s.builds)WorldArt.icon(el('owned-'+b.id),currentKey,b.id,s.extras.upgrades[b.id]||1)}
function refreshMapDialog(){if(mapDialogMode==='building')renderBuildingInspector();else if(mapDialogMode==='build')renderShop();else if(mapDialogMode==='decor')renderDecorShop();else if(mapDialogMode==='owned')renderOwnedBuildings()}
const TOPIC_ICONS={getallen:'＋',keer:'×',delen:'÷',breuken:'¾',procent:'%',komma:'0,5',ratio:'2:3',geld:'€',meten:'↔',tijd:'24h',meetkunde:'▱',data:'▥',verhaal:'?'};
const subjectIcon=id=>({geld:'coin',data:'chart',verhaal:'books',tijd:'calendar'}[id]?rwIcon({geld:'coin',data:'chart',verhaal:'books',tijd:'calendar'}[id]):esc(TOPIC_ICONS[id]||'+'));
function missionBar(n,retry=0){return '<div class="mission-segments" role="progressbar" aria-valuemin="0" aria-valuemax="'+TARGET+'" aria-valuenow="'+n+'" aria-label="'+n+' van '+TARGET+' correcte antwoorden; '+retry+' te herkansen">'+Array.from({length:TARGET},(_,i)=>'<span class="'+(i<n?'filled':i<n+retry?'retry':'')+'"></span>').join('')+'</div>'}
function showSums(){
 if(extraMode==='expedition'){renderTraining();return}
 if(extraMode==='exam'&&examReady()){renderExam();return}
 const s=current(),ms=missionSummary(currentKey,state),available=missionTopics(currentKey,state);
 if(!topic||!routeEntry(topic)?.open){topic=null;showMissionList();return}
 if(topicCount(s,topic)>=TARGET&&!finished){topic=null;showMissionList();return}
 if(!readyForMission(s,topic)){showWarmup();return}
 const label=available.find(([id])=>id===topic)[1];
 el('tabContent').innerHTML='<div class="practice-layout mission-practice"><section class="panel question-panel" aria-label="Rekenopdracht"><div class="mission-back"><button class="secondary" id="backTopics">Alle onderwerpen</button><span class="small-muted">Rekenmissie · '+esc(levelData().label)+'</span></div><div class="question-head"><div><h2>'+esc(label)+'</h2><p class="small-muted">Maak '+TARGET+' sommen. Na drie fouten krijg je uitleg en komt die som terug in de herkansingsronde.</p></div><span class="reward">'+coin()+' <span id="rewardVal">+'+rewardFor(currentKey,state.level)+' per som</span></span></div><div class="active-mission" id="activeMission"></div><div class="problem" id="problem" aria-live="polite"></div><form class="answer-form" id="answerForm"><input id="answer" aria-label="Jouw antwoord" type="text" inputmode="text" autocomplete="off" placeholder="Jouw antwoord" maxlength="35"><button type="submit" class="primary" id="checkBtn">Controleer</button></form><div class="question-tools"><button class="text-btn" id="hintBtn" type="button">' + rwIcon('bulb') + ' Geef een hint</button><span class="attempt-pill" id="attemptsLeft" aria-live="polite"></span></div><div id="feedback" class="feedback" role="status" aria-live="polite"></div><div class="question-foot">' + rwIcon('flame') + '<span id="bonusNote">3 goede antwoorden op rij = 5 extra munten.</span></div></section><aside class="practice-side">'+trophyButton()+'<section class="panel practice-summary"><span class="kicker">Jouw wereld</span><h2 id="practiceMissionTitle"></h2><p id="practiceGoal"></p><div class="practice-coins"><span>'+coin(true)+'</span><strong id="practiceCoins">20</strong><span>spelmunten</span></div><button class="primary" id="returnWorld">Naar mijn wereld</button></section><section class="panel learn-promo"><span class="learn-emoji">'+rwIcon('books')+'</span><h3>Even vergeten hoe het moet?</h3><p>Bekijk de uitleg en voorbeelden voor deze rekenmissie.</p><button class="secondary" id="openCurrentLesson">Bekijk leermiddelen</button></section></aside></div>';
 el('trophyBook').addEventListener('click',showTrophies);
 el('backTopics').addEventListener('click',()=>{topic=null;question=null;finished=false;feedbackState=null;answerDraft='';showSums();renderStats()});
 el('answerForm').addEventListener('submit',e=>{e.preventDefault();submit()});
 el('hintBtn').addEventListener('click',()=>{if(!finished)showFeedback('info','Rekentip',question.hint)});
 el('returnWorld').addEventListener('click',()=>farmTour()&&!fieldGoal().missing?guideAction('return'):navigate('world'));
 el('openCurrentLesson').addEventListener('click',()=>{lesson=topic;navigate('learn')});
 if(!question)newQuestion();else renderQuestion();
}
function showMissionList(){
 const ms=missionSummary(currentKey,state),rows=topicRoute();
 el('tabContent').innerHTML='<div class="missions-page study-road"><div class="sum-tools">'+trophyButton()+'</div><section class="panel mission-overview"><div><span class="kicker">'+esc(levelData().label)+' · '+esc(worlds[currentKey].short)+'</span><h2>Jouw rekenroute</h2><p>'+esc(ms.complete?'Alle onderwerpen afgerond. Goed gedaan!':routeHint(rows))+'</p><p class="route-rule">Eerst de voorbeeldsom, dan 25 sommen van makkelijk naar moeilijk. Bij een keuze mag je met één van de twee verder. Voor de hele wereld heb je ze allebei nodig.</p></div><div class="mission-total" aria-label="'+ms.percent+' procent van alle opgaven voltooid"><strong>'+ms.percent+'%</strong><span>'+ms.answered+' / '+ms.total+' sommen</span><div class="mission-global-meter"><i style="width:'+ms.percent+'%"></i></div><span class="mission-total-done">'+ms.done+' / '+ms.topics+' missies voltooid</span></div></section><div id="voyage">'+practicePicker()+'<div id="missionCards">'+routeBoard(rows)+finalExamStep(rows)+'</div></div><div class="achievement mission-achievement"><div><strong>'+(ms.complete?'Alle rekenmissies voltooid!':'Na drie fouten krijg je uitleg.')+'</strong><p>'+(ms.complete?'Je kunt nu de eindtoets maken of verder bouwen in je wereld.':'De som komt aan het eind terug. Ook de herkansingen moeten goed zijn om een onderwerp af te ronden.')+'</p></div><button class="secondary" id="missionWorld">Naar mijn wereld</button></div></div>';
 el('trophyBook').addEventListener('click',showTrophies);
 el('voyage').addEventListener('click',e=>{let b=e.target.closest('[data-free]');if(b&&!b.disabled)beginPractice(b.dataset.free)});
 el('routeExam').addEventListener('click',openFinalExam);
 el('missionCards').addEventListener('click',e=>{let b=e.target.closest('[data-topic]');if(b&&!b.disabled)startTopic(b.dataset.topic)});el('missionWorld').addEventListener('click',()=>navigate('world'));
}
function startTopic(id){
 if(!routeEntry(id)?.open||topicCount(current(),id)>=TARGET)return false;
 topic=id;question=null;finished=false;wrongAttempts=0;feedbackState=null;answerDraft='';navigate('sums');window.scrollTo({top:0,behavior:'instant'});return true;
}
const multiplicationTable=()=>'<div class="reference-scroll"><table class="reference-table times-table"><thead><tr><th>×</th>'+Array.from({length:12},(_,i)=>'<th>'+(i+1)+'</th>').join('')+'</tr></thead><tbody>'+Array.from({length:12},(_,i)=>'<tr><th>'+(i+1)+'</th>'+Array.from({length:12},(_,j)=>'<td class="'+(i===j?'diagonal':'')+'">'+((i+1)*(j+1))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const referenceTable=()=>'<div class="reference-scroll"><table class="reference-table"><thead><tr><th>Breuk</th><th>Kommagetal</th><th>Procent</th></tr></thead><tbody>'+[['1/10','0,1','10%'],['1/5','0,2','20%'],['1/4','0,25','25%'],['1/2','0,5','50%'],['3/4','0,75','75%'],['1','1','100%']].map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
function showLearn(){
 let available=routeTopics(state.level);if(!available.some(t=>t[0]===lesson))lesson=available[0][0];
 el('tabContent').innerHTML='<div class="learning-layout"><aside class="panel lesson-nav"><div class="lesson-nav-title"><h2>Leermiddelen</h2><p>'+esc(levelData().label)+'</p></div><div id="lessonList">'+available.map(([id,label])=>'<button class="lesson-link '+(id===lesson?'selected':'')+'" data-lesson="'+id+'" '+(id===lesson?'aria-current="page"':'')+'>'+esc(label)+'</button>').join('')+'</div></aside><article class="panel lesson-main" id="lessonContent"></article></div>';
 el('lessonList').addEventListener('click',e=>{let b=e.target.closest('[data-lesson]');if(!b)return;lesson=b.dataset.lesson;document.querySelectorAll('[data-lesson]').forEach(x=>{x.classList.toggle('selected',x.dataset.lesson===lesson);if(x.dataset.lesson===lesson)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});renderLesson()});
 renderLesson();
}
function renderLesson(){
 let l=Learning.get(lesson,state.level),locked=!routeEntry(lesson)?.open;
 el('lessonContent').innerHTML='<div class="lesson-header"><span class="kicker">Uitleg</span><h2>'+esc(l.title)+'</h2><p>'+esc(l.intro)+'</p></div><h3 class="lesson-subtitle">Zo werkt het</h3><ul class="lesson-rules">'+l.rules.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="worked"><span class="kicker">Voorbeeld stap voor stap</span><h3>'+esc(l.example[0])+'</h3><ol>'+l.example.slice(1).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div><div class="remember">' + rwIcon('bulb') + '<div><strong>Onthoud</strong><p>'+esc(l.remember)+'</p></div></div>'+lessonPanel(lesson,state.level)+(lesson==='keer'?'<h3 class="lesson-subtitle">Tafels 1 tot en met 12</h3>'+multiplicationTable():state.level>=7&&['breuken','procent','komma'].includes(lesson)?'<h3 class="lesson-subtitle">Handig overzicht</h3>'+referenceTable():'')+'<div class="lesson-bottom"><button class="primary" id="practiceLesson">'+(locked?'Bekijk hoe je dit vrijspeelt':topicCount(current(),lesson)>=TARGET?'Bekijk rekenmissies':'Oefen dit onderwerp')+'</button><p class="small-muted">Verdien munten door vragen over dit onderwerp te beantwoorden.</p></div>';
 bindLessonCheck();
 el('practiceLesson').addEventListener('click',()=>{if(locked||topicCount(current(),lesson)>=TARGET){topic=null;question=null;finished=false;navigate('sums');window.scrollTo({top:0,behavior:'instant'})}else startTopic(lesson)});
}
function renderStats(){
 const s=current(),built=s.builds.length,max=capacity(currentKey),ms=missionSummary(currentKey,state);if(currentKey!=='park'){el('coins').textContent=MathGame.fmt(s.coins);el('stars').textContent=s.extras.stars;}refreshBusinessUI();
 checkAchievements();renderSeriesStatus();refreshGuide();if(tab==='sums'&&el('trophyBook'))el('trophyBook').innerHTML=trophyContent();
 el('topStatus').innerHTML='<span class="save-dot"></span><span>'+(testMode?'Testmodus · niet opgeslagen':save()?'Voortgang opgeslagen':'Voortgang kon niet worden opgeslagen')+'</span>';
 if(tab==='sums'&&topic&&question){
   el('bonusNote').textContent='3 goede antwoorden op rij = 5 extra munten. Jouw record: '+s.best+'.';
   el('practiceCoins').textContent=MathGame.fmt(s.coins);el('practiceMissionTitle').textContent=ms.done+' / '+ms.topics+' missies klaar';
   let n=topicCount(s,topic),retry=retryQueue(s,topic).length,round=firstRoundCount(s,topic);el('activeMission').innerHTML='<div class="active-mission-head"><strong>'+n+' van '+TARGET+' goed</strong><strong>'+topicPercent(s,topic)+'%</strong></div>'+missionBar(n,retry)+'<div class="round-line"><span>'+(reviewing(s,topic)?'Herkansingsronde':n===TARGET?'Missie voltooid':'Eerste ronde · '+round+' / '+TARGET+' behandeld')+'</span>'+(retry?'<span class="retry-label">'+retry+' te herkansen</span>':'')+'</div>';
   const unbuilt=worlds[currentKey].plots.filter(p=>!s.builds.some(b=>b.id===p[0])).sort((a,b)=>a[2]-b[2])[0];
   el('practiceGoal').textContent=unbuilt?'Volgende voordelige uitbreiding: '+unbuilt[1]+' voor '+unbuilt[2]+' munten. '+(s.coins>=unbuilt[2]?(state.tycoon.cash>=Tycoon.fee(currentKey,unbuilt[2])?'Je kunt hem nu bouwen!':'Je hebt nog '+money(Tycoon.fee(currentKey,unbuilt[2])-state.tycoon.cash)+' bedrijfsgeld nodig.'):'Je hebt nog '+(unbuilt[2]-s.coins)+' munten nodig.'):'Je gebouwen zijn klaar. Voltooi nu alle rekenmissies!';
 }
 if(tab==='world'){
   if(currentKey==='hotel'){let rating=Math.min(5,1+Math.floor((built-1)/(max-1)*4));el('hotelRating').textContent=' '+('★'.repeat(rating)+'☆'.repeat(5-rating))+' Resortniveau'}
   el('ownedJump').hidden=!built;el('decorJump').hidden=!parkOpen();
   el('builtCount').textContent=built+' / '+max+' gebouwd';
   if(currentKey==='ski'){const owned=new Set(s.builds.map(b=>b.id));el('skiRoutes').innerHTML=[['lift','summit','Stoeltjeslift'],['gondola','gondolaTop','Gondellift']].map(([low,high,name])=>{let a=owned.has(low),b=owned.has(high);return '<div class="ski-route-card panel"><div><h3>'+name+'</h3><span class="small-muted">'+(a&&b?(owned.has('slope')?'Lift en piste open voor skiërs':'Lift klaar. Leg de skipiste aan.'):'Bouw beide stations om de kabel te openen')+'</span></div><div class="ski-track"><span class="'+(a?'station-ready':'')+'"><i></i>Dalstation</span><div class="'+(a&&b?'connected':'')+'"></div><span class="'+(b?'station-ready':'')+'"><i></i>Bergstation</span></div></div>'}).join('')}
   let next=nextWorld(currentKey),done=complete(currentKey,state);
   const missionGoals='<div class="dual-goals"><div><span><b>Gebouwen</b><strong>'+built+' / '+max+'</strong></span><div class="goal-meter"><i style="width:'+built/max*100+'%"></i></div></div><div><span><b>Rekenmissies</b><strong>'+ms.done+' / '+ms.topics+' · '+ms.percent+'%</strong></span><div class="goal-meter blue"><i style="width:'+ms.percent+'%"></i></div></div></div>';
   if(currentKey==='park'&&!s.builds.some(b=>b.id==='coaster')){el('mission').innerHTML='';el('mission').hidden=true;return}
   el('mission').hidden=currentKey==='park'&&!builtComplete('park',state)||farmTour();let title=done?(currentKey==='park'?'WonderPark voltooid!':'Level voltooid!'):currentKey==='park'?'Achtbaan · fase '+state.tycoon.coasterLevel+' van 5':'Jouw voortgang';
   let text=done?(next?worlds[next].name+' is nu open.':'Je hebt alle doelen gehaald.'):currentKey==='park'?'Bouw alle attracties en bereik fase 5.':'Bouw alles en rond alle rekenmissies af.';
   const action=done?(next?'goNext':'goOverview'):currentKey==='park'?'coasterInspect':'goSums';
   const label=done?(next?'Speel level '+(ORDER.indexOf(currentKey)+2):'Werelden'):currentKey==='park'?'Bekijk achtbaan':ms.complete?'Bekijk sommen':'Oefen en verdien';
   el('mission').innerHTML='<div class="mission-info">'+rwIcon(done?'trophy':'target')+'<div><strong>'+esc(title)+'</strong><p>'+esc(text)+'</p></div></div>'+(currentKey==='park'||done?'':missionGoals)+'<button class="primary" id="'+action+'">'+label+'</button>';

 }
}
function paintWorld(canvas){
 const extras=businessExtras();
 if(Valley.busy()){
  Valley.cover(currentKey,canvas);
  el('mapLabel').textContent='Wereld laden…';
  return
 }
 if(!Valley.paint(canvas,current().builds,selectedPlot,motionTime,extras))WorldArt.drawMap(canvas,currentKey,current().builds,selectedPlot,false,motionTime,extras)
}
function renderMap(){
 lotBar();paintWorld(el('mapCanvas'));
 el('clearPlot').hidden=selectedPlot===null;
 let fixed=selectedPlot!==null?WorldArt.reservedFor(currentKey,selectedPlot):null;let name=fixed?worlds[currentKey].plots.find(p=>p[0]===fixed)[1]:null;let built=current().builds.find(b=>b.plot===selectedPlot),builtName=built?worlds[currentKey].plots.find(p=>p[0]===built.id)[1]:null;el('plotNotice').textContent=selectedPlot===null?(Valley.active()?(mapZoomByWorld[currentKey]?'Sleep om te verplaatsen. Tik op het percentage voor het overzicht.':'Sleep om rond te kijken. Tik op een plusje of gebouw.'):'Tik op de kaart om te bouwen of te verbeteren.'):builtName?builtName+' geselecteerd':name?'Gereserveerd voor '+name:'Bouwvak '+(selectedPlot+1)+' geselecteerd';
 el('mapLabel').textContent=Valley.busy()?'Wereld laden…':selectedPlot===null?(Valley.active()?(currentKey==='park'?'WonderPark · 3D':currentKey==='hotel'?'Zonbaai · 3D':currentKey==='ski'?'Sneeuwtop · 3D':'Wilgenvallei · 3D'):'Jouw '+worlds[currentKey].short.toLowerCase()):builtName||name||'Bouwvak '+(selectedPlot+1);
}
function renderShop(){
 if(mapDialogMode!=='build')return;
 const s=current(),w=worlds[currentKey],owned=new Set(s.builds.map(b=>b.id)),reserve=selectedPlot!==null?WorldArt.reservedFor(currentKey,selectedPlot):null;
 if(farmTour()&&selectedPlot===1){
  let {price,missing}=fieldGoal();
  el('mapDialogContent').innerHTML=dialogHeader('Je eerste akker','Hier groeien straks je wortels.')+'<section class="guide-shop"><canvas id="art-field" width="420" height="240"></canvas><div><b>'+coin()+' '+s.coins+' van '+price+' munten</b><p>'+(missing?'Je komt nog '+missing+' munten tekort. Verdien ze met sommen en kom terug.':'Je hebt genoeg! Zet je akker op de gemarkeerde plek.')+'</p><button class="primary" '+(missing?'data-guide="earn">Maak sommen':'data-build="field">Bouw voor '+price+' munten')+'</button></div></section>';
  WorldArt.icon(el('art-field'),'farm','field');return
 }
 let plan=currentKey==='park'?WorldArt.parkPlan(s.builds):null;let items=w.plots.filter(([id])=>!plan||plan.available.includes(id)).filter(([id])=>!owned.has(id)&&(selectedPlot===null||reserve===id)).sort((a,b)=>a[2]-b[2]);
 el('mapDialogContent').innerHTML=dialogHeader(plan?plan.name:'Bouwwinkel',plan?plan.hint:selectedPlot===null?'Elk gebouw heeft een eigen plek. Bekijk eerst hoe het daar staat.':reserve?WorldArt.siteName(currentKey,reserve)+' · '+w.plots.find(p=>p[0]===reserve)[1]:'Kies een gebouw voor bouwvak '+(selectedPlot+1)+'.')+'<div class="modal-wallet">'+(currentKey==='park'?'Bedrijfskas '+money(state.tycoon.cash):coin()+' '+MathGame.fmt(s.coins)+' spelmunten')+' <span>'+items.length+' te bouwen</span></div><div class="shop-grid modal-shop '+(items.length===1?'single-plan':'')+'" id="shopGrid" >'+(items.length?items.map(([id,name,cost,desc])=>{
   const dependency=WorldArt.requires(currentKey,id),locked=dependency&&!owned.has(dependency),fee=Tycoon.fee(currentKey,cost),can=(plan?state.tycoon.cash>=fee:s.coins>=cost)&&!locked;
   return '<article class="shop-item"><canvas class="shop-art" id="art-'+id+'" width="280" height="180" aria-hidden="true"></canvas><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p>'+'<span class="fixed-note">'+esc(WorldArt.siteName(currentKey,id))+'</span>'+(selectedPlot===null?'<button class="site-preview" data-site="'+id+'">Bekijk op de kaart</button>':'')+'<button class="shop-btn" data-build="'+id+'" '+(!can?'disabled':'')+' aria-label="'+esc('Bouw '+name+' voor '+(plan?money(fee):cost+' munten'))+'">'+(locked?(dependency==='slope'?'Eerst de skipiste':'Eerst dalstation'):(plan?(fee?money(fee):'Gratis'):coin()+' '+cost)+' · '+(can?'Bouw':locked?'Op slot':'Spaar nog'))+'</button></article>'
 }).join(''):'<p class="empty-shop">'+(owned.size===capacity(currentKey)?'Alle gebouwen zijn klaar!':'Er zijn voor deze kavel geen passende gebouwen meer.')+'</p>')+'</div>';
 for(const [id] of items)WorldArt.icon(el('art-'+id),currentKey,id);
 if(selectedPlot!==null&&items.length===1){
  const id=items[0][0],target=el('art-'+id);
  if(!plan?.required&&target.parentElement){
   let back=document.createElement('button');back.className='site-preview';back.textContent='Alle bouwplekken';back.dataset.backShop='';target.parentElement.append(back)
  }
  if(typeof document.createElement==='function')showSitePreview(target,id)
 }
}
// A real preview of this player's map, with one hypothetical addition. Never touches their balance.
function showSitePreview(target,id){
 const source=document.createElement('canvas'),s=current(),list=s.builds.concat({id,plot:selectedPlot});
 if(Valley.active()){
  target.width=720;target.height=352;target.classList.add('site-landscape');
  if(id==='snowpark'&&!s.builds.some(b=>b.id==='slope'))list.push({id:'slope',plot:1});
  if(Valley.previewWorld(currentKey,target,list,businessExtras(),motionTime,selectedPlot))return
 }
 source.width=1800;source.height=1140;
 if(id==='snowpark'&&!s.builds.some(b=>b.id==='slope'))list.push({id:'slope',plot:1});
 WorldArt.drawMap(source,currentKey,list,null,false,2.6,{...businessExtras(),showLots:false,guidePlot:null,assembly:null,businessBadges:{},moving:null,home:true});
 target.width=720;target.height=352;target.classList.add('site-landscape');
 const [x,y]=WorldArt.plotCenter(currentKey,selectedPlot),full=id==='slope'||id==='coaster';
 const [width,dx,dy]=({
  boatRental:[536,105,44],beachclub:[498,36,21],iceRink:[525,0,-34],
  stage:[456,-20,1],foodCourt:[512,51,17],snowpark:[295,0,-12]
 })[id]||[full?1200:394,0,full?0:-30];
 const height=width*target.height/target.width;
 const left=Math.max(0,Math.min(1200-width,x+dx-width/2)),top=Math.max(0,Math.min(760-height,y+dy-height/2));
 target.getContext('2d').drawImage(source,left*1.5,top*1.5,width*1.5,height*1.5,0,0,target.width,target.height)
}
function buy(id){
 if(currentKey==='park'&&!WorldArt.parkPlan(current().builds).available.includes(id))return false;
 const w=worlds[currentKey],item=w.plots.find(t=>t[0]===id),s=current();if(!isAccessible(currentKey,state)||!item||s.builds.some(b=>b.id===id)||(currentKey!=='park'&&s.coins<item[2]))return;let fee=Tycoon.fee(currentKey,item[2]);if(state.tycoon.cash<fee){notify('Je hebt nog '+money(fee-state.tycoon.cash)+' bedrijfsgeld nodig.');return}
 const dep=WorldArt.requires(currentKey,id);if(dep&&!s.builds.some(b=>b.id===dep)){notify(dep==='slope'?'Leg eerst de skipiste aan.':'Bouw eerst het dalstation.');return}
 const plot=WorldArt.siteFor(currentKey,id,selectedPlot);
 const occupied=new Set(s.builds.map(b=>b.plot));
 if(occupied.has(plot)){notify('Deze vaste bouwplaats is al bezet.');return}
 if(plot===null||plot<0){notify('Je kaart is al helemaal vol!');return}
 let before=s.builds.length;
 Tycoon.spend(state,currentKey,item[1],fee);if(currentKey!=='park')s.coins-=item[2];s.builds.push({id,plot,...(currentKey==='farm'&&['field','corn','flowerfield'].includes(id)?{plantedAt:Date.now()}:{})});Tycoon.ensure(state,currentKey,id);assembly={key:currentKey,id,start:motionTime};
 const firstHarvest=currentKey==='farm'&&before===1&&!testMode&&id==='field'&&state.farmGuide==='practice';
 if(currentKey==='farm'&&s.builds.length>1)state.farmGuide='done';
 closeMapDialog();selectedPlot=null;save();renderStats();renderMap();el('mapCanvas').classList.remove('flash');void el('mapCanvas').offsetWidth;el('mapCanvas').classList.add('flash');
 ensurePlotVisible(plot);
 if(firstHarvest){notify('Je eerste akker staat! Tik erop om straks je oogst op te halen.');return}
 if(currentKey==='park'&&id==='ticketBooth'){notify('WonderPark is open! Je eerste bezoekers komen eraan.');return}
 const next=nextWorld(currentKey),milestones=[5,10,15,capacity(currentKey)];
 notify(complete(currentKey,state)?(next?'Level voltooid! '+worlds[next].name+' vrijgespeeld!':(currentKey==='park'?'Pretpark voltooid!':'Bedrijfsroute voltooid!')):milestones.includes(s.builds.length)&&s.builds.length>before?'Mijlpaal bereikt: '+s.builds.length+' gebouwen!':item[1]+' gebouwd!'+(item[2]?' −'+(fee?money(fee):item[2]+' munten'):''));
}
const dayNames={ma:'maandag',di:'dinsdag',wo:'woensdag',do:'donderdag',vr:'vrijdag',za:'zaterdag',zo:'zondag'};
function graphHTML(v){
 const values=v.values.map(Number), maximum=Math.max(1,...values);
 const days=v.labels.map(d=>dayNames[d]||d),table=v.kind==='table';
 const choose=(kind,label,active)=>'<button type="button" data-data-view="'+kind+'" aria-pressed="'+active+'">'+label+'</button>';
 const bars=values.map((n,i)=>'<div class="rw-column"><span class="rw-bar" style="height:'+(n/maximum*100)+'%"><span>'+n+'</span></span><span class="rw-day">'+esc(days[i])+'</span></div>').join('');
 const rows=values.map((n,i)=>'<tr><th scope="row">'+esc(days[i])+'</th><td>'+n+'</td></tr>').join('');
 return '<figure class="rw-data"><figcaption>'+esc(v.title)+'</figcaption><div role="group" aria-label="Weergave" class="rw-views">'+choose('chart','Grafiek',!table)+choose('table','Tabel',table)+'</div>'+
 '<div class="rw-plot" data-pane="chart" role="img" aria-label="'+esc(days.map((day,i)=>day+' '+values[i]).join(', '))+'"'+(table?' hidden':'')+'>'+bars+'</div>'+
 '<table data-pane="table" aria-label="'+esc(v.title)+'"'+(table?'':' hidden')+'><thead><tr><th scope="col">Dag</th><th scope="col">Aantal</th></tr></thead><tbody>'+rows+'</tbody></table></figure>'
}
function switchDataView(button){
 const figure=button.closest('.rw-data'),kind=button.dataset.dataView;
 figure.querySelectorAll('[data-data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 figure.querySelectorAll('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==kind);
}
if(typeof document.addEventListener==='function')document.addEventListener('click',e=>{
 const button=e.target.closest('.rw-data [data-data-view]');if(button)switchDataView(button)
});

const fingerprint=q=>q.text+(q.visual?JSON.stringify(q.visual):'');
function rememberQuestion(){if(!topic||!question)return;let list=current().history[topic]||[];list.push(fingerprint(question));current().history[topic]=list.slice(-120)}
function newQuestion(){
 if(topic&&(!routeEntry(topic)?.open||!readyForMission(current(),topic)))return false;
 if(!topic||topicCount(current(),topic)>=TARGET){topic=null;question=null;finished=false;feedbackState=null;answerDraft='';showSums();renderStats();return}
 const s=current();
 if(validPending(s.pending[topic],topic))question=s.pending[topic];else if(reviewing(s,topic))question=retryQueue(s,topic)[0];else{
   const seen=new Set(s.history[topic]||[]);let candidate;
   for(let tries=0;tries<90;tries++){candidate=MathGame.missionQuestion(state.level,topic,currentKey,firstRoundCount(s,topic)+1);if(!seen.has(fingerprint(candidate)))break}
   question=candidate;
 }
 s.pending[topic]=question;questionRound={review:reviewing(s,topic),number:Math.min(TARGET,firstRoundCount(s,topic)+1)};finished=false;wrongAttempts=s.errors[topic]||0;feedbackState=null;answerDraft='';save();renderQuestion();renderStats();
}
function renderAttempts(){
 let e=el('attemptsLeft');e.textContent=finished?'':(MAX_ATTEMPTS-wrongAttempts)+' '+(MAX_ATTEMPTS-wrongAttempts===1?'poging':'pogingen')+' over';e.className='attempt-pill'+(wrongAttempts>=2&&!finished?' last-attempt':'');
}
function renderQuestion(){
 let s=current(),review=questionRound?.review||false,number=questionRound?.number||1;
 el('problem').innerHTML='<div class="question-round '+(review?'review-round':'')+'">'+(review?'↻ Herkansing':'Som '+number+' / '+TARGET+' · '+MathGame.phases[Math.floor((number-1)/5)])+'</div>'+(question.context?'<span class="context-badge">'+rwIcon('world')+' Wereldopdracht</span>':'')+'<div class="topic-label">'+esc(question.label)+'</div>'+(question.visual?graphHTML(question.visual):'')+'<div class="'+(question.word?'word-problem':'equation')+'">'+esc(question.text)+'</div>'+(question.unit?'<div class="extra-note">Antwoord in '+esc(question.unit)+'</div>':'');
 el('answer').disabled=finished;el('answer').value=answerDraft;el('answer').placeholder=question.mode==='time'?'Bijv. 14:25':question.unit==='breuk of kommagetal'?'Bijv. 3/4 of 0,75':'Jouw antwoord';el('answer').inputMode=question.mode==='time'||question.unit==='breuk of kommagetal'||question.answer<0?'text':'decimal';
 el('checkBtn').textContent=finished?(topicCount(s,topic)>=TARGET?'Alle onderwerpen':reviewing(s,topic)?'Volgende herkansing':'Volgende som'):'Controleer';el('hintBtn').disabled=finished;el('feedback').className='feedback';el('feedback').innerHTML='';renderAttempts();
 if(feedbackState)showFeedback(feedbackState.type,feedbackState.title,feedbackState.description);
}
function showFeedback(type,title,description){feedbackState={type,title,description};el('feedback').className='feedback visible '+type;el('feedback').innerHTML='<b>'+esc(title)+'</b>'+esc(description);el('feedback').scrollIntoView?.({block:'nearest'})}
function submit(){
 if(finished){
  const completeTopic=topicCount(current(),topic)>=TARGET,next=questionRound?.nextTile;
  newQuestion();
  if(!completeTopic)el('answer').focus();
  else{
   const tile=examReady()?el('routeExam'):document.querySelector(next?'[data-topic="'+next+'"]':'.tile-open')||el('missionWorld');
   tile?.scrollIntoView?.({block:'center'});tile?.focus?.({preventScroll:true})
  }
  return
 }
 if(!topic||!question||topicCount(current(),topic)>=TARGET||!routeEntry(topic)?.open||!readyForMission(current(),topic))return;
 let value=el('answer').value.trim();answerDraft=value;if(!value){showFeedback('try','Vul eerst je antwoord in.','Je kunt ook een hint vragen.');el('answer').focus();return}
 if(!MathGame.parse(value,question.mode).length){showFeedback('try','Dit antwoord kan ik nog niet lezen.',question.mode==='time'?'Gebruik uren en minuten, bijvoorbeeld 14:25.':'Gebruik cijfers, een komma of een breuk zoals 3/4.');return}
 const s=current(),review=reviewing(s,topic);s.attempts++;
 const answerOK=MathGame.correct(value,question);recordAnswer(s,question,value,answerOK);
 if(answerOK){
   const previousOpen=topicCount(s,topic)===TARGET-1?new Set(topicRoute().flat().filter(t=>t.open).map(t=>t.id)):null;
   finished=true;if(review)s.review[topic].shift();else rememberQuestion();s.progress[topic]=topicCount(s,topic)+1;awardStars(s,topic);delete s.pending[topic];delete s.errors[topic];s.correct++;s.streak++;s.best=Math.max(s.best,s.streak);let bonus=s.streak%3===0?5:0;let reward=rewardFor(currentKey,state.level)+bonus;s.coins+=reward;save();
   let missionDone=topicCount(s,topic)>=TARGET;
   const unlockedNow=previousOpen?topicRoute().flat().filter(t=>t.open&&!previousOpen.has(t.id)):[];
   if(unlockedNow.length)questionRound.nextTile=unlockedNow[0].id;
   const unlockText=missionDone&&examReady()?'De eindtoets is nu open!':unlockedNow.length?'Vrijgespeeld! '+unlockedNow.map(t=>t.label).join(' en '):'';
   showFeedback('good',missionDone?'Missie voltooid! +'+reward+' munten':(review?'Herkansing geslaagd! +':'Goed gedaan! +')+reward+' munten'+(bonus?' (inclusief reeksbonus)':''),question.explanation+' Ook € 3 voor je bedrijfskas.'+(missionDone?' Je hebt alle '+TARGET+' sommen goed. '+unlockText:reviewing(s,topic)&&!review?' De eerste ronde is klaar. Nu volgen de sommen die je nog moet herkansen.':''));
   el('checkBtn').textContent=missionDone?'Alle onderwerpen':reviewing(s,topic)?'Volgende herkansing':'Volgende som';el('answer').disabled=true;el('hintBtn').disabled=true;el('checkBtn').focus({preventScroll:true});renderAttempts();renderStats();notify(missionDone?(unlockText||'Rekenmissie voltooid!'):'+'+reward+' munten en € 3 bedrijfsgeld!');
 }else{
   s.streak=0;wrongAttempts++;s.errors[topic]=wrongAttempts;
   if(wrongAttempts>=MAX_ATTEMPTS){
     finished=true;if(review){const q=s.review[topic].shift();s.review[topic].push(q)}else{rememberQuestion();(s.review[topic]||(s.review[topic]=[])).push(question)}
     delete s.pending[topic];delete s.errors[topic];save();renderStats();
     showFeedback('info','Oplossing: '+question.display+' · 0 munten',question.explanation+' '+(review?'Deze som blijft in je herkansingsronde. Probeer hem straks nog eens.':'Deze som komt terug nadat je alle '+TARGET+' vragen hebt behandeld.'));
     el('checkBtn').textContent=reviewing(s,topic)?'Volgende herkansing':'Volgende som';el('answer').disabled=true;el('hintBtn').disabled=true;el('checkBtn').focus({preventScroll:true});renderAttempts();return;
   }
   save();renderStats();renderAttempts();
   showFeedback('try',wrongAttempts===2?'Laatste poging. Je kunt het!':'Nog niet helemaal. Probeer opnieuw!',question.hint+' ('+(MAX_ATTEMPTS-wrongAttempts)+' '+(MAX_ATTEMPTS-wrongAttempts===1?'poging':'pogingen')+' over.)');
   el('answer').classList.remove('wrong-shake');void el('answer').offsetWidth;el('answer').classList.add('wrong-shake');el('answer').focus();el('answer').select();
 }
}
// Each world has its own pause control. Respect the device's motion preference
// until the player explicitly enables movement for a map.
const reducedMotion=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mapPauses=new Map();
let motionPaused=reducedMotion,motionTime=0,lastMotion=null,frameRequest=null;
function refreshMotionButton(){
 const button=el('motionToggle');
 if(!button)return;
 button.textContent=motionPaused?'Animaties starten':'Beweging pauzeren';
 button.setAttribute('aria-pressed',String(motionPaused))
}
function bindMotion(){
 motionPaused=mapPauses.get(currentKey)??reducedMotion;
 lastMotion=null;
 refreshMotionButton();
 el('motionToggle').addEventListener('click',()=>{
  motionPaused=!motionPaused;
  mapPauses.set(currentKey,motionPaused);
  lastMotion=null;refreshMotionButton();scheduleMotion();renderMap()
 });
 scheduleMotion()
}
function scheduleMotion(){
 if(frameRequest===null&&typeof window.requestAnimationFrame==='function'&&!document.hidden)
  frameRequest=window.requestAnimationFrame(motionFrame)
}
function resumeMotion(){
 if(frameRequest!==null&&typeof window.cancelAnimationFrame==='function'){
  window.cancelAnimationFrame(frameRequest);frameRequest=null
 }
 lastMotion=null;scheduleMotion()
}
function motionFrame(t){
 frameRequest=null;
 // Queue the next frame before rendering so a failed draw cannot stop the clock.
 scheduleMotion();
 if(document.hidden)return;
 const tour=el('startTour')?.open,home=view==='lobby',map=view==='game'&&tab==='world';
 if(!tour&&!home&&!map)return;
 if(tour?reducedMotion:home?(mapPauses.get(selectedWorld)??reducedMotion):motionPaused)return;
 const gap=tour?80:home?70:40;
 if(lastMotion!==null&&t-lastMotion<gap)return;
 motionTime+=lastMotion===null?0:Math.min(.15,(t-lastMotion)/1000);
 lastMotion=t;
 if(tour){gameTour.draw();return}
 if(home){
  const c=el('preview-'+selectedWorld);
  if(c&&c.getBoundingClientRect().bottom>0)drawHome(selectedWorld)
 }else{
  const c=el('mapCanvas');
  if(c)paintWorld(c)
 }
}
if(typeof window.addEventListener==='function')window.addEventListener('pageshow',resumeMotion);
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',resumeMotion);
scheduleMotion();
if(typeof window.setInterval==='function')window.setInterval(refreshBusinessUI,1000);
function goHome(){if(view!=='lobby'){save();lobby()}window.scrollTo({top:0,behavior:'instant'})}
el('homeBtn').addEventListener('click',goHome);el('menuBtn').addEventListener('click',goHome);
el('mapDialog').addEventListener('click',e=>{if(mapDialogMode==='pavilion'&&processBusinessAction(e))return;
 let focus=e.target.closest('[data-site]');if(focus){selectedPlot=WorldArt.fixedPlot(currentKey,focus.dataset.site);renderMap();ensurePlotVisible(selectedPlot);renderShop();return}
 if(e.target.closest('[data-back-shop]')){selectedPlot=null;renderMap();renderShop();return}
 let tour=e.target.closest('[data-guide]');if(tour){guideAction(tour.dataset.guide);return}let a=e.target.closest('[data-map-close]'),b=e.target.closest('[data-build]'),u=e.target.closest('[data-upgrade]'),d=e.target.closest('[data-decor]'),i=e.target.closest('[data-inspect]');if(a||e.target===el('mapDialog')){closeMapDialog();return}if(b&&!b.disabled)buy(b.dataset.build);if(u&&!u.disabled)upgradeBuilding(u.dataset.upgrade);if(d&&!d.disabled)buyDecor(d.dataset.decor);if(i)openBuilding(i.dataset.inspect)});el('mapDialog').addEventListener('close',()=>{if(mapDialogMode==='building'||el('mapDialog').open)return;mapDialogMode=null;inspectedId=null;if(view==='game'&&tab==='world'){selectedPlot=null;renderMap()}});
if(typeof window.addEventListener==='function'){window.addEventListener('resize',()=>{if(mapDialogMode==='building')positionBuildingPopover()});window.addEventListener('keydown',e=>{if(el('startTour').open||el('streakParty').open)return;if(e.key==='Escape'&&el('moreTabs')&&!el('moreTabs').hidden){el('moreTabs').hidden=true;el('moreBtn').setAttribute('aria-expanded','false');el('moreBtn').focus()}if(e.key==='Escape'&&movingId)cancelMove();if(e.key==='Escape'&&mapDialogMode==='building'){closeMapDialog();selectedPlot=null;renderMap()}})}
 el('helpBtn').addEventListener('click',()=>el('helpDialog').showModal());
el('closeHelp').addEventListener('click',()=>el('helpDialog').close());el('closeHelp2').addEventListener('click',()=>el('helpDialog').close());
if(typeof document.addEventListener==='function')document.addEventListener('click',e=>{if(!e.target.closest('#gameTabs')&&el('moreTabs')&&!el('moreTabs').hidden){el('moreTabs').hidden=true;el('moreBtn').setAttribute('aria-expanded','false')}});
gameTour.bind();
bindStreakParty();
lobby();

if(typeof WorldArt.onAssetsReady==='function')WorldArt.onAssetsReady(()=>{drawRewardArt();gameTour.draw();if(view==='lobby')ORDER.forEach(drawHome);else if(view==='game'&&tab==='world'){renderMap();refreshMapDialog()}});

let visibleSeriesDate=today();
function refreshCalendarDate(){const day=today();if(day===visibleSeriesDate)return;visibleSeriesDate=day;if(view==='lobby')lobby();else if(view==='daily')renderDaily();else if(view==='game'){renderSeriesStatus();if(tab==='challenges'&&extraMode===null)showChallenges();}}
if(typeof window.setInterval==='function')window.setInterval(refreshCalendarDate,30000);
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',refreshCalendarDate);
