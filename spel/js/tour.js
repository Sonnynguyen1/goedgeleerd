// The tour has its own demonstration map. Only finishing the first visit opens a real world.
const gameTour=(()=>{
 let step=0,replay=false,level=8,demoBuilt=false,rideBuilt=false;
 const dialog=()=>el('startTour');
 function pages(){
  const price=(key,id)=>worlds[key].plots.find(p=>p[0]===id)[2];
  const field=price('farm','field'),ride=price('park','coaster');
  const group=MathGame.levels.find(l=>l.id===level).label;
  const example=(icon,headline,text)=>'<div class="tour-example">'+rwIcon(icon)+'<div><strong>'+headline+'</strong><span>'+text+'</span></div></div>';
  const practice=(done,title,description,button)=>'<div class="tour-demo"><b>Oefenen zonder spelgeld</b><div role="status">'+(done?description:title)+'</div><button type="button" class="secondary" data-tour="practice">'+(done?'Nog een keer':button)+'</button></div>';
  return [
   {key:'farm',icon:'sprout',tag:'RekenWereld',title:'Bouw je eigen wereld',text:'Je begint met een schuur. Met goede antwoorden verdien je geld voor akkers, dieren en gebouwen. Later kun je zelfs een pretpark runnen.',
    box:replay?example('world','Even opfrissen','Je kunt alles uitproberen. Je spel blijft zoals het is.'):'<label class="tour-level">In welke groep zit je?<select id="tourLevel">'+MathGame.levels.map(l=>'<option value="'+l.id+'" '+(l.id===level?'selected':'')+'>'+esc(l.label)+'</option>').join('')+'</select></label>',caption:'Zo kan jouw boerderij eruitzien'},
   {key:'farm',icon:'pencil',tag:'Sommen',title:'Eerst even oefenen',text:'Open <b>Sommen</b> en kies <b>Getallen, plus &amp; min</b>. Lees de uitleg en maak de voorbeeldsom. Daarna beginnen de 25 sommen waarmee je verdient.',
    box:example('bulb','Drie keer fout?','Je krijgt uitleg en verdient dan niets. Aan het eind probeer je die som opnieuw. Met 25 goede antwoorden speel je Vermenigvuldigen vrij.'),caption:'Je begint met één schuur'},
   {key:'farm',icon:'coin',tag:'Munten',title:'Spaar voor je akker',text:'Je begint met <b>20 munten</b>. Elke goede som op de boerderij levert je op dit niveau minstens <b>'+rewardFor('farm',level)+' munten</b> op. Tik op <b>Bouwen</b> of op een plusje om ze uit te geven. Munten horen bij één wereld.',
    box:practice(demoBuilt,'Stel dat je '+field+' munten hebt. Probeer het maar!','Je akker staat er! '+field+' − '+field+' = 0 munten over.','Bouw de akker · '+field+' munten'),caption:demoBuilt?'Je eerste akker':'Je hebt nog '+(field-20)+' munten nodig'},
   {key:'farm',icon:'star',tag:'Bouwsterren',title:'Maak gebouwen beter',text:'Bij elke <b>5 goede sommen</b> binnen één onderwerp krijg je een bouwster. Bij 25 krijg je er nog 2 extra. Je gebruikt ze in dezelfde wereld.',
    box:example('star','10 goed = 2 bouwsterren','Tik op een gebouw. Met 2 sterren ga je naar niveau 2, met nog 4 naar niveau 3. Liever bloemen of lampjes? Kijk bij Versier.'),caption:'Een groter erf met versieringen'},
   {key:'hotel',icon:'cash',tag:'Bedrijfsgeld',title:'Eén kas voor alle werelden',text:'Je begint met <b>€ 45</b>. Elke goede som van de 25 levert ook <b>€ 3</b> op. Voor een goede som in de dagopdracht krijg je <b>€ 1</b>. Die euro’s komen vanzelf in je kas.',
    box:example('cash','Haal je opbrengst op','Kijk bij Beheer of tik op een gebouw dat klaar is. Haal de opbrengst op. Met bedrijfsgeld betaal je onderhoud en bouw je in WonderPark.'),caption:'Ook het hotel verdient voor je park'},
   {key:'park',icon:'world',tag:'WonderPark',title:'Open je pretpark',text:'WonderPark is vanaf het begin open. Bouw eerst de <b>gratis poort</b> en daarna de <b>gratis ticketkassa</b>. Voor attracties en verbeteringen gebruik je bedrijfsgeld. In het park maak je geen sommen.',
    box:practice(rideBuilt,'Met je startbedrag van € 45 kun je al een achtbaan kopen.','De achtbaan rijdt! € 45 − € '+ride+' = € '+(45-ride)+' over.','Bouw de achtbaan · € '+ride),caption:rideBuilt?'Je eerste rit':'Poort en kassa staan klaar'},
   {key:'ski',icon:'flame',tag:'Op avontuur',title:'Op naar de sneeuw!',text:'Bouw alles op de boerderij en maak alle sommen goed, ook de herkansingen. Dan gaat het skigebied open. Daarna wacht het hotel.',
    box:example('flame','20 goed op één dag','De 15 sommen van de dagopdracht tellen mee. Haal 3 dagen achter elkaar je doel en verdien het Sterrenpaviljoen. Dat levert bedrijfsgeld op!'),caption:replay?'Je voortgang blijft bewaard':group+' · Klaar voor de boerderij'}
  ]
 }
 function draw(){
  if(!dialog().open)return;
  const canvas=el('tourMap');if(!canvas?.dataset?.world)return;
  const key=canvas.dataset.world;
  let ids=worlds[key].plots.map(p=>p[0]);
  if(step===1||step===2)ids=step===2&&demoBuilt?['barn','field']:['barn'];
  if(key==='park')ids=rideBuilt?['parkGate','ticketBooth','coaster']:['parkGate','ticketBooth'];
  const builds=ids.map(id=>({id,plot:WorldArt.fixedPlot(key,id)}));
  Valley.welcome(key);
  if(Valley.cover(key,canvas))return;
  if(key==='park'&&Valley.previewWorld(key,canvas,builds,{coasterLevel:1,ticketPrice:6},motionTime))return;
  if(key==='ski'){
   if(Valley.previewWorld(key,canvas,builds,{upgrades:{slope:3}},motionTime))return
  }
  if(key==='farm'&&Valley.preview(canvas,builds,{upgrades:step===3?{barn:2,field:2}:{},decor:step===3?['flowers','lanterns']:[]},motionTime))return;
  WorldArt.drawMap(canvas,key,builds,null,false,motionTime,{home:true,showLots:false,upgrades:step===3?{barn:2,field:2}:{},decor:step===3?['flowers','lanterns']:[],growth:{field:1,corn:1,flowerfield:1},coasterLevel:1,ticketPrice:6})
 }
 function render(practice=false){
  const all=pages(),p=all[step],last=step===all.length-1,d=dialog();
  const scroll=practice?d.querySelector('.tour-scroll').scrollTop:0;
  const zoom=step===1?'barn':step===2?'field':step===5?(rideBuilt?'ride':'gate'):'';
  d.innerHTML='<header class="tour-header"><strong>'+rwIcon('world')+' RekenWereld</strong><button type="button" data-tour="skip">'+(replay?'Sluiten':'Overslaan')+'</button></header>'+
   '<div class="tour-scroll"><div class="tour-layout"><figure class="tour-scene tour-'+p.key+'"><div class="tour-art tour-zoom-'+zoom+'"><canvas id="tourMap" width="1200" height="760" data-world="'+p.key+'" aria-hidden="true"></canvas></div><figcaption>'+p.caption+'</figcaption></figure>'+
   '<section class="tour-copy"><div class="tour-tag">'+rwIcon(p.icon)+p.tag+'</div><h2 id="tourHeading" tabindex="-1">'+p.title+'</h2><p>'+p.text+'</p>'+p.box+'</section></div></div>'+
   '<footer class="tour-footer"><div class="tour-meter"><span>Stap '+(step+1)+' van '+all.length+'</span><div aria-hidden="true">'+all.map((_,i)=>'<i class="'+(i<=step?'filled':'')+'"></i>').join('')+'</div></div><div class="tour-nav">'+(step?'<button class="secondary" type="button" data-tour="back">Terug</button>':'')+'<button class="primary" type="button" data-tour="next">'+(last?(replay?'Terug naar spel':'Start mijn boerderij'):'Volgende')+'</button></div></footer>';
  if(!d.open)d.showModal();
  draw();
  if(practice){
   d.querySelector('.tour-scroll').scrollTop=scroll;
   d.querySelector('[data-tour="practice"]').focus({preventScroll:true})
  }
  else el('tourHeading').focus({preventScroll:true})
 }
 function open(again=false){
  if(dialog().open)return;
  replay=again;step=0;demoBuilt=false;rideBuilt=false;level=state.level;render()
 }
 function finish(skip){
  dialog().close();
  if(replay){el('helpBtn').focus({preventScroll:true});return}
  state.welcomed=true;state.level=level;
  if(skip){save();lobby()}else startWorld('farm',level)
 }
 function action(name){
  if(!dialog().open)return;
  if(step===0&&!replay&&validLevel(+el('tourLevel').value))level=+el('tourLevel').value;
  if(name==='skip')return finish(true);
  if(name==='next'&&step===pages().length-1)return finish(false);
  if(name==='next')step++;
  else if(name==='back'&&step>0)step--;
  else if(name==='practice'&&step===2)demoBuilt=!demoBuilt;
  else if(name==='practice'&&step===5)rideBuilt=!rideBuilt;
  else return;
  render(name==='practice')
 }
 function bind(){
  const d=dialog();
  d.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(b)action(b.dataset.tour)});
  d.addEventListener('cancel',e=>{e.preventDefault();action('skip')});
  el('repeatTour').addEventListener('click',()=>{el('helpDialog').close();open(true)})
 }
 return {open,draw,bind,action}
})();
