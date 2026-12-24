/* Business operations. A building has one bounded production cycle. Saving,
   going offline or switching worlds never destroys buildings or costs money. */
const Tycoon=(()=>{
 const PHASES=[
 {name:'Familiebaan',cash:0,desc:'Een kleine ronde met een lage heuvel.'},
 {name:'Heuvelrit',cash:120,desc:'Een langere baan met een hogere klim.'},
 {name:'Dolle bochten',cash:420,desc:'Nieuwe bochten en een grotere afdaling.'},
 {name:'Bergexpres',cash:1050,desc:'Een indrukwekkende heuvel en een langere rit.'},
 {name:'WonderCoaster',cash:2200,desc:'De langste rit, met steile heuvels en een looping bij de waterval.'}];
 const KIND={
 farm:{barn:'Verkoop boerderijproducten',field:'Oogst wortels',coop:'Verkoop eieren',greenhouse:'Oogst groenten',silo:'Verkoop graan',pasture:'Verkoop melk',windmill:'Verkoop meel',orchard:'Oogst fruit',market:'Winkelopbrengst',flowerfield:'Oogst bloemen',beehives:'Verkoop honing',pond:'Verkoop eendenvoer',pigsty:'Boerderijopbrengst',sheep:'Verkoop wol',tractor:'Landwerk',corn:'Oogst maïs',horse:'Ponyritjes',solar:'Verkoop stroom',farmhouse:'Erfopbrengst',bakery:'Verkoop brood'},
 ski:{chalet:'Overnachtingen',slope:'Pistepassen',rental:'Skiverhuur',lift:'Liftpassen',summit:'Liftopbrengst',gondola:'Gondelritten',gondolaTop:'Gondelopbrengst',cafe:'Warme drankjes',cabin:'Overnachtingen',snowpark:'Schanspassen',spa:'Hotelkamers',skischool:'Skilessen',cannons:'Pisteonderhoud',rescue:'Servicebijdragen',apres:'Terrasopbrengst',iceRink:'Schaatstickets',snowgarage:'Werkplaats',viewpoint:'Uitkijktickets',sled:'Rodelritten',mountainRestaurant:'Maaltijden'},
 hotel:{reception:'Hotelboekingen',pool:'Zwembadkaartjes',bungalow:'Bungalowverhuur',terrace:'Drankjes',garden:'Tuinbezoeken',restaurant:'Maaltijden',villa:'Villaverhuur',sports:'Sportverhuur',tower:'Kameropbrengst',beachclub:'Strandverkoop',waterpark:'Waterparktickets',icecream:'Verkoop ijs',hotelSpa:'Wellnessboekingen',dive:'Duiklessen',minigolf:'Minigolfkaartjes',boatRental:'Bootverhuur',stage:'Showtickets',suites:'Suiteboekingen'},
 park:{coaster:'Achtbaanritten',parkGate:'Parkbezoek',ticketBooth:'Kaartverkoop',wheel:'Reuzenradritten',carousel:'Draaimolenritten',parkCafe:'Pannenkoeken',bumper:'Botsautoritten',logFlume:'Wildwatertickets',arcade:'Spellenomzet',parkGarden:'Fonteinplein',gift:'Souvenirs',dropTower:'Torenritten',parkStage:'Showtickets',waterPlay:'Waterspeeltickets',parkService:'Servicebijdragen',foodCourt:'Maaltijden'}
 };
 const number=(v,def=0,max=1e9)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):def;
 function ensure(data,key,id,now=Date.now()){let e=data.tycoon.ops[key]||(data.tycoon.ops[key]={});if(!e[id])e[id]={condition:100,readyAt:now+cycle(key,id,worldsFor(data,key,id)),collected:0};return e[id]}
 // Rates are fixed by upgrade price, not by elapsed offline time or real currency.
 function worldsFor(data,key,id){return (typeof WorldArt!=='undefined'&&WorldArt.worlds[key]?.plots.find(p=>p[0]===id)?.[2])||0}
 function cycle(key,id,cost=0){return (id==='pavilion'?60:id==='ticketBooth'?18:id==='coaster'||id==='barn'?40:50+Math.min(65,Math.floor(cost/13)))*1000}
 function restore(data,raw,now=Date.now()){
  const counts=Object.values(data.worlds).reduce((n,s)=>n+s.correct,0);
  let t=data.tycoon={pavilion:Math.max(pavilionLevel(seriesStatus(data).record),number(raw?.pavilion,0,4)),dayPaid:raw?.dayPaid||'',ticketPrice:[4,6,9].includes(raw?.ticketPrice)?raw.ticketPrice:6,cash:number(raw?.cash,45),learned:Math.max(counts,number(raw?.learned,counts)),coasterLevel:Math.max(1,number(raw?.coasterLevel,1,5)),totalEarned:number(raw?.totalEarned,0),invested:number(raw?.invested,0),ops:{},ledger:[],earnedBy:{}};
  for(let key of Object.keys(data.worlds)){
   t.earnedBy[key]=number(raw?.earnedBy?.[key],0);t.ops[key]={};
   for(let b of businesses(data,key)){let q=raw?.ops?.[key]?.[b.id];if(q){let max=now+cycle(key,b.id,worldsFor(data,key,b.id));t.ops[key][b.id]={condition:Math.max(40,number(q.condition,100,100)),readyAt:Number.isFinite(q.readyAt)?Math.min(max,Math.max(0,Math.floor(q.readyAt))):max,collected:number(q.collected,0)}}else ensure(data,key,b.id,now)}
  }
  if(Array.isArray(raw?.ledger))t.ledger=raw.ledger.slice(0,12).filter(r=>r&&typeof r.label==='string'&&Number.isFinite(r.amount)&&typeof r.key==='string').map(r=>({label:r.label.slice(0,70),amount:Math.trunc(r.amount),key:r.key}));
  return t;
 }
 function log(data,label,key,amount){let t=data.tycoon;t.ledger.unshift({label,key,amount});t.ledger=t.ledger.slice(0,12);if(amount>0){t.totalEarned+=amount;if(key in t.earnedBy)t.earnedBy[key]+=amount}if(amount<0)t.invested-=amount}
 function math(data,key,source='mission'){if(key==='park')return 0;let amount=source==='mission'?3:1;data.tycoon.cash+=amount;data.tycoon.learned++; // no charge and no reward at all for a wrong answer
  // Keep the transaction list focused on purchases and business collections.
  data.tycoon.totalEarned+=amount;return amount}
 function businesses(data,key){
  const list=data.worlds[key].builds;
  return key==='farm'&&data.tycoon.pavilion?[{id:'pavilion'},...list]:list
 }
 function info(data,key,id,now=Date.now()){
  if(key==='farm'&&id==='pavilion'&&data.tycoon.pavilion){
   let o=ensure(data,key,id,now),gross=PAVILION[data.tycoon.pavilion-1].cash,remaining=Math.max(0,Math.ceil((o.readyAt-now)/1000));
   return {id,label:'Sterrenpaviljoen',condition:100,revenue:gross,gross,remaining,blocked:false,ready:remaining===0,repair:0,needs:false,collected:o.collected,progress:Math.max(0,Math.min(1,1-(o.readyAt-now)/60000))}
  }
  if(!data.worlds[key]?.builds.some(b=>b.id===id))return null;
  let o=ensure(data,key,id,now),pair=key==='ski'?({lift:'summit',summit:'lift',gondola:'gondolaTop',gondolaTop:'gondola'})[id]:null,blocked=!!pair&&!data.worlds[key].builds.some(b=>b.id===pair)||key==='ski'&&['slope','snowpark'].includes(id)&&!WorldArt.openRuns(data.worlds.ski.builds).length,cost=worldsFor(data,key,id),n=data.worlds[key].extras.upgrades[id]||1;
  let base=id==='coaster'?11+data.tycoon.coasterLevel*8:8+Math.round(Math.sqrt(cost)*1.25);
  if(key==='park'){
   let visitors=WorldArt.guestCount(data.worlds.park.builds,data.tycoon.coasterLevel,data.tycoon.ticketPrice);
   if(!visitors)blocked=true;
   if(id==='ticketBooth')base=visitors*data.tycoon.ticketPrice;
   else if(id==='parkGate')base=5+visitors;
   else base+=Math.floor(visitors*.4)
  }
  let gross=Math.max(4,Math.round(base*(1+(n-1)*.28))),revenue=cycleRevenue(gross,o.condition),remaining=Math.max(0,Math.ceil((o.readyAt-now)/1000));
  return {id,label:KIND[key]?.[id]||'Opbrengst',condition:o.condition,revenue,gross,remaining,blocked,ready:remaining===0&&!blocked,repair:Math.max(3,Math.ceil(gross*.55*(100-o.condition)/60)),needs:o.condition<=64,collected:o.collected,progress:Math.max(0,Math.min(1,1-(o.readyAt-now)/cycle(key,id,cost)))};
 }
 function collect(data,key,id,now=Date.now()){
  let x=info(data,key,id,now);if(!x?.ready)return 0;let o=data.tycoon.ops[key][id];o.condition=afterCollection(id,o.condition);o.readyAt=now+cycle(key,id,worldsFor(data,key,id));o.collected++;data.tycoon.cash+=x.revenue;log(data,x.label,key,x.revenue);return x.revenue;
 }
 function repair(data,key,id,now=Date.now()){let x=info(data,key,id,now);if(!x||x.condition===100||data.tycoon.cash<x.repair)return false;data.tycoon.cash-=x.repair;data.tycoon.ops[key][id].condition=100;log(data,'Onderhoud '+(WorldArt.worlds[key].plots.find(p=>p[0]===id)?.[1]||id),key,-x.repair);return true;}
 function stats(data,key,now=Date.now()){let items=businesses(data,key).map(b=>info(data,key,b.id,now));return {ready:items.filter(i=>i.ready).length,payout:items.reduce((n,i)=>n+(i.ready?i.revenue:0),0),maintenance:items.filter(i=>i.needs).length,condition:!items.length?100:Math.round(items.reduce((n,i)=>n+i.condition,0)/Math.max(1,items.length)),items}}
 function fee(key,cost){return key==='park'?cost:0}
 function spend(data,key,label,cost){if(data.tycoon.cash<cost)return false;if(cost){data.tycoon.cash-=cost;log(data,label,key,-cost)}return true}
 function stage(data){const l=data.tycoon.coasterLevel,next=PHASES[l]||null;return {level:l,phase:PHASES[l-1],next,can:!!next&&data.worlds.park.builds.some(b=>b.id==='coaster')&&data.tycoon.cash>=next.cash}}
 function upgrade(data){let x=stage(data);if(!x.can)return false;if(!spend(data,'park',x.next.name,x.next.cash))return false;data.tycoon.coasterLevel++;return true}
 function badges(data,key,now=Date.now()){let result={};for(const item of stats(data,key,now).items){if(item.ready)result[item.id]='ready';else if(item.needs)result[item.id]='service'}return result}
 return {log,businesses,restore,ensure,info,collect,repair,stats,fee,spend,stage,upgrade,math,badges,PHASES,cycle};
})();

// UI: compact building popup, a dedicated business tab, and the common cash box.
function money(n){return '€ '+MathGame.fmt(Math.max(0,n))}
let assembly=null;
function businessExtras(){let growth={};if(currentKey==='farm')for(let id of ['field','corn','flowerfield']){let x=Tycoon.info(state,'farm',id);if(x)growth[id]=x.progress}return {...current().extras,growth,pavilion:state.tycoon.pavilion,ticketPrice:state.tycoon.ticketPrice,assembly:!motionPaused&&assembly?.key===currentKey?assembly:null,guidePlot:farmTour()&&!movingId?1:null,showLots:!current().hideLots||farmTour(),moving:movingId,coasterLevel:state.tycoon.coasterLevel,businessBadges:Tycoon.badges(state,currentKey)}}
function ticketOptions(){
 const price=state.tycoon.ticketPrice,num=WorldArt.guestCount(current().builds,state.tycoon.coasterLevel,price);
 return '<div class="ticket-options"><strong>Ticketprijs</strong><div role="group" aria-label="Prijs per bezoeker">'+[4,6,9].map(v=>'<button type="button" aria-pressed="'+(v===price)+'" data-price="'+v+'">'+money(v)+'</button>').join('')+'</div><small>'+num+' bezoekers × '+money(price)+' = '+money(num*price)+'  basisomzet. Onderhoud en upgrades tellen ook mee.</small></div>';
}
function operationHTML(key,id,compact=false){if(key==='park'&&id==='parkGate'&&!current().builds.some(b=>b.id==='ticketBooth'))return '<p>De poort is dicht. Bouw de kassa om bezoekers binnen te laten.</p>';let x=Tycoon.info(state,key,id);if(!x)return '';let n=id==='pavilion'?'Sterrenpaviljoen':worlds[key].plots.find(p=>p[0]===id)[1],time=x.remaining?Math.floor(x.remaining/60)+':'+String(x.remaining%60).padStart(2,'0'):'Klaar!';
 return (id==='ticketBooth'?ticketOptions():'')+'<div class="operation '+(compact?'operation-mini':'')+'" data-operation="'+id+'">'+(compact?'':'<div class="operation-title"><strong>'+esc(n)+'</strong><span>'+esc(x.label)+'</span></div>')+'<div class="operation-line"><span data-op-status="'+id+'">'+(x.blocked?'Bouw beide liftstations':x.ready?'Opbrengst gereed':esc(x.label)+' · '+time)+'</span><b data-op-value="'+id+'">'+money(x.blocked?0:x.revenue)+'</b></div><div class="operation-meter"><i data-op-meter="'+id+'" style="width:'+Math.floor(x.progress*100)+'%"></i></div><div class="condition-line"><span>Conditie</span><b class="'+(x.needs?'needs-service':'')+'">'+x.condition+'%</b></div><div class="operation-actions"><button class="primary collect-btn" data-collect="'+id+'" '+(!x.ready?'disabled':'')+'>Ophalen</button><button class="secondary service-btn" data-service="'+id+'" '+(x.condition===100||state.tycoon.cash<x.repair?'disabled':'')+'>'+(x.condition===100?'In orde':'Onderhoud '+money(x.repair))+'</button></div></div>';
}
function coasterUpgradeHTML(compact=false){if(!current().builds.some(b=>b.id==='coaster'))return '';let x=Tycoon.stage(state),next=x.next;return '<section class="coaster-upgrade '+(compact?'coaster-mini':'')+'"><div class="coaster-stage-title"><span>ACHTBAAN · FASE '+x.level+' / 5</span><strong>'+esc(x.phase.name)+'</strong></div><div class="coaster-stage-meter">'+Array.from({length:5},(_,i)=>'<i class="'+(i<x.level?'done':'')+'"></i>').join('')+'</div>'+(next?'<p>'+esc(next.name)+' · '+esc(next.desc)+'</p><div class="coaster-requirements"><span class="'+(state.tycoon.cash>=next.cash?'available':'')+'">'+money(next.cash)+'</span><span>'+(x.can?'Genoeg in kas':'Nog '+money(next.cash-state.tycoon.cash))+'</span></div><button class="primary coaster-button" data-coaster-upgrade '+(!x.can?'disabled':'')+'>Achtbaan uitbreiden</button>':'<p>Je achtbaan heeft alle vijf fases bereikt!</p>')+'</section>'}
function processBusinessAction(e){
 let price=Number(e.target.closest('[data-price]')?.dataset.price);
 if([4,6,9].includes(price)&&currentKey==='park'&&parkOpen()){
   state.tycoon.ticketPrice=price;save();renderStats();
   if(tab==='business')showBusiness();else{renderMap();renderBuildingInspector()}
   return true
 }
 let collect=e.target.closest('[data-collect]'),service=e.target.closest('[data-service]'),upgrade=e.target.closest('[data-coaster-upgrade]'),all=e.target.closest('[data-collect-all]'),go=e.target.closest('[data-go-world]');
 if(go){let key=go.dataset.goWorld;if(isAccessible(key,state))startWorld(key,state.worlds[key].missionLevel||state.level);return true}
 const due=tab==='business'&&e.target.closest('[data-service-due]');
 if(!collect&&!service&&!upgrade&&!all&&!due)return false;
 if(!isAccessible(currentKey,state))return false;
 let amount=0,success=false;
 if(due){success=serviceDue();if(success)notify('Onderhoud klaar!')}
 if(collect){amount=Tycoon.collect(state,currentKey,collect.dataset.collect);success=amount>0;if(success)notify('Opbrengst opgehaald! +'+money(amount))}
 if(service){success=Tycoon.repair(state,currentKey,service.dataset.service);if(success)notify('Onderhoud voltooid! Conditie 100%.')}
 if(upgrade&&currentKey==='park'){success=Tycoon.upgrade(state);if(success)notify('Achtbaan uitgebreid: '+Tycoon.stage(state).phase.name+'!')}
 if(all){for(let item of Tycoon.stats(state,currentKey).items)if(item.ready)amount+=Tycoon.collect(state,currentKey,item.id);success=amount>0;if(success)notify('Alle opbrengsten opgehaald! +'+money(amount))}
 if(success){save();if(tab==='business')showBusiness();renderStats();if(tab==='world'){renderMap();if(mapDialogMode==='building')renderBuildingInspector();else if(mapDialogMode==='pavilion')refreshPavilion()}}
 return true;
}
function needsWork(s){return s.items.filter(x=>x.needs)}
function upkeepCost(items){return items.reduce((sum,x)=>sum+x.repair,0)}
function serviceDue(){
 const items=needsWork(Tycoon.stats(state,currentKey));
 if(!items.length||state.tycoon.cash<upkeepCost(items))return false;
 for(const item of items)Tycoon.repair(state,currentKey,item.id);
 return true
}
function operationName(id){
 return id==='pavilion'?'Sterrenpaviljoen':worlds[currentKey].plots.find(p=>p[0]===id)?.[1]||id
}
function nextIncome(stats){
 if(stats.ready)return stats.ready===1?'1 gebouw is klaar':stats.ready+' gebouwen zijn klaar';
 const wait=Math.min(...stats.items.filter(i=>!i.blocked).map(i=>i.remaining));
 if(!Number.isFinite(wait))return currentKey==='park'?WorldArt.parkPlan(current().builds).hint:'Er staan nog geen inkomsten klaar.';
 return 'Volgende opbrengst over '+Math.floor(wait/60)+':'+String(wait%60).padStart(2,'0')
}
function servicePanel(s){
 const due=needsWork(s),cost=upkeepCost(due),enough=state.tycoon.cash>=cost;
 if(!due.length)return '<p class="service-clear">'+rwIcon('sprout')+' Geen onderhoud nodig</p>';
 const names=due.map(x=>operationName(x.id));
 const caption=names.length>2?names.slice(0,2).join(', ')+' en '+(names.length-2)+' meer':names.join(' en ');
 return '<div class="service-alert">'+rwIcon('fix')+'<div><strong>Onderhoud nodig</strong><p>'+esc(caption)+'</p>'+
 (!enough?'<p>Nog '+money(cost-state.tycoon.cash)+' nodig. Je kunt ook per gebouw betalen.</p>':'')+
 '</div><button class="secondary" data-service-due '+(!enough?'disabled':'')+'>'+(due.length===1?'Onderhoud':'Onderhoud alle '+due.length)+' · '+money(cost)+'</button></div>'
}
function incomeRow(x){
 const name=esc(operationName(x.id));
 return '<div class="income-row"><div><strong>'+name+'</strong><span data-op-status="'+x.id+'"></span></div>'+
 '<b>'+money(x.blocked?0:x.revenue)+'</b><button class="primary" data-collect="'+x.id+'" aria-label="Opbrengst van '+name+' ophalen" '+(x.ready?'':'disabled')+'>Ophalen</button>'+
 '<div class="row-service"><span class="'+(x.needs?'needs-service':'')+'">Conditie '+x.condition+'%</span>'+
 (x.condition===100?'':'<button class="secondary" data-service="'+x.id+'" '+(state.tycoon.cash<x.repair?'disabled':'')+' aria-label="Onderhoud '+name+' voor '+money(x.repair)+'">Onderhoud · '+money(x.repair)+'</button>')+'</div></div>'
}
function managementDetails(id,title,info,body){
 return '<details id="'+id+'"><summary><strong>'+title+'</strong><span>'+info+'</span></summary><div class="account-body">'+body+'</div></details>'
}
function showBusiness(){
 const root=el('tabContent'),s=Tycoon.stats(state,currentKey),t=state.tycoon;
 const open=Array.from(document.querySelectorAll('#accounts details[open]')).map(d=>d.id);
 const pane=document.activeElement?.closest?.('#accounts details')?.id;
 const park=currentKey==='park'&&parkOpen(),operating=s.items.filter(i=>currentKey!=='park'||park);
 const list=operating.slice().sort((a,b)=>Number(b.needs)-Number(a.needs)||Number(b.ready)-Number(a.ready)||a.remaining-b.remaining);
 const other=ORDER.filter(k=>k!==currentKey&&isAccessible(k,state));
 const rows=other.map(k=>'<button class="world-link" data-go-world="'+k+'"><strong>'+esc(worlds[k].name)+'</strong><span data-world-payout="'+k+'">'+money(Tycoon.stats(state,k).payout)+'</span></button>').join('');
 const ledger='<p>Verdiend '+money(t.totalEarned)+' · besteed '+money(t.invested)+'</p>'+t.ledger.map(r=>'<div class="ledger-row"><span>'+esc(r.label)+'<small>'+esc(worlds[r.key]?.short||'Bedrijf')+'</small></span><b class="'+(r.amount>0?'cash-in':'cash-out')+'">'+(r.amount>0?'+':'−')+money(Math.abs(r.amount))+'</b></div>').join('');
 root.innerHTML='<div id="accounts"><section class="income-panel"><div class="income-strip">'+rwIcon('cash')+
 '<div><h2>Klaar om op te halen</h2><strong id="incomeReady">'+money(s.payout)+'</strong><p id="businessOperationsSummary">'+esc(nextIncome(s))+'</p></div>'+
 (operating.length?'<button class="primary" data-collect-all '+(!s.ready?'disabled':'')+'>Alles ophalen</button>':'<button class="primary" data-go-world="'+currentKey+'">Naar de kaart</button>')+'</div>'+
 (operating.length?servicePanel(s):'')+'</section>'+
 (operating.length?managementDetails('accountPlaces','Mijn gebouwen',operating.length+(operating.length===1?' gebouw':' gebouwen'),'<p>Er blijft per gebouw één opbrengst voor je klaarstaan.</p>'+list.map(incomeRow).join('')):'')+
 (park?managementDetails('accountPark','Pretpark','Ticket '+money(t.ticketPrice),ticketOptions()+coasterUpgradeHTML()):'')+
 managementDetails('accountLedger','Kasboek',money(t.cash)+' in kas',ledger)+
 (other.length?managementDetails('accountWorlds','Andere werelden','',rows):'')+
 (operating.length?insightHTML(s):'')+'</div>';
 const forecast=document.querySelector('#accounts .forecast');if(forecast)forecast.id='accountForecast';
 for(const id of open){const d=el(id);if(d)d.open=true}
 bindForecast(s);root.onclick=processBusinessAction;
 refreshBusinessUI();
 if(pane)el(pane)?.querySelector('summary')?.focus({preventScroll:true})
}
function refreshBusinessUI(){
 if(typeof view==='undefined'||view!=='game')return;let s=Tycoon.stats(state,currentKey),cash=el('cash');if(cash)cash.textContent=MathGame.fmt(state.tycoon.cash);
 if(tab!=='world'&&tab!=='business')return;
 if(tab==='business'){
  const ready=el('incomeReady'),sum=el('businessOperationsSummary');
  if(ready)ready.textContent=money(s.payout);
  if(sum)sum.textContent=nextIncome(s);
  for(const node of document.querySelectorAll('[data-world-payout]'))node.textContent=money(Tycoon.stats(state,node.dataset.worldPayout).payout)
 }
 if(tab==='world'&&motionPaused&&typeof renderMap==='function'){let key=JSON.stringify(Tycoon.badges(state,currentKey));if(refreshBusinessUI.badgeKey!==key){refreshBusinessUI.badgeKey=key;renderMap()}}
 
 for(let item of s.items){
  let time=Math.floor(item.remaining/60)+':'+String(item.remaining%60).padStart(2,'0');
  for(let node of document.querySelectorAll('[data-op-status="'+item.id+'"]'))node.textContent=item.blocked?(currentKey==='park'?'Bouw eerst de kassa':'Bouw beide liftstations'):item.ready?'Klaar om op te halen':(tab==='business'?'Nog ':item.label+' · ')+time;
  for(let node of document.querySelectorAll('[data-op-meter="'+item.id+'"]'))node.style.width=Math.floor(item.progress*100)+'%';
  for(let node of document.querySelectorAll('[data-collect="'+item.id+'"]'))node.disabled=!item.ready;
 }
 for(let node of document.querySelectorAll('[data-collect-all]'))node.disabled=!s.ready;
}

// Use the same payout and wear functions here and at collection time.
function cycleRevenue(gross,condition){return Math.max(2,Math.round(gross*(.5+.5*condition/100)))}
function afterCollection(id,condition){return id==='pavilion'?100:Math.max(40,condition-18)}
function forecastFor(x,rounds,service){
 let condition=service?100:x.condition,fee=service&&x.condition<100?x.repair:0,roundValues=[];
 for(let i=0;i<rounds;i++){
  roundValues.push(cycleRevenue(x.gross,condition));
  condition=afterCollection(x.id,condition)
 }
 const total=roundValues.reduce((a,b)=>a+b,0);
 return {roundValues,total,fee,net:total-fee}
}
function forecastChart(x,rounds){
 const normal=forecastFor(x,rounds,false),fixed=forecastFor(x,rounds,true),diff=fixed.net-normal.net,peak=Math.max(normal.net,fixed.net);
 function line(label,f){
  return '<div class="forecast-line"><span>'+label+'</span><span class="forecast-track"><i style="width:'+100*f.net/peak+'%"></i></span><b>'+money(f.net)+'</b></div>'
 }
 const point=diff===0?'Beide keuzes leveren evenveel op.':(diff>0?'Met onderhoud houd je ':'Zonder onderhoud houd je ')+money(Math.abs(diff))+' meer over.';
 const calc=f=>f.roundValues.join(' + ')+(f.fee?' − '+f.fee:'')+' = '+f.net+' euro';
 return '<div class="forecast-bars">'+line('Zo doorgaan',normal)+(fixed.fee?line('Nu onderhouden',fixed):'')+'</div><p><strong>'+(fixed.fee?point:x.id==='pavilion'?'Je paviljoen blijft altijd in topvorm.':'Dit gebouw is al in topvorm.')+'</strong></p><p>Je haalt '+rounds+' keer op. '+(x.id==='pavilion'?'Elke ronde is evenveel waard.':'Na het ophalen daalt de conditie met 18 procentpunten tot minimaal 40%. Daardoor krijg je per ronde minder.')+'</p><p class="forecast-math">Zonder onderhoud &nbsp; '+calc(normal)+'</p>'+(fixed.fee?'<p class="forecast-math">Met onderhoud &nbsp; '+calc(fixed)+'</p><p>Netto is wat je overhoudt. Trek de eenmalige kosten van '+money(fixed.fee)+' af van de '+money(fixed.total)+' die je ophaalt.'+(state.tycoon.cash<fixed.fee?' Je hebt nog '+money(fixed.fee-state.tycoon.cash)+' extra nodig om het onderhoud te betalen.':'')+'</p>':'')
}
function insightHTML(stats){
 const live=stats.items.filter(i=>!i.blocked).sort((a,b)=>a.condition-b.condition);
 if(!live.length)return '<p class="tycoon-note">'+(currentKey==='park'?'Zodra je park open is, kun je hier uitrekenen wat je overhoudt aan bezoekers.':'Met je eerste werkende gebouw kun je hier opbrengsten en kosten vergelijken.')+'</p>';
 return '<details class="forecast panel"><summary>Wanneer loont onderhoud?</summary><p>Probeer het uit met je eigen gebouwen. Je geeft hier geen geld uit. We houden de prijzen en het aantal bezoekers gelijk.</p><div class="forecast-filters"><label>Gebouw<select id="forecastBuilding">'+live.map(x=>'<option value="'+x.id+'">'+esc(worlds[currentKey].plots.find(p=>p[0]===x.id)?.[1]||x.label)+' · '+x.condition+'%</option>').join('')+'</select></label><label>Hoe vaak ophalen?<select id="forecastRounds">'+[1,3,5].map(n=>'<option value="'+n+'" '+(n===3?'selected':'')+'>'+n+' keer</option>').join('')+'</select></label></div><div id="forecastOutput" aria-live="polite">'+forecastChart(live[0],3)+'</div></details>'
}
function bindForecast(s){
 const picker=el('forecastBuilding'),rounds=el('forecastRounds');
 if(!picker||!rounds)return;
 function update(){
  const item=s.items.find(x=>x.id===picker.value&&!x.blocked);
  if(item)el('forecastOutput').innerHTML=forecastChart(item,Number(rounds.value))
 }
 picker.onchange=rounds.onchange=update
}

// Only v22 saves contain these fields. The next save keeps the cash balance
// and omits the retired purchases, so a later load cannot refund them again.
function refundRetiredPurchases(wallet,old){
 if(!old?.projects&&!old?.districts)return;
 const cost={homes:0,mall:110,rail:230,port:370,stadium:480,sky:680,beacon:270,air:910};
 const bought=new Set(Array.isArray(old.districts)?old.districts:[]);
 let refund=Object.entries(cost).reduce((n,[id,price])=>n+(bought.has(id)?price:0),0);
 for(const [key,totals] of Object.entries({farm:[0,120,420,1040],ski:[0,200,740,1660],hotel:[0,240,880,1980],park:[0,160,640,1620]})){
  const stage=old.projects?.[key];
  if(Number.isInteger(stage))refund+=totals[stage]||0
 }
 wallet.ledger=wallet.ledger.filter(r=>r.key!=='city'&&!/^(Zuivelfabriek|Sterrenpas|Pareleiland|Sterrenkasteel) · /.test(r.label));
 if(!refund)return;
 wallet.cash+=refund;
 wallet.invested=Math.max(0,wallet.invested-refund);
 wallet.ledger.unshift({label:'Terugbetaling verwijderde uitbreidingen',key:'refund',amount:refund});
 wallet.ledger.length=Math.min(12,wallet.ledger.length)
}
