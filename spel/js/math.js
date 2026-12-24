/* Original practice questions; all quantities are produced from the same
   operands as their answers and explanations. */
const MathGame = (() => {
const levels=[
{id:4,label:'Groep 4',desc:'Tot 100 · tafels',reward:10},
{id:5,label:'Groep 5',desc:'Tot 1.000 · tafels',reward:12},
{id:6,label:'Groep 6',desc:'Grotere getallen',reward:15},
{id:7,label:'Groep 7',desc:'Breuken · maten',reward:18},
{id:8,label:'Groep 8',desc:'1F / richting 1S',reward:20},
{id:9,label:'Extra uitdaging',desc:'Meer denkstappen',reward:25}
];
const topics=[
['getallen','Getallen, plus & min',4],['keer','Vermenigvuldigen',4],['delen','Delen',4],['breuken','Breuken',6],['procent','Procenten',7],['komma','Kommagetallen',6],['ratio','Verhoudingen & schaal',6],['geld','Geldrekenen',4],['meten','Meten & maten',4],['tijd','Tijd & snelheid',4],['meetkunde','Meetkunde',5],['data','Tabellen & grafieken',5],['verhaal','Verhaalsommen',4]
];
const names=['Noor','Sam','Mila','Amir','Lina','Jesse','Saar','Daan','Ilias','Yara'];
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[r(0,a.length-1)];
const fmt=n=>Number(n.toFixed(8)).toLocaleString('nl-NL',{maximumFractionDigits:8}).replace('-','−');
const eur=n=>n.toLocaleString('nl-NL',{style:'currency',currency:'EUR'});
const range=n=>Array.from({length:n},(_,i)=>i);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(a,b)=>{let g=gcd(a,b);a/=g;b/=g;return b===1?String(a):a>b?Math.floor(a/b)+' '+a%b+'/'+b:a+'/'+b};
const hhmm=m=>String(Math.floor(((m%1440)+1440)%1440/60)).padStart(2,'0')+':'+String(((m%60)+60)%60).padStart(2,'0');
const q=(text,answer,hint,explanation,options={})=>({text,answer,hint,explanation,display:fmt(answer),word:false,unit:'',...options});
const word=(text,answer,hint,explanation,options={})=>q(text,answer,hint,explanation,{word:true,...options});
function available(level){return topics.filter(t=>t[2]<=level)}
function generate(level,topic='mix',previous=''){
 let selected=topic==='mix'?pick(available(level))[0]:topic;
 if(!available(level).some(t=>t[0]===selected))selected=pick(available(level))[0];
 let question=produce(level,selected);
 for(let i=0;i<5&&question.text===previous;i++)question=produce(level,selected);
 return {...question,topic:selected,label:topics.find(t=>t[0]===selected)[1]}
}
function produce(l,t){
 let a,b,c,d,op,v,n=pick(names),s=l>=8;
 switch(t){
 case 'getallen':{
   if(l>=7&&r(1,4)===1){const p=pick([10,100,1000,10000]),val=r(11,999)*p+r(p/10,p-1),ans=Math.round(val/p)*p;return word('Rond '+fmt(val)+' af op '+fmt(p)+'-tallen.',ans,'Kijk naar het eerste cijfer dat wegvalt. Vanaf 5 rond je omhoog.',fmt(val)+' ligt het dichtst bij '+fmt(ans)+'.')}
   if(s&&r(1,4)===1){a=r(2,15);b=r(3,22);return word('Het is −'+a+' °C. Het wordt '+b+' graden warmer. Hoe warm is het nu?',b-a,'Ga op de getallenlijn eerst naar 0, daarna verder omhoog.', '−'+a+' + '+b+' = '+fmt(b-a)+' °C.',{unit:'°C'})}
   const max=l===4?89:l===5?890:l===6?8900:l===7?28000:95000;a=r(12,max-8);b=r(8,Math.min(max-a,Math.max(9,Math.floor(max*.55))));
   if(r(0,1)){if(a<b)[a,b]=[b,a];return q(fmt(a)+' − '+fmt(b)+' = ?',a-b,'Splits het tweede getal of tel vanaf dat getal omhoog.',fmt(a)+' − '+fmt(b)+' = '+fmt(a-b)+'.')}
   return q(fmt(a)+' + '+fmt(b)+' = ?',a+b,'Tel honderdtallen, tientallen en eenheden bij elkaar op.',fmt(a)+' + '+fmt(b)+' = '+fmt(a+b)+'.')
 }
 case 'keer':{
   a=r(2,l===4?5:l===5?10:l===6?40:l>=9?350:150);b=r(2,l<=5?10:l===6?12:l===7?20:l===8?35:60);
   if(l>=7&&r(0,3)===0)b=pick([25,50,99,125]);
   let ten=Math.floor(b/10)*10,one=b%10;
   return q(fmt(a)+' × '+fmt(b)+' = ?',a*b,'Splits een factor in handige stukjes. Gebruik de tafels.',ten?fmt(a)+' × '+ten+' = '+fmt(a*ten)+' en '+fmt(a)+' × '+one+' = '+fmt(a*one)+'. Samen '+fmt(a*b)+'.':b+' × '+a+' = '+fmt(a*b)+'.')
 }
 case 'delen':{
   b=r(2,l===4?5:l<=6?12:l===7?16:25);c=r(2,l<=5?10:l===6?45:l===7?100:l===8?280:600);a=b*c;
   if(l>=6&&r(1,4)===1){let rest=r(1,b-1);return word('Er zijn '+fmt(a+rest)+' bezoekers. In een bus passen '+b+' mensen. Hoeveel bussen zijn minimaal nodig?',c+1,'Deel het aantal bezoekers door het aantal plaatsen. Denk na over de overgebleven mensen.',fmt(a+rest)+' : '+b+' = '+c+' rest '+rest+'. Voor de rest is nog een bus nodig: '+(c+1)+'.')}
   return q(fmt(a)+' : '+b+' = ?',c,'Denk aan de omgekeerde keersom: welk getal × '+b+' geeft '+fmt(a)+'?',fmt(c)+' × '+b+' = '+fmt(a)+', dus '+fmt(a)+' : '+b+' = '+fmt(c)+'.')
 }
 case 'breuken':{
   if(l>=8&&r(1,3)===1){let den=pick([4,6,8,10,12]),d1=r(1,den-1),d2=r(1,den-1);let den2=l>=9?pick([3,5,7]):den;let numer=d1*den2+d2*den;let denom=den*den2;
    return q(d1+'/'+den+' + '+d2+'/'+den2+' = ?',numer/denom,'Maak de noemers gelijk voordat je de tellers optelt.',d1+'/'+den+' + '+d2+'/'+den2+' = '+numer+'/'+denom+' = '+frac(numer,denom)+'.',{display:frac(numer,denom),unit:'breuk of kommagetal'})}
   d=pick(l===6?[2,3,4,5]:[3,4,5,6,8,10,12]);a=r(1,d-1);b=r(3,l>=8?48:18)*d;
   return word('Wat is '+a+'/'+d+' van '+fmt(b)+'?',b/d*a,'Deel eerst door '+d+' en vermenigvuldig daarna met '+a+'.',fmt(b)+' : '+d+' = '+fmt(b/d)+'; × '+a+' = '+fmt(b/d*a)+'.')
 }
 case 'procent':{
   a=pick(l===7?[10,20,25,50,75]:[5,10,15,20,25,30,35,40,60,75,80]);b=r(3,l>=9?80:30)*20;v=a*b/100;
   if(l>=8&&r(1,3)===1){return word('Een jas kost '+eur(b)+'. Je krijgt '+a+'% korting. Wat betaal je?',b-v,'Bereken eerst de korting en trek die af van de oude prijs.',a+'% van '+eur(b)+' = '+eur(v)+'. '+eur(b)+' − '+eur(v)+' = '+eur(b-v)+'.',{unit:'euro',display:eur(b-v)})}
   return word('Hoeveel is '+a+'% van '+fmt(b)+'?',v,'Bereken 1% door het geheel door 100 te delen; vermenigvuldig daarna met het percentage.',fmt(b)+' : 100 × '+a+' = '+fmt(v)+'.')
 }
 case 'komma':{
   a=r(12,l>=8?2400:500)/100;b=r(12,l>=8?1500:250)/100;
   if(l>=8&&r(1,3)===1){c=pick([10,100,1000]);return q(fmt(a)+' × '+fmt(c)+' = ?',a*c,'Vermenigvuldigen met 10, 100 of 1.000 maakt de waarde groter.',fmt(a)+' × '+fmt(c)+' = '+fmt(a*c)+'.')}
   op=pick(['+','−']);if(op==='−'&&a<b)[a,b]=[b,a];v=op==='+'?a+b:a-b;
   return q(fmt(a)+' '+op+' '+fmt(b)+' = ?',v,'Zet de komma’s onder elkaar. Vul zo nodig een nul achteraan in.',fmt(a)+' '+op+' '+fmt(b)+' = '+fmt(v)+'.')
 }
 case 'ratio':{
   if(s&&r(1,3)===1){a=pick([25000,50000,100000,200000]);b=r(2,16);return word('Op een kaart met schaal 1 : '+fmt(a)+' meet een route '+b+' cm. Hoeveel kilometer is dat echt?',a*b/100000,'Bereken eerst de werkelijke afstand in centimeters. 1 km = 100.000 cm.',b+' × '+fmt(a)+' = '+fmt(a*b)+' cm = '+fmt(a*b/100000)+' km.',{unit:'km'})}
   a=r(2,6);b=pick([50,75,100,120,125,150,175]);c=r(a+1,l>=8?15:10);return word('Voor '+a+' personen heb je '+fmt(a*b)+' g rijst nodig. Hoeveel gram voor '+c+' personen?',c*b,'Reken eerst uit hoeveel rijst één persoon nodig heeft.',fmt(a*b)+' : '+a+' = '+b+' g per persoon; × '+c+' = '+fmt(c*b)+' g.',{unit:'gram'})
 }
 case 'geld':{
   a=r(2,l<=5?6:14);b=l===4?r(1,7):l===5?r(2,15)*.5:r(5,45)*.25;v=a*b;
   if(l>=6&&r(0,1)){c=Math.ceil(v/10)*10+10;return word(n+' koopt '+a+' schriften van '+eur(b)+' per stuk en betaalt met '+eur(c)+'. Hoeveel wisselgeld?',c-v,'Bereken eerst de totale kosten, trek die daarna af van het betaalde bedrag.',a+' × '+eur(b)+' = '+eur(v)+'. '+eur(c)+' − '+eur(v)+' = '+eur(c-v)+'.',{unit:'euro',display:eur(c-v)})}
   return word(n+' koopt '+a+' broodjes van '+eur(b)+' per stuk. Wat kost dat samen?',v,'Vermenigvuldig het aantal broodjes met de prijs per broodje.',a+' × '+eur(b)+' = '+eur(v)+'.',{unit:'euro',display:eur(v)})
 }
 case 'meten':{
   let options=l<=5?[[100,'m','cm'],[1000,'kg','g'],[1000,'l','ml']]:[[1000,'km','m'],[100,'m','cm'],[1000,'kg','g'],[1000,'l','ml'],[10,'cm','mm']];
   if(s)options.push([10000,'m²','cm²'],[1000,'m³','l'],[1000,'g','mg']);
   [b,c,d]=pick(options);a=l<=5?r(1,10):r(2,80)/10;
   if(l>=7&&r(0,1)){a=r(2,35)*b/10;return q(fmt(a)+' '+d+' = ? '+c,a/b,'1 '+c+' = '+fmt(b)+' '+d+'. Deel door '+fmt(b)+'.',fmt(a)+' : '+fmt(b)+' = '+fmt(a/b)+' '+c+'.',{unit:c})}
   return q(fmt(a)+' '+c+' = ? '+d,a*b,'1 '+c+' = '+fmt(b)+' '+d+'. Vermenigvuldig met '+fmt(b)+'.',fmt(a)+' × '+fmt(b)+' = '+fmt(a*b)+' '+d+'.',{unit:d})
 }
 case 'tijd':{
   if(s&&r(1,3)===1){a=r(8,30)*2;b=pick([15,30,45,60,75,90,120]);v=a*b/60;return word('Je fietst '+a+' km/u gedurende '+b+' minuten. Hoeveel kilometer fiets je?',v,'Zet de minuten om naar uren. Afstand = snelheid × tijd.',a+' × ('+b+' : 60) = '+fmt(v)+' km.',{unit:'km'})}
   a=r(8,18)*60+pick([0,5,10,15,20,25,30,35,40,45,50,55]);b=pick(l<=5?[15,20,30,45,60]:[35,45,50,65,75,95,115,130]);v=(a+b)%1440;
   return word('Het is '+hhmm(a)+'. Over '+b+' minuten begint de film. Hoe laat is dat?',v,'Tel eerst door tot het volgende hele uur. Tel de minuten die nog over zijn erbij.',hhmm(a)+' + '+b+' minuten = '+hhmm(v)+'.',{mode:'time',display:hhmm(v),unit:'uu:mm'})
 }
 case 'meetkunde':{
   a=r(3,l<=6?12:24);b=r(2,l<=6?9:18);
   if(s&&r(1,3)===1){c=r(2,10);return word('Een doos is '+a+' cm lang, '+b+' cm breed en '+c+' cm hoog. Bereken de inhoud.',a*b*c,'Inhoud van een balk = lengte × breedte × hoogte.',a+' × '+b+' × '+c+' = '+fmt(a*b*c)+' cm³.',{unit:'cm³'})}
   if(r(0,1))return word('Een rechthoek is '+a+' m lang en '+b+' m breed. Wat is de omtrek?',2*(a+b),'Tel alle vier zijden bij elkaar op. De overstaande zijden zijn even lang.',a+' + '+b+' + '+a+' + '+b+' = '+2*(a+b)+' m.',{unit:'m'})
   return word('Een rechthoekige tuin is '+a+' m lang en '+b+' m breed. Wat is de oppervlakte?',a*b,'Oppervlakte rechthoek = lengte × breedte.',a+' × '+b+' = '+a*b+' m².',{unit:'m²'})
 }
 case 'data':{
   const values=range(4).map(()=>r(2,l<=6?12:30)*2),sum=values.reduce((x,y)=>x+y,0);const visual={labels:['ma','di','wo','do'],values,title:'Verkochte kaartjes'};
   if(l>=7&&r(1,2)===1){const change=(4-sum%4)%4;values[3]+=change;const total=sum+change;return word('Hoeveel kaartjes zijn er gemiddeld per dag verkocht?',total/4,'Tel de vier aantallen op en deel het totaal door 4.',values.join(' + ')+' = '+total+'. '+total+' : 4 = '+fmt(total/4)+'.',{visual,unit:'kaartjes'})}
   if(r(0,1))return word('Hoeveel kaartjes zijn er in totaal verkocht?',sum,'Tel de aantallen van elke dag bij elkaar op.',values.join(' + ')+' = '+sum+'.',{visual,unit:'kaartjes'})
   let ix=r(0,3);return word('Hoeveel kaartjes zijn er op '+['maandag','dinsdag','woensdag','donderdag'][ix]+' verkocht?',values[ix],'Zoek de gevraagde dag en lees het aantal af.', 'Op '+['maandag','dinsdag','woensdag','donderdag'][ix]+' zijn '+values[ix]+' kaartjes verkocht.',{visual,unit:'kaartjes'})
 }
 case 'verhaal':{
   a=r(2,l<=5?8:24);b=r(3,l<=5?10:48);c=r(1,Math.min(a*b-1,l<=5?12:95));return word('Er zijn '+a+' dozen met elk '+b+' appels. '+n+' geeft '+c+' appels weg. Hoeveel appels blijven er over?',a*b-c,'Bereken eerst hoeveel appels er in alle dozen samen zitten. Trek daarna de weggegeven appels af.',a+' × '+b+' = '+fmt(a*b)+'. '+fmt(a*b)+' − '+c+' = '+fmt(a*b-c)+'.',{unit:'appels'})
 }
 default:return produce(l,'getallen');
 }
}
function generateWorld(level,topic,key,previous='',force=false){
 const sets={farm:{people:'bezoekers',stock:'eieren',place:'boerderijwinkel',item:'eierdoos',plural:'eierdozen',vehicle:'kruiwagen',group:'manden',area:'akker',route:'wandelpad',mass:'dierenvoer',drink:'melk',activity:'de voerronde',caption:'Geoogste manden',measure:'manden'},ski:{people:'skiërs',stock:'skipassen',place:'skiverhuur',item:'skipas',plural:'skipassen',vehicle:'gondel',group:'groepen',area:'snowpark',route:'skipiste',mass:'cacaopoeder',drink:'chocolademelk',activity:'de eerste skiles',caption:'Verkochte skipassen',measure:'skipassen'},hotel:{people:'gasten',stock:'handdoeken',place:'hotelrestaurant',item:'ontbijt',plural:'ontbijten',vehicle:'bus',group:'kamers',area:'hoteltuin',route:'boulevard',mass:'brood',drink:'sap',activity:'het ontbijt',caption:'Aangekomen gasten',measure:'gasten'},park:{people:'parkbezoekers',stock:'toegangskaartjes',place:'de parkkassa',item:'kaartje',plural:'kaartjes',vehicle:'trein',group:'rijen',area:'attractieplein',route:'achtbaan',mass:'popcorn',drink:'limonade',activity:'de achtbaanrit',caption:'Verkochte kaartjes',measure:'kaartjes'}};
 const w=sets[key];if(!w)return generate(level,topic,previous);const allowed=available(level);if(!allowed.some(t=>t[0]===topic))topic=pick(allowed)[0];
 if(!force&&topic!=='verhaal'&&r(1,10)>4)return generate(level,topic,previous);
 function build(){let a,b,c,d,ans,max=level===4?30:level===5?100:level===6?250:level===7?500:1000;switch(topic){
 case 'getallen':a=r(10,max);b=r(5,Math.min(a,level===4?30:max));if(r(0,1))return word('Bij '+w.place+' zijn er '+fmt(a)+' '+w.stock+' op voorraad. Er komen '+fmt(b)+' bij. Hoeveel zijn er nu?',a+b,'Tel de twee voorraden op.',fmt(a)+' + '+fmt(b)+' = '+fmt(a+b)+'.');return word('Er waren '+fmt(a)+' '+w.people+'. '+fmt(b)+' vertrekken. Hoeveel blijven er over?',a-b,'Trek het aantal dat vertrekt af.',fmt(a)+' − '+fmt(b)+' = '+fmt(a-b)+'.');
 case 'keer': a=r(2,level<=5?10:level<=7?20:35);b=r(2,level<=5?10:level<=7?25:120);return word(key==='farm'?'Op je boerderij staan '+a+' kisten met elk '+b+' appels. Hoeveel appels zijn dat?':key==='ski'?'Er komen '+a+' skigroepen met elk '+b+' skiërs. Hoeveel skiërs komen er?':key==='park'?'De achtbaan heeft '+a+' treinen met elk '+b+' zitplaatsen. Hoeveel zitplaatsen zijn dat?':'Je bestelt '+a+' dozen met elk '+b+' handdoeken. Hoeveel handdoeken zijn dat?',a*b,'Vermenigvuldig het aantal groepen met het aantal in één groep.',a+' × '+b+' = '+fmt(a*b)+'.');
 case 'delen':a=r(2,level<=5?10:20);b=r(2,level<=5?10:level<=7?30:100);return word('Er zijn '+fmt(a*b)+' '+w.people+'. Verdeel ze over '+a+' even grote groepen. Hoeveel zitten er in elke groep?',b,'Deel het totaal door het aantal groepen.',fmt(a*b)+' : '+a+' = '+b+'.');
 case 'breuken':d=pick(level===6?[2,3,4,5]:[3,4,5,6,8,10,12]);a=r(1,d-1);b=r(3,level>=8?48:18);return word('Er zijn '+fmt(d*b)+' '+w.people+'. '+a+'/'+d+' daarvan zijn kinderen. Hoeveel kinderen zijn het?',a*b,'Deel door de noemer en vermenigvuldig met de teller.',fmt(d*b)+' : '+d+' = '+b+'; '+b+' × '+a+' = '+fmt(a*b)+'.');
 case 'procent':a=pick([10,20,25,50,75,...(level>=8?[5,15,30,40]:[])]);b=r(3,30)*20;ans=b*a/100;return word('Een bestelling bij '+w.place+' kost '+eur(b)+'. Je krijgt '+a+'% korting. Wat betaal je?',b-ans,'Bereken de korting en trek die af van de prijs.',a+'% van '+eur(b)+' = '+eur(ans)+'. '+eur(b)+' − '+eur(ans)+' = '+eur(b-ans)+'.',{unit:'euro',display:eur(b-ans)});
 case 'komma':a=r(10,level>=8?1800:500)/100;b=r(10,level>=8?1500:250)/100;return word('In twee kannen zit '+fmt(a)+' l en '+fmt(b)+' l '+w.drink+'. Hoeveel liter is dat samen?',a+b,'Zet de komma’s onder elkaar.',fmt(a)+' + '+fmt(b)+' = '+fmt(a+b)+' l.',{unit:'l'});
 case 'ratio':a=r(2,6);b=pick([50,75,100,125,150,175]);c=r(a+1,level>=8?15:10);return word('Voor '+a+' porties gebruik je '+fmt(a*b)+' gram '+w.mass+'. Hoeveel gram voor '+c+' porties?',c*b,'Reken eerst uit hoeveel één portie nodig heeft.',fmt(a*b)+' : '+a+' = '+b+' gram. '+b+' × '+c+' = '+fmt(c*b)+' gram.',{unit:'gram'});
 case 'geld':a=r(2,level<=5?6:14);b=level===4?r(1,7):r(4,40)*.25;ans=a*b;return word('Bij '+w.place+' koopt iemand '+a+' '+w.plural+' voor '+eur(b)+' per stuk. Wat kost dat samen?',ans,'Vermenigvuldig het aantal met de prijs per stuk.',a+' × '+eur(b)+' = '+eur(ans)+'.',{unit:'euro',display:eur(ans)});
 case 'meten':a=level<=5?r(1,10):r(2,80)/10;return word('Je hebt '+fmt(a)+' liter '+w.drink+'. Hoeveel milliliter is dat?',a*1000,'Eén liter is 1.000 milliliter.',fmt(a)+' × 1.000 = '+fmt(a*1000)+' ml.',{unit:'ml'});
 case 'tijd':a=r(8,15)*60+pick([0,5,10,15,20,25,30,35,40,45,50,55]);b=pick(level<=5?[15,20,30,45,60]:[35,45,50,65,75,95,115,130]);ans=(a+b)%1440;return word('Het is '+hhmm(a)+'. Over '+b+' minuten begint '+w.activity+'. Hoe laat is dat?',ans,'Tel de minuten op bij de begintijd.',hhmm(a)+' + '+b+' minuten = '+hhmm(ans)+'.',{mode:'time',display:hhmm(ans),unit:'uu:mm'});
 case 'meetkunde':a=r(3,level<=6?12:24);b=r(2,level<=6?9:18);return word('Je maakt een rechthoekig terrein voor je '+w.area+' van '+a+' m lang en '+b+' m breed. Hoe groot is de oppervlakte?',a*b,'Lengte × breedte.',a+' × '+b+' = '+a*b+' m².',{unit:'m²'});
 case 'data':{const values=range(4).map(()=>r(2,level<=6?12:30)*2);const sum=values.reduce((x,y)=>x+y,0);return word('Hoeveel '+w.measure+' waren er in totaal deze vier dagen?',sum,'Tel de vier aantallen bij elkaar op.',values.join(' + ')+' = '+sum+'.',{visual:{labels:['ma','di','wo','do'],values,title:w.caption}})}
 case 'verhaal':a=r(2,level<=5?8:24);b=r(3,level<=5?10:48);c=r(1,Math.min(a*b-1,level<=5?12:95));return word('Er zijn '+a+' dozen met elk '+b+' '+w.stock+'. Je gebruikt '+c+' stuks. Hoeveel blijven er over?',a*b-c,'Bereken eerst het totaal en trek daarna af wat je gebruikt.',a+' × '+b+' = '+fmt(a*b)+'. '+fmt(a*b)+' − '+c+' = '+fmt(a*b-c)+'.');
 default:return produce(level,topic);
 }}let question=build();for(let i=0;i<8&&question.text===previous;i++)question=build();return {...question,topic,label:topics.find(t=>t[0]===topic)[1],context:key};
}
// Each mission is five blocks of five. Only the numbers vary within a block.
// Use the original first-pass position, so a failed exercise never lowers the difficulty.
const phases=['Opwarmen','Basis','Een stap verder','Uitdaging','In je wereld'];
function missionQuestion(level,id,key,number){
 const phase=Math.min(4,Math.max(0,Math.floor((number-1)/5)));
 const label=topics.find(t=>t[0]===id)[1];
 const story=phase===4,young=level<=5,upper=level>=8;
 const place={farm:'de boerderij',ski:'het skigebied',hotel:'het hotel'}[key]||'de boerderij';
 const people={farm:'bezoekers',ski:'skiërs',hotel:'gasten'}[key]||'bezoekers';
 const stock={farm:'appels',ski:'skipassen',hotel:'handdoeken'}[key]||'appels';
 const rangeMax=[0,0,0,0,80,900,8500,27000,90000,300000][level];
 const by=(...xs)=>xs[phase];
 const details={topic:id,label,phase,...(story?{context:key}:{})};
 function task(prompt,answer,hint,why,extra={}){
  return q(prompt,answer,hint,why,{...details,word:story||prompt.length>28,...extra})
 }
 function cash(prompt,amount,hint,why){return task(prompt,amount,hint,why,{unit:'euro',display:eur(amount)})}
 let a,b,c,d,v;
 switch(id){
 case 'getallen':{
  if(phase===0){
   const u=r(2,7),v=r(1,9-u);a=r(1,young?3:6)*10+u;
   return task(a+' + '+v+' = ?',a+v,'Tel eerst de losse eenheden op.',u+' + '+v+' = '+(u+v)+'. Houd de '+(a-u)+' erbij. Samen is dat '+(a+v)+'.')
  }
  if(phase===3&&level>=7&&number%2===0){
   const step=pick(level===7?[10,100]:[100,1000,10000]);a=r(11,95)*step+r(1,step-1);v=Math.round(a/step)*step;
   return task('Rond '+fmt(a)+' af op het dichtstbijzijnde '+({10:'tiental',100:'honderdtal',1000:'duizendtal',10000:'tienduizendtal'})[step]+'.',v,'Kijk naar het eerste cijfer dat verdwijnt. Bij 5 of hoger rond je omhoog.','Het eerste cijfer dat wegvalt is '+Math.floor((a%step)*10/step)+'. Je rondt '+(v>a?'omhoog':'omlaag')+' af naar '+fmt(v)+'.')
  }
  if(story&&upper&&number%2===0){
   a=r(3,14);b=r(2,16);c=r(2,9);
   return task('Bij '+place+' is het −'+a+' °C. Het wordt '+b+' graden warmer en daarna '+c+' graden kouder. Hoe warm is het dan?',b-a-c,'Begin links van nul. Ga eerst naar rechts en daarna terug.','−'+a+' + '+b+' = '+fmt(b-a)+'. Daarna krijg je '+fmt(b-a)+' − '+c+' = '+fmt(b-a-c)+' °C.',{unit:'°C'})
  }
  const cap=by(20,young?50:98,Math.min(rangeMax,level>=7?1600:450),rangeMax,Math.min(1800,rangeMax));
  a=r(Math.floor(cap*.48),Math.floor(cap*.75));b=r(7,Math.min(a-1,cap-a));
  if(story){
   c=r(4,Math.max(5,Math.floor(a/3)));
   return task('Bij '+place+' zijn '+fmt(a)+' '+people+'. Er komen er '+b+' bij en daarna vertrekken er '+c+'. Hoeveel zijn er nog?',a+b-c,'Tel eerst op wie erbij komt. Haal daarna de vertrekkers eraf.',fmt(a)+' + '+b+' = '+fmt(a+b)+'. Daarna '+fmt(a+b)+' − '+c+' = '+fmt(a+b-c)+'.')
  }
  const minus=phase===1||number%2===1,part=b-b%10;v=minus?a-b:a+b;const sign=minus?' − ':' + ';
  return task(fmt(a)+sign+fmt(b)+' = ?',v,'Splits het tweede getal en reken in stappen.',part?fmt(a)+sign+fmt(part)+' = '+fmt(minus?a-part:a+part)+'. Daarna '+fmt(minus?a-part:a+part)+sign+b%10+' = '+fmt(v)+'.':'Controleer door terug te rekenen. '+v+(minus?' + ':' − ')+b+' = '+a+'.')
 }
 case 'keer':
 case 'delen':{
  const div=id==='delen';
  b=by(pick([2,5,10]),r(3,young?6:9),r(4,level===4?6:10),r(4,young?10:level===6?12:level===7?16:25),r(3,young?8:level===6?10:18));
  a=by(r(2,8),r(4,10),young?r(5,10):r(11,level===6?20:39),young?r(6,10):r(18,level===6?40:level===7?69:level===8?140:295),young?r(4,10):r(12,level===6?28:level===7?50:99));
  if(div){
   if(story&&level>=6){
    c=r(1,b-1);
    return task('Bij '+place+' wachten '+fmt(a*b+c)+' '+people+'. Per rit kunnen er '+b+' mee. Hoeveel ritten zijn minstens nodig?',a+1,'Iedereen moet mee. Is er nog een rit nodig voor de rest?',a+' volle ritten vervoeren '+fmt(a*b)+' mensen. Voor de laatste '+c+' is nog één rit nodig. Samen '+(a+1)+' ritten.')
   }
   return task(story?'Verdeel '+a*b+' '+people+' over '+b+' even grote groepen. Hoeveel mensen zitten er in elke groep?':fmt(a*b)+' : '+b+' = ?',a,'Welke keersom geeft samen '+fmt(a*b)+'?','Je zoekt een getal dat je '+b+' keer neemt. '+b+' × '+a+' = '+fmt(a*b)+', dus '+fmt(a*b)+' : '+b+' = '+a+'.')
  }
  c=a-a%10;
  if(story){
   d=r(1,b);
   return task('Voor '+place+' komen '+b+' dozen met elk '+a+' '+stock+'. Je gebruikt er meteen '+d+'. Hoeveel heb je over?',a*b-d,'Vermenigvuldig het aantal dozen met de inhoud. Trek daarna af wat je gebruikt.',b+' × '+a+' = '+fmt(a*b)+'. Er blijven '+fmt(a*b)+' − '+d+' = '+fmt(a*b-d)+' over.')
  }
  return task(a+' × '+b+' = ?',a*b,'Tel gelijke groepjes op of splits de eerste factor.',a<=8?Array(a).fill(b).join(' + ')+' = '+a*b+'.':(c||5)+' × '+b+' = '+fmt((c||5)*b)+'. Tel daar '+(a-(c||5))+' × '+b+' = '+fmt((a-(c||5))*b)+' bij op. Samen '+fmt(a*b)+'.')
 }
 case 'geld':{
  a=r(2,by(4,6,young?7:9,young?8:12,young?7:12));b=phase===0?r(1,5):level===4?r(2,9):phase===1?r(3,12):phase===2||level===5?r(3,16)/2:r(7,39)/4;
  v=a*b;c=Math.ceil(v/10)*10+10;
  if(story||phase===3&&level>=6)return cash('Je koopt '+a+' broodjes van '+eur(b)+' per stuk'+(story?' bij '+place:'')+'. Je betaalt met '+eur(c)+'. Hoeveel krijg je terug?',c-v,'Bereken de totale prijs en trek die af van wat je betaalt.',a+' × '+eur(b)+' = '+eur(v)+'. Je krijgt '+eur(c)+' − '+eur(v)+' = '+eur(c-v)+' terug.');
  return cash('Wat kosten '+a+' broodjes van '+eur(b)+' per stuk samen?',v,'Neem de prijs een keer voor elk broodje.',(phase===0?Array(a).fill(eur(b)).join(' + '):a+' × '+eur(b))+' = '+eur(v)+'.')
 }
 case 'tijd':{
  if(story&&upper){
   a=r(8,24)*2;b=pick([30,60,90,120]);v=a*b/60;
   return task('Je fietst naar '+place+' met '+a+' km/u. De rit duurt '+b+' minuten. Hoeveel kilometer fiets je?',v,'Reken de minuten om naar uren. Vermenigvuldig daarna met de snelheid.',b+' : 60 = '+fmt(b/60)+' uur. '+a+' × '+fmt(b/60)+' = '+v+' km.',{unit:'km'})
  }
  a=r(8,17)*60+by(0,pick([15,30]),pick([35,40,45,50]),r(1,11)*5,r(2,11)*5);
  b=by(pick([15,30]),pick([15,30,45]),pick([30,35,45]),young?pick([45,60]):pick([65,75,95]),young?pick([45,60]):pick([85,105,125]));c=story?pick([5,10,15]):0;v=a+b+c;
  return task(story?'Je vertrekt om '+hhmm(a)+' naar '+place+'. Je reist '+b+' minuten en pauzeert nog '+c+' minuten. Hoe laat kom je aan?':'Het is '+hhmm(a)+'. Hoe laat is het '+b+' minuten later?',v,'Een uur heeft 60 minuten. Tel in sprongen van een uur of een kwartier.',hhmm(a)+' plus '+b+' minuten is '+hhmm(a+b)+'.'+(c?' Met de pauze erbij wordt dat '+hhmm(v)+'.':''),{mode:'time',unit:'uu:mm',display:hhmm(v)})
 }
 case 'meten':{
  const units=by([100,'m','cm'],pick([[1000,'kg','g'],[1000,'l','ml']]),pick([[100,'m','cm'],[1000,'kg','g'],[1000,'l','ml']]),upper?pick([[10000,'m²','cm²'],[1000,'m³','l']]):[100,'m','cm'],[1000,'l','ml']);
  const [factor,large,small]=units;
  a=phase<2?r(1,10):young?r(2,19):r(12,97)/10;
  if(story){
   const rest=r(1,8)*100;
   return task('In de keuken van '+place+' staat '+fmt(a)+' liter sap. Je schenkt '+rest+' ml uit. Hoeveel milliliter blijft over?',Math.round(a*1000)-rest,'Reken eerst de liters om naar milliliters.',fmt(a)+' × 1.000 = '+fmt(a*1000)+' ml. Trek er '+rest+' ml af. Er blijft '+fmt(a*1000-rest)+' ml over.',{unit:'ml'})
  }
  const reverse=phase===3||phase===2&&young;
  return task(reverse?fmt(a*factor)+' '+small+' = ? '+large:fmt(a)+' '+large+' = ? '+small,reverse?a:a*factor,'1 '+large+' is '+fmt(factor)+' '+small+'.','1 '+large+' = '+fmt(factor)+' '+small+'. '+(reverse?fmt(a*factor)+' : '+fmt(factor)+' = '+fmt(a)+' '+large:fmt(a)+' × '+fmt(factor)+' = '+fmt(a*factor)+' '+small)+'.',{unit:reverse?large:small})
 }
 case 'meetkunde':{
  a=r(3,by(9,10,12,young?12:21,young?10:23));b=phase===0?a:r(2,young?8:12);
  if(story||phase===3&&upper){
   c=r(1,Math.min(5,a));
   return upper?task('Een doos is '+a+' cm lang, '+b+' cm breed en '+c+' cm hoog. Hoe groot is de inhoud?',a*b*c,'Bereken eerst het grondvlak en vermenigvuldig daarna met de hoogte.',a+' × '+b+' = '+a*b+' cm². '+a*b+' × '+c+' = '+a*b*c+' cm³.',{unit:'cm³'}):task('Een tuin is '+a+' m lang en '+b+' m breed. Je laat bij een poort '+c+' m open. Hoeveel meter hek is nodig?',2*(a+b)-c,'Reken de omtrek uit en haal de breedte van de poort eraf.','Rondom is het '+2*(a+b)+' m. Na aftrek van de poort blijft '+(2*(a+b)-c)+' m over.',{unit:'m'})
  }
  return phase<2?task('Een rechthoek is '+a+' m lang en '+b+' m breed. Wat is de omtrek?',2*(a+b),'Tel de vier kanten bij elkaar op.',a+' + '+b+' + '+a+' + '+b+' = '+2*(a+b)+' m.',{unit:'m'}):task('Wat is de oppervlakte van een tuin van '+a+' m bij '+b+' m?',a*b,'Vermenigvuldig lengte en breedte.',a+' rijen van '+b+' m² geven '+a*b+' m².',{unit:'m²'})
 }
 case 'data':{
  const days=['maandag','dinsdag','woensdag','donderdag'];
  const values=range(4).map(()=>r(2,phase===0?9:young?15:30)*2);
  const visual={labels:['ma','di','wo','do'],values,title:story?'Bezoek aan '+place:'Aantal bezoekers',kind:number%2?'chart':'table'};
  const opts={visual,unit:'bezoekers',word:true};
  if(!phase){
   b=r(0,3);
   return task('Hoeveel bezoekers waren er op '+days[b]+'?',values[b],'Zoek '+days[b]+'. Lees het getal boven de staaf of rechts in de rij.','Bij '+days[b]+' staat '+values[b]+'. Er waren dus '+values[b]+' bezoekers.',opts)
  }
  if(phase<=2){
   const [i,j]=pick([[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]);
   if(phase===2&&values[i]===values[j])values[j]++;
   b=values[i];c=values[j];
   const pair=days[i]+' en '+days[j],read='Op '+days[i]+' waren er '+b+' bezoekers en op '+days[j]+' waren er '+c+'. ';
   if(phase===1)return task('Hoeveel bezoekers waren er op '+pair+' samen?',b+c,'Zoek '+pair+'. Tel de twee aantallen bij elkaar op.',read+b+' + '+c+' = '+(b+c)+'.',opts);
   return task('Wat is het verschil tussen de aantallen bezoekers op '+pair+'?',Math.abs(b-c),'Zoek '+pair+'. Trek het kleinste aantal van het grootste af.',read+Math.max(b,c)+' − '+Math.min(b,c)+' = '+Math.abs(b-c)+'.',opts)
  }
  a=values.reduce((x,y)=>x+y,0);
  if(story&&level>=7){
   const extra=(4-a%4)%4;values[3]+=extra;a+=extra;
   return task('Hoeveel bezoekers waren er gemiddeld per dag?',a/4,'Tel de vier aantallen op. Deel de uitkomst door het aantal dagen.',values.join(' + ')+' = '+a+'. Het zijn 4 dagen, dus '+a+' : 4 = '+a/4+' bezoekers per dag.',opts)
  }
  if(story){b=r(2,12);return task('Op vrijdag komen nog '+b+' bezoekers. Hoeveel waren er in totaal van maandag tot en met vrijdag?',a+b,'Tel de vier aantallen op. Vergeet vrijdag niet.',values.join(' + ')+' = '+a+'. Met vrijdag erbij wordt dat '+a+' + '+b+' = '+(a+b)+'.',opts)}
  return task('Hoeveel bezoekers waren er in totaal in deze vier dagen?',a,'Tel de aantallen van alle vier de dagen op.',values.join(' + ')+' = '+a+'.',opts)
 }
 case 'komma':{
  const base=phase<2?10:100,minus=phase===1||phase===3||story;
  a=r(phase?15:2,phase<2?49:upper?1900:490);b=r(1,phase===0?8:a-1);
  c=minus?a-b:a+b;v=c/base;
  return task(story?'Bij '+place+' is er '+fmt(a/base)+' liter sap. Je gebruikt '+fmt(b/base)+' liter. Hoeveel liter blijft er over?':fmt(a/base)+(minus?' − ':' + ')+fmt(b/base)+' = ?',v,'Zet de komma’s onder elkaar. Vul lege plaatsen met nullen.','Reken in '+(base===10?'tienden':'honderdsten')+'. '+a+(minus?' − ':' + ')+b+' = '+c+'. Dat is '+fmt(v)+'.',{unit:story?'liter':''})
 }
 case 'breuken':{
  if(phase===3&&upper){
   const den=pick([3,4,5,6,8]),den2=level===9?den*2:den; a=r(1,den-1);b=r(1,den2-1);v=a*(den2/den)+b;
   return task(a+'/'+den+' + '+b+'/'+den2+' = ?',v/den2,'Maak de noemers gelijk. Tel daarna de tellers op.',(den!==den2?a+'/'+den+' is '+(a*2)+'/'+den2+'. ':'')+'Tel de tellers op. Je krijgt '+v+'/'+den2+', dus '+frac(v,den2)+'.',{unit:'breuk of kommagetal',display:frac(v,den2)})
  }
  d=by(2,pick([3,4,5]),pick([3,4,5]),pick([4,5,6,8]),pick([3,4,5,6,8]));b=r(3,by(12,15,20,25,upper?48:20));a=phase<2?1:r(2,d-1);v=a*b;
  return task(story?'Van de '+fmt(d*b)+' '+people+' bij '+place+' is '+a+'/'+d+' jonger dan 18 jaar. Hoeveel zijn er 18 jaar of ouder?':'Hoeveel is '+a+'/'+d+' van '+fmt(d*b)+'?',story?d*b-v:v,'Deel door de noemer en vermenigvuldig daarna met de teller.',d*b+' : '+d+' = '+b+'. '+a+' × '+b+' = '+v+'.'+(story?' Er blijven '+d*b+' − '+v+' = '+(d*b-v)+' mensen van 18 jaar of ouder over.':''))
 }
 case 'ratio':{
  if(story&&upper){a=pick([25000,50000,100000]);b=r(3,18);return task('De route naar '+place+' is '+b+' cm op een kaart met schaal 1 op '+fmt(a)+'. Hoeveel kilometer is dat echt?',a*b/100000,'Bereken eerst de afstand in centimeters. Eén kilometer is 100.000 cm.',b+' × '+fmt(a)+' = '+fmt(b*a)+' cm. Deel door 100.000 om '+fmt(a*b/100000)+' km te krijgen.',{unit:'km'})}
  a=r(2,phase<2?4:7);b=r(phase<2?2:10,phase<2?10:38);c=by(a*2,1,a+1,r(a+2,12),r(a+2,15));
  return task('Voor '+a+' porties gebruik je '+a*b+' gram kaas. Hoeveel gram voor '+c+(c===1?' portie?':' porties?'),c*b,'Reken eerst terug naar één portie.',a*b+' : '+a+' = '+b+' gram per portie. '+c+' × '+b+' = '+c*b+' gram.',{unit:'gram'})
 }
 case 'procent':{
  a=by(50,pick([10,25]),pick([20,75]),pick(upper?[5,15,35,65]:[20,25,75]),pick(upper?[15,25,30,35]:[10,20,25,50]));b=r(2,phase===0?10:level===9?80:30)*20;v=a*b/100;
  const why=a===50?'50% is de helft. '+b+' : 2 = '+v+'.':b+' : 100 × '+a+' = '+v+'.';
  return story?cash('Een groepskaart voor '+place+' kost '+eur(b)+'. Je krijgt '+a+'% korting. Wat betaal je?',b-v,'Bereken de korting en haal die van het bedrag af.',why+' De prijs wordt '+eur(b)+' − '+eur(v)+' = '+eur(b-v)+'.'):task('Hoeveel is '+a+'% van '+b+'?',v,a===50?'Neem de helft.':'Deel door 100 en vermenigvuldig met het percentage.',why)
 }
 case 'verhaal':{
  a=r(2,by(9,9,young?6:12,young?7:17,young?7:24));b=r(3,young?8:phase<2?10:29);c=r(1,Math.min(young?9:27,a*b-1));d=r(2,young?7:22);
  if(phase===0)return task('Er zijn '+a+' appels. Je krijgt er '+b+' bij. Hoeveel heb je nu?',a+b,'Er komt iets bij, dus tel op.',a+' + '+b+' = '+(a+b)+' appels.');
  return task('Er zijn '+a+' dozen met elk '+b+' '+stock+'. '+(phase>=2?'Je gebruikt er '+c+'. ':'')+(phase===3?'Er liggen ook '+d+' losse exemplaren. ':'')+(story?'Je krijgt nog '+d+' dozen met elk '+b+' erbij. ':'')+'Hoeveel heb je nu?',a*b-(phase>=2?c:0)+(phase===3?d:story?d*b:0),'Reken eerst uit hoeveel er in de dozen zitten.',a+' × '+b+' = '+a*b+'.'+(phase>=2?' Na gebruik blijven er '+(a*b-c)+' over.':'')+(phase===3?' Tel er '+d+' bij op. Samen '+(a*b-c+d)+'.':story?' Tel er '+d+' × '+b+' bij op. Samen '+(a*b-c+d*b)+'.':''))
 }
 default:throw new Error('Onbekend rekenonderwerp')
 }
}

function parse(raw,mode){
 let value=String(raw).trim().replace(/[−–]/g,'-');
 if(mode==='time'){let m=value.replace(/\s*uur$/i,'').match(/^([01]?\d|2[0-3])\s*[:.u]\s*([0-5]\d)$/i);return m?[+m[1]*60 + +m[2]]:[]}
 // Een bedrag in centen telt als euro's. Elk ander woord achter het getal mag blijven staan.
 const cents=value.match(/^(\d+)\s*(?:cent|ct)$/i);if(cents)return [+cents[1]/100];
 value=value.replace(/^€\s*/,'').replace(/,-+$/,'').replace(/\s*(?:%|°?[a-zà-ÿ][a-zà-ÿ²³\/° ]*)$/i,'').replace(/^(-?)[.,](?=\d)/,'$10,').trim();
 let mixed=value.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);if(mixed&&+mixed[3])return [+mixed[1]+Math.sign(+mixed[1]||1)*(+mixed[2]/+mixed[3])];
 let fraction=value.match(/^(-?\d+)\s*\/\s*(\d+)$/);if(fraction&&+fraction[2])return [+fraction[1]/+fraction[2]];
 value=value.replace(/\s/g,'');if(!value.match(/^-?\d+(?:[.,]\d+)*$/))return [];
 if(value.includes(',')){if((value.match(/,/g)||[]).length!==1)return [];return [Number(value.replace(/\./g,'').replace(',','.'))]}
 if(/^[-]?\d{1,3}(\.\d{3})+$/.test(value))return [...new Set([Number(value.replace(/\./g,'')),Number(value)].filter(Number.isFinite))];
 return [Number(value)].filter(Number.isFinite);
}
function correct(raw,question){return parse(raw,question.mode).some(x=>Number.isFinite(x)&&Math.abs(x-question.answer)<1e-7)}
return {levels,topics,available,phases,missionQuestion,generate,generateWorld,correct,fmt,parse}
})();
if(typeof module!=='undefined')module.exports=MathGame;
