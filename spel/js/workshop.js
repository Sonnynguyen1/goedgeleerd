'use strict';
// Each example pairs a worked solution with a new question and answer-specific guidance.
const lessonCases={
 getallen:['In het hotel zijn 603 bedden. Er zijn er 278 bezet. Hoeveel zijn er vrij?',
 ['Begin bij 278. Door aan te vullen tot 603 vind je precies het aantal vrije bedden.','Naar 300 is 22 erbij. Van 300 naar 600 is nog 300. Tot 603 komen er 3 bij.','Tel de sprongen op. 22 + 300 + 3 = 325. Controleer met 278 + 325 = 603.'],
 'Tel alleen de sprongen. Het startgetal hoort bij de bezette bedden.',
 'Van de 500 bedden zijn er 297 bezet. Hoeveel zijn er vrij?',
 ['197','203','213'],1,['Er zijn minder dan 300 bezet. Dan zijn er meer dan 200 vrij.','Van 297 naar 300 is 3 en naar 500 nog 200. Samen 203.','Hoe ver is het van 297 naar 300? Maak eerst die kleine sprong.']],
 keer:['Een boer plant 18 rijen met 25 plantjes. Hoeveel plantjes zijn dat?',
 ['20 rijen zijn makkelijker te tellen. Reken eerst 2 × 25 = 50 en dan 20 × 25 = 500.','Je telde twee rijen te veel. Elke rij heeft 25 plantjes, dus samen zijn dat er 50.','Haal die 50 weg. 500 − 50 = 450 plantjes.'],
 'Haal voor elke extra rij een hele groep weg.',
 'Hoeveel plantjes staan er in 19 rijen van 25?',
 ['475','499','525'],0,['20 × 25 − 25 = 475. Je hebt één rij minder nodig.','Er verdwijnt een rij met 25 plantjes.','19 rijen zijn minder dan 20. Blijf dus onder 500.']],
 delen:['Er gaan 158 skiërs met de gondel. Er passen 8 mensen in één cabine. Hoeveel cabines zijn er minstens nodig?',
 ['20 volle cabines bieden 160 plaatsen. Dat is net meer dan 158.','19 volle cabines vervoeren 19 × 8 = 152 mensen. Er wachten dan nog 6 mensen.','Die 6 hebben ook een cabine nodig. In totaal gebruik je 20 cabines.'],
 'Let op de vraag. Er zijn 19 volle cabines en 1 cabine die deels gevuld is.',
 'Hoeveel cabines heb je nodig voor 169 skiërs?',
 ['21','20','22'],2,['21 × 8 = 168. Waar zit de laatste skiër?','In 20 cabines passen maar 160 mensen.','21 volle cabines en één voor de laatste skiër maken samen 22.']],
 breuken:['Van een akker is 1/3 ingezaaid met maïs en 1/4 met tarwe. Welk deel is samen ingezaaid?',
 ['Beide breuken gaan over dezelfde akker. Zoek vakjes die bij derde én vierde delen passen. Het kleinste gemeenschappelijke veelvoud van 3 en 4 is 12.','Verdeel elk derde in 4 stukjes. Zo wordt 1/3 gelijk aan 4/12. Elk vierde bestaat uit 3 stukjes, dus 1/4 = 3/12.','De stukjes zijn nu even groot. Tel de gekleurde vakjes op. 4/12 + 3/12 = 7/12.'],
 'De noemer blijft 12 omdat de grootte van de vakjes gelijk blijft.',
 'Nu staat er op 1/2 van de akker maïs en op 1/3 tarwe. Hoeveel is dat samen?',
 ['2/5','5/6','2/6'],1,['Halven en derden zijn geen gelijke vakjes. Maak er zesden van.','1/2 = 3/6 en 1/3 = 2/6. Samen is dat 5/6.','Als je de noemer verandert, moet de teller mee veranderen.']],
 procent:['Een skipas kost € 120. Kinderen krijgen 15% korting. Wat betaalt een kind?',
 ['Het oude bedrag is 100%. Deel € 120 door 10 om 10% te vinden. Dat is € 12.','5% is de helft van 10%, dus € 6. Samen is 15% gelijk aan € 12 + € 6 = € 18.','Trek de korting af. Je betaalt € 120 − € 18 = € 102. Dat is 85% van de oude prijs.'],
 'Kijk of er naar de korting of naar de nieuwe prijs wordt gevraagd.',
 'Een skipas van € 60 krijgt ook 15% korting. Wat betaal je?',
 ['€ 9','€ 45','€ 51'],2,['€ 9 is de korting. Haal die nog van de oude prijs af.','15% betekent 15 van elke 100. Bereken eerst 10% van € 60.','10% is € 6 en 5% is € 3. Je betaalt € 60 − € 9 = € 51.']],
 komma:['Je hebt 5,2 meter lint. Voor de opening van het park gebruik je 1,85 meter. Hoeveel blijft er over?',
 ['Schrijf 5,2 als 5,20. De extra nul verandert de lengte niet. Nu staan bij beide getallen de honderdsten op dezelfde plek.','Werk in centimeters om hele getallen te krijgen. 5,20 m = 520 cm en 1,85 m = 185 cm.','520 − 185 = 335 cm. Deel door 100 om terug te gaan naar meters. Er blijft 3,35 m over.'],
 '5,2 m is 5 meter en 20 centimeter. De 2 staat op de plek van de tienden.',
 'Hoeveel is 4,3 m − 1,25 m?',
 ['3,05 m','2,78 m','3,25 m'],0,['430 cm − 125 cm = 305 cm. Dat is 3,05 m.','4,3 m is 430 cm. Controleer de plek van de 3.','Trek eerst 1 meter af en daarna nog 25 centimeter.']],
 ratio:['Op de plattegrond is een pad van 3 cm in het echt 750 m. Hoe lang is een pad van 8 cm?',
 ['Zoek eerst de afstand bij 1 cm. Deel daarvoor beide getallen door 3.','Bij 1 cm hoort 750 : 3 = 250 m. Voor 8 cm neem je 8 keer die afstand.','8 × 250 = 2.000 m. In een kilometer zitten 1.000 meter, dus het pad is 2 km lang.'],
 'De schaal vergelijkt gelijke eenheden. Hier is 1 cm in het echt 25.000 cm, dus de schaal is 1 op 25.000.',
 'Een ander pad is op dezelfde kaart 6 cm lang. Hoeveel meter is dat?',
 ['1.250 m','1.500 m','4.500 m'],1,['6 cm is precies twee keer zo lang als 3 cm. Verdubbel ook de echte afstand.','2 × 750 m = 1.500 m. Of reken 6 × 250 m.','750 m hoort bij 3 cm. Deel eerst door 3 voor de afstand per cm.']],
 geld:['In de parkwinkel kosten 4 sapjes € 6,80. Een pak van 6 kost € 9,60. Welk pak is per sapje goedkoper?',
 ['De pakken bevatten verschillende aantallen. Vergelijk daarom wat één sapje kost.','Reken in centen. Bij het kleine pak betaal je 680 : 4 = 170 cent per sapje. Bij het grote pak 960 : 6 = 160 cent.','Het grote pak kost € 1,60 per sapje. Je bespaart € 0,10 per stuk als je alle sapjes gebruikt.'],
 'Het goedkoopste pak kan per stuk juist duurder zijn.',
 'Wat kost één sapje uit een pak van 8 voor € 12,40?',
 ['€ 1,05','€ 1,50','€ 1,55'],2,['8 × € 1,05 is minder dan € 12. Probeer het in centen.','8 × € 1,50 = € 12. Verdeel de overige 40 cent ook nog.','1.240 : 8 = 155 cent. Dat is € 1,55.']],
 meten:['Een kan bevat 2,5 liter melk. Hoeveel glazen van 200 ml kun je helemaal vullen?',
 ['Zet beide hoeveelheden in milliliters. Een liter is 1.000 ml en een halve liter is 500 ml.','Je hebt 2.500 ml. Met 10 glazen gebruik je 2.000 ml. Van de laatste 500 ml vul je nog 2 glazen.','12 × 200 ml = 2.400 ml. Er blijft 100 ml over. Dat is een half glas.'],
 'Rond hier naar beneden af omdat alleen volle glazen meetellen.',
 'Hoeveel volle glazen van 200 ml haal je uit 1,5 liter?',
 ['7','8','5'],0,['7 × 200 = 1.400 ml. De laatste 100 ml is te weinig voor een vol glas.','Voor 8 volle glazen heb je 1.600 ml nodig.','Met 5 glazen gebruik je pas 1 liter. Bekijk ook de halve liter.']],
 tijd:['De skibus rijdt gemiddeld 48 km per uur. Hoe ver komt hij in 35 minuten?',
 ['Een uur duurt 60 minuten. Kies een handig stuk van 5 minuten omdat 35 en 60 allebei door 5 deelbaar zijn.','Een uur heeft 12 van die stukken. In 5 minuten rijdt de bus dus 48 : 12 = 4 km.','35 minuten zijn 7 stukken van 5 minuten. De afstand is 7 × 4 = 28 km.'],
 '35 minuten is 35/60 uur. Op de klok begint na 60 minuten een nieuw uur.',
 'Hoe ver komt dezelfde bus in 45 minuten?',
 ['24 km','36 km','40 km'],1,['24 km is de afstand in een half uur. Tel er nog een kwartier bij.','45 minuten zijn 9 stukken van 5. Dus 9 × 4 = 36 km.','Tel hoeveel stukken van 5 minuten er in 45 minuten passen.']],
 meetkunde:['Een rechthoekige wei is 6 m lang en 4 m breed. In het hek komt een poort van 2 m. Hoeveel meter hek koop je?',
 ['Het hek loopt langs de rand. De twee lange kanten zijn samen 6 + 6 = 12 m.','De twee korte kanten zijn samen 4 + 4 = 8 m. De hele omtrek is 12 + 8 = 20 m.','Bij de poort staat geen hek. Haal die 2 meter weg. Je koopt 18 m hek.'],
 '6 × 4 = 24 m² beschrijft het gras binnen het hek. Voor de rand meet je in meters.',
 'Dezelfde wei krijgt een poort van 3 m. Hoeveel hek is er dan nodig?',
 ['21 m','20 m','17 m'],2,['Gebruik de lengte van de rand als beginpunt.','Dit is de hele omtrek. Waar zit de poort?','20 m rondom min 3 m voor de poort geeft 17 m hek.']],
 data:['Het park wil weten hoeveel bezoekers er gemiddeld per dag kwamen. Bekijk de drie dagen.',
 ['Lees voor elke dag het aantal bezoekers af. Op maandag waren er 20, op dinsdag 50 en op woensdag 20.','Tel de aantallen op. Over drie dagen zijn het 20 + 50 + 20 = 90 bezoekers.','Verdeel de 90 bezoekers in gedachten gelijk over de drie dagen. 90 : 3 = 30 bezoekers per dag.'],
 'Ook een dag met nul bezoekers telt mee als het park die dag open was.',
 'Op donderdag kwamen er 10 bezoekers. Wat is het gemiddelde over vier dagen?',
 ['25','30','100'],0,['Samen zijn er 100 bezoekers. Over 4 dagen is dat gemiddeld 25.','30 hoort bij de eerste drie dagen. De rustige donderdag verlaagt het gemiddelde.','Dat is het totaal. Verdeel het nog over vier dagen.']],
 verhaal:['Het hotel heeft 40 kamers. Voor 6 tafels zijn er elk 8 ontbijtplekken. Er komen 53 gasten. Hoeveel plekken ontbreken?',
 ['De vraag gaat over ontbijtplekken. Het aantal kamers heb je daarvoor niet nodig.','Bereken eerst hoeveel gasten er kunnen zitten. 6 tafels × 8 plekken = 48 plekken.','Vergelijk met het aantal gasten. 53 − 48 = 5. Er ontbreken 5 plekken.'],
 'Lees de laatste zin nog eens. Je zoekt plekken en geen tafels.',
 'Er komen 60 gasten. Hoeveel extra tafels van 8 zijn nodig naast de 6 tafels?',
 ['12','2','1'],1,['Er ontbreken 12 plekken. Hoeveel hele tafels zijn dat?','Er ontbreken 12 plekken. Eén tafel biedt 8 plekken en met twee tafels heb je er 16.','Met één extra tafel zijn er 56 plekken. Dan blijven er nog 4 mensen staan.']]
};
const starterCases={
 getallen:['Er zijn 43 eieren. Je verkoopt er 16. Hoeveel blijven er over?',['Haal eerst 10 weg. 43 − 10 = 33.','Van de 6 die nog weg moeten, haal je er eerst 3 af. Dan kom je op 30.','Haal de laatste 3 weg. Er blijven 27 eieren over.'],'Bij het splitsen moeten de stukjes samen weer 16 zijn.','Hoeveel is 43 − 17?',['26','27','36'],0,['Je haalt er één meer weg, dus er blijft er één minder over.','Dit krijg je als je er 16 weghaalt.','Je moet ook nog 10 weghalen.']],
 keer:['In 5 kistjes zitten elk 4 peren. Hoeveel peren zijn er?',['Teken een rij van 4 stippen voor één kistje.','Maak 5 rijen. Tel de stippen met sprongen van 4.','4, 8, 12, 16, 20. Dus 5 × 4 = 20 peren.'],'Tel elk kistje één keer mee.','En bij 6 kistjes van 4?',['21','24','10'],1,['Er komt een heel kistje bij.','Nog 4 erbij maakt 24.','Je hebt 6 groepjes van 4. Tel in sprongen van 4.']],
 delen:['Verdeel 18 appels eerlijk over 3 manden. Hoeveel in elke mand?',['Leg één appel in elke mand. Je hebt nu 3 appels verdeeld.','Tel verder met sprongen van 3 tot 18. Je krijgt 3, 6, 9, 12, 15, 18.','Dat zijn 6 rondes. Elke mand heeft 6 appels.'],'Controleer door de drie groepjes weer samen te voegen.','Hoeveel appels per mand bij 21 appels en 3 manden?',['6','8','7'],2,['Er liggen dan nog 3 appels op tafel.','Voor 3 keer 8 heb je 24 appels nodig.','3 × 7 = 21. Alle appels zijn verdeeld.']],
 geld:['Je koopt een ijsje van € 3 en sap van € 2. Je geeft € 10. Wat krijg je terug?',['Tel eerst de prijzen op. 3 + 2 = 5 euro.','Tel vanaf 5 door naar 10. Dat zijn 5 stapjes van 1 euro.','Je krijgt € 5 terug. Samen met de prijs is dat weer € 10.'],'Tel alle spullen mee die je koopt.','Je koopt twee ijsjes van € 3 en betaalt met € 10. Wat krijg je terug?',['€ 4','€ 6','€ 7'],0,['Je betaalt € 6 en krijgt € 4 terug.','Dat is de prijs. Hoeveel moet erbij om € 10 te krijgen?','Je hebt twee ijsjes gekocht.']],
 meten:['Je hebt een lint van 1 meter. Je knipt er 30 cm af. Hoeveel is er nog?',['Gebruik overal centimeters.','1 meter is 100 centimeter.','100 − 30 = 70. Er blijft 70 cm over.'],'Schrijf cm achter je antwoord.','Wat blijft er over van 1 meter als je 40 cm afknipt?',['40 cm','60 cm','100 cm'],1,['Dit stukje knip je af.','40 + 60 = 100. Samen weer een meter.','Haal het afgeknipte stuk er nog af.']],
 tijd:['De bus vertrekt om 9:45 en komt aan om 10:15. Hoe lang is de rit?',['Reken eerst tot het hele uur.','Van 9:45 tot 10:00 is een kwartier. Dat is 15 minuten.','Dan nog 15 minuten tot 10:15. Samen 30 minuten.'],'Een uur heeft 60 minuten.','Hoe lang is de rit van 9:45 tot 10:10?',['15 minuten','35 minuten','25 minuten'],2,['Je bent pas bij 10:00.','De bus is er 5 minuten eerder dan in het voorbeeld.','15 minuten en 10 minuten maken samen 25 minuten.']],
 meetkunde:['Een wei is 6 m lang en 4 m breed. Hoe ver loop je als je helemaal rond de wei loopt?',['Begin in een hoek. Loop 6 meter en dan 4 meter.','Je bent nu halverwege. Er komen nog 6 meter en 4 meter bij.','6 + 4 + 6 + 4 = 20 meter. Dat is de omtrek.'],'Loop in gedachten terug naar de hoek waar je begon.','Hoe ver loop je in twee rondjes?',['40 m','20 m','10 m'],0,['Twee keer 20 meter is 40 meter.','Dat is één rondje.','Je bent nu pas op de helft van het eerste rondje.']],
 data:['Op welke dag kwamen de meeste bezoekers?',['Lees de aantallen bij de drie dagen.','Het hoogste aantal staat bij dinsdag.','Op dinsdag kwamen er 50 bezoekers.'],'Kijk goed welk getal bij welke dag hoort.','Hoeveel meer kwamen er dinsdag dan maandag?',['70','30','50'],1,['Dat is het totaal. Zoek het verschil.','50 − 20 = 30 bezoekers meer.','Vergelijk die 50 met de 20 van maandag.']],
 verhaal:['Op 3 tafels staan elk 5 bekers. Je haalt 2 bekers weg. Hoeveel blijven er staan?',['Zoek eerst alle bekers.','3 × 5 = 15 bekers op de tafels.','Er gaan 2 weg. 15 − 2 = 13 bekers.'],'Je haalt in totaal 2 bekers weg.','Nu haal je van die 15 bekers er 4 weg. Hoeveel blijven er?',['19','15','11'],2,['Er gaan bekers weg. Het worden er minder.','Haal de 4 er nog af.','15 − 4 = 11 bekers.']]
};
function caseArt(id,easy){
 const strip=(n,a,b,label)=>'<figure class="parts"><div>'+Array.from({length:n},(_,i)=>'<i class="'+(i<a?'fill-a':i<a+b?'fill-b':'')+'"></i>').join('')+'</div><figcaption>'+label+'</figcaption></figure>';
 if(id==='breuken')return strip(12,4,3,'4 vakjes maïs · 3 vakjes tarwe · 5 vakjes vrij');
 if(id==='procent')return strip(20,2,1,'Elk vakje is 5% van € 120. De korting is 3 vakjes.');
 if(id==='meten'&&easy)return strip(10,3,0,'Elk vakje is 10 cm. Je knipt 3 vakjes af.');
 if(id==='keer'&&easy)return '<figure class="dots">'+('<div>● ● ● ●</div>').repeat(5)+'</figure>';
 if(id==='meetkunde')return '<figure class="pasture"><span>6 m</span><div></div><b>4 m</b></figure>';
 if(id==='data')return graphHTML({title:'Bezoekers per dag',labels:['ma','di','wo'],values:[20,50,20]});
 const rows={ratio:[['Op de kaart','3 cm','1 cm','8 cm'],['In het echt','750 m','250 m','2.000 m']],tijd:[['Minuten',60,5,35],['Kilometers',48,4,28]],komma:[['Meters','5,20','1,85','3,35'],['Centimeters',520,185,335]],geld:[['Sapjes',4,6],['Per stuk','€ 1,70','€ 1,60']],keer:[['Rijen',20,2,18],['Plantjes',500,50,450]],delen:[['Cabines',19,20],['Plekken',152,160]]};
 if(rows[id]&&!easy)return '<table class="case-table">'+rows[id].map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>';
 return ''
}
function lessonPanel(id,level){
 const easy=level<=5,[q,steps,tip,trial,options]=(easy?starterCases:lessonCases)[id];
 return '<section class="lesson-lab" id="lessonLab"><span class="kicker">Rekenen in je wereld</span><h3>'+esc(q)+'</h3>'+caseArt(id,easy)+'<ol>'+steps.map((s,i)=>'<li><b>'+(i+1)+'</b><span>'+esc(s)+'</span></li>').join('')+'</ol><p class="lab-tip">'+esc(tip)+'</p><div class="self-test"><span class="kicker">Probeer het zelf · zonder punten</span><h3>'+esc(trial)+'</h3><div class="choices">'+options.map((v,i)=>'<button data-try="'+i+'" class="secondary">'+esc(v)+'</button>').join('')+'</div><p role="status" id="labFeedback"></p></div></section>'
}
function lessonVerdict(id,level,index){
 const c=(level<=5?starterCases:lessonCases)[id],ok=index===c[5];
 return {ok,message:(ok?'Goed gedaan! ':'Probeer het nog eens. ')+c[6][index]}
}
function bindLessonCheck(){
 el('lessonLab').addEventListener('click',event=>{
  const button=event.target.closest('[data-try]');if(!button)return;
  const r=lessonVerdict(lesson,state.level,Number(button.dataset.try));
  document.querySelectorAll('[data-try]').forEach(b=>{b.classList.toggle('right-choice',b===button&&r.ok);b.classList.toggle('try-again',b===button&&!r.ok)});
  el('labFeedback').textContent=r.message
 })
}
