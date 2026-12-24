'use strict';
// The landmark has its own site, timer and upgrade track. It never counts as a required farm purchase.
const PAVILION=[
 {days:3,title:'Sterrenpaviljoen',cash:30},
 {days:7,title:'Sterrenkoepel',cash:55},
 {days:14,title:'Vlaggentorens',cash:90},
 {days:30,title:'Gouden sterrenpaleis',cash:150}
];
const pavilionLevel=record=>PAVILION.filter(r=>r.days<=record).length;
const dayText=n=>n+' '+(n===1?'dag':'dagen');
function creditDay(){
 const a=seriesStatus(state),t=state.tycoon;
 if(!a.done||t.dayPaid===a.day)return;
 const old=t.pavilion,tier=pavilionLevel(a.record);
 t.dayPaid=a.day;t.pavilion=Math.max(tier,old);
 const bonus=25+(a.streak%7===0?100:0);
 t.cash+=bonus;Tycoon.log(state,'Rekenreeks · dag '+a.streak,currentKey,bonus);
 const prize=tier>old?PAVILION[tier-1]:null;
 if(prize)Tycoon.ensure(state,'farm','pavilion');
 if(bigStreakDay(a.streak))celebrateStreak(a.streak,bonus,prize);
 else queueAchievement('flame','Rekendag voltooid!',dayText(a.streak)+' op rij · +'+money(bonus)+' in je kas');
}
function streakBanner(a){
 const tier=state.tycoon.pavilion,next=PAVILION[tier],amount=Math.min(a.count,20),left=20-amount;
 let hint=next?'Nog '+dayText(next.days-a.streak)+' voor '+next.title.toLowerCase():'Je paviljoen verdient € 150 per minuut';
 if(tier===0)hint='Nog '+dayText(3-a.streak)+' tot je Sterrenpaviljoen';
 const days=a.days.map(d=>'<span class="stamp '+(d.count>=20?'hit ':'')+(d.day===a.day?'now':'')+'" title="'+d.day+' · '+d.count+' goed"><small>'+d.label+'</small><i>'+(d.count>=20?rwIcon('flame'):d.day===a.day?amount:'·')+'</i></span>').join('');
 return '<section class="streak-strip" aria-label="Dagelijkse rekenreeks"><button id="streakDetails" class="series-detail">'+rwIcon('flame','big-flame')+'<span><b>'+dayText(a.streak)+' op rij</b><span class="heat"><i style="width:'+5*amount+'%"></i></span><small>'+amount+' / 20 goed vandaag</small></span><span class="stamp-week">'+days+'</span><span class="star-goal"><canvas id="pavilionTeaser" width="180" height="160" aria-hidden="true"></canvas><span><b>'+esc(hint)+'</b><small>Bekijk je beloningen</small></span></span></button><button class="primary" id="dailyPush">'+(left?'Nog '+left+' oefenen':tier?'Naar mijn paviljoen':'Vandaag behaald')+'</button></section>'
}
function drawRewardArt(){
 const small=el('pavilionTeaser');if(small)WorldArt.pavilionIcon(small,Math.min(4,state.tycoon.pavilion+1));
 PAVILION.forEach((v,i)=>{let canvas=el('prize'+i);if(canvas)WorldArt.pavilionIcon(canvas,i+1)})
}
function openRewards(){
 const a=seriesStatus(state),tier=state.tycoon.pavilion;
 mapDialogOpen('rewards');
 el('mapDialogContent').innerHTML=dialogHeader('Jouw dagreeks','Je record is '+dayText(a.record)+'. Maak op één dag 20 sommen goed. De dagopdracht telt mee, net als de sommen uit al je rekenwerelden.')+
 '<div class="reward-tip">'+rwIcon('cash')+'<p>Iedere geslaagde dag krijg je <b>€ 25</b> in je bedrijfskas. Op elke zevende dag van je reeks krijg je <b>€ 100 extra</b>.</p></div><div class="prize-row">'+PAVILION.map((r,i)=>'<article class="'+(i<tier?'unlocked':i===tier?'upcoming':'')+'"><strong>'+dayText(r.days)+'</strong><canvas id="prize'+i+'" width="268" height="216"></canvas><b>'+r.title+'</b><span>'+money(r.cash)+' per minuut</span><small>'+(i<tier?'Verdiend':i===tier?'Volgende beloning':'Nog op slot')+'</small></article>').join('')+'</div><p>Het paviljoen verschijnt vanzelf langs het pad op je boerderij. Tik erop of kies Beheer om de opbrengst op te halen. Er staat steeds één ronde klaar. Mis je een dag? Je reeks begint opnieuw en je houdt het gebouw met alle uitbreidingen.</p>'+
 (a.done&&!tier?'<button class="primary" data-map-close>Vandaag behaald</button>':'<button id="rewardGo" class="primary">'+(a.done?'Naar mijn paviljoen':'Oefen voor vandaag')+'</button>');
 if(!a.done||tier)el('rewardGo').addEventListener('click',streakAction);
 drawRewardArt()
}
function streakAction(){
 closeMapDialog();
 if(seriesStatus(state).done){if(state.tycoon.pavilion){startWorld('farm');openPavilion()}else openRewards();return}
 if(!todaysMix()?.rewarded){startMix();return}
 continueDay()
}
function continueDay(){
 let key=todaysMix()?.key||(state.world==='park'?routeWorld():state.world);
 if(!startWorld(key,todaysMix()?.level||state.level))return;
 extraMode='series';extraFeedback=null;navigate('challenges')
}
function openPavilion(){
 if(currentKey!=='farm'||!state.tycoon.pavilion)return;
 mapDialogOpen('pavilion');
 refreshPavilion()
}
function refreshPavilion(){
 const tier=state.tycoon.pavilion,stage=PAVILION[tier-1];if(!stage)return;
 el('mapDialogContent').innerHTML=dialogHeader('Sterrenpaviljoen',stage.title+' · niveau '+tier+' van 4')+
 '<section class="pav-info"><canvas id="prize'+(tier-1)+'" width="320" height="256"></canvas><div><p>Dit gebouw levert elke minuut '+money(stage.cash)+' op. Haal de opbrengst op om de volgende ronde te starten. Je hoeft geen onderhoud te betalen.</p>'+operationHTML('farm','pavilion',true)+'</div></section>';
 drawRewardArt()
}

// Day 30 is the existing monthly prize. After that, celebrate each full week.
function bigStreakDay(n){return [1,3,7,14,21,30].includes(n)||(n>=35&&n%7===0)}
function nextStreakDay(n){return [1,3,7,14,21,30].find(d=>d>n)||7*(Math.floor(n/7)+1)}
function celebrateStreak(n,bonus,prize){
 const dialog=el('streakParty');
 const headline=({1:'Je reeks is begonnen!',3:'Drie dagen op rij!',7:'Je eerste week!',14:'Twee weken op rij!',21:'Drie weken op rij!',30:'Een maand vol sommen!'})[n]||(n/7)+' weken op rij!';
 const milestone=nextStreakDay(n);
 const stars=Array.from({length:44},(_,i)=>'<i style="left:'+(i*37%100)+'%;top:'+(i*67%92)+'%;--delay:-'+(i%8)*.31+'s;--size:'+(3+i%5*2)+'px"></i>').join('');
 const ribbons=Array.from({length:58},(_,i)=>'<i style="left:'+(i*71%100)+'%;--delay:'+(i%11)*.09+'s;--speed:'+(2.1+(i%13)*.14)+'s;--drift:'+((i%9-4)*3)+'vw;--paper:'+['#ffb945','#52efc6','#fe8773','#fff7be','#94daff'][i%5]+'"></i>').join('');
 dialog.innerHTML='<div class="party-sky" aria-hidden="true"><div class="party-rays"></div><div class="party-stars">'+stars+'</div><div class="party-hills"></div><div class="party-ribbons">'+ribbons+'</div></div>'+
 '<section class="party-copy"><div class="party-label">Vandaag 20 sommen goed</div>'+
 '<div class="party-emblem">'+rwIcon('flame')+'<strong>'+n+'</strong><span>'+(n===1?'dag':'dagen')+' op rij</span></div>'+
 '<h2 id="streakHeadline">'+headline+'</h2><div id="streakPrize"><strong>+ '+money(bonus)+' bedrijfsgeld</strong>'+(bonus>25?'<span>€ 25 dagbonus en € 100 weekbonus</span>':'')+'</div>'+
 (prize?'<div class="party-landmark"><canvas id="partyBuilding" width="240" height="200" aria-hidden="true"></canvas><div><b>'+esc(prize.title)+' vrijgespeeld!</b><span>Je boerderij verdient nu '+money(prize.cash)+' per minuut met dit gebouw.</span></div></div>':'')+
 '<p>Volgende mijlpaal op dag '+milestone+'. Nog '+dayText(milestone-n)+' te gaan!</p>'+
 '<button class="primary" type="button" id="partyNext">Verder spelen</button></section>';
 if(prize)WorldArt.pavilionIcon(el('partyBuilding'),state.tycoon.pavilion);
 el('partyNext').addEventListener('click',()=>dialog.close());
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0
}
function bindStreakParty(){
 el('streakParty').addEventListener('close',()=>{
  if(!achievementShowing&&achievementQueue.length)showNextAchievement();
  const next=['dailyNext','checkBtn','extraAnswer','extraBack'].map(el).find(b=>b&&!b.disabled);
  if(next)next.focus({preventScroll:true})
 })
}
