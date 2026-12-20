(()=>{const V=VIS;LEERPAD.voegToe({
id:'groep-6',titel:'Breuken en kommagetallen',intro:'Breuken snappen, gelijknamig maken en optellen.',
domeinen:{g:{naam:'Getallen',kl:'#8a3ffc'}},
hoofdstukken:[{id:'01',d:'g',titel:'Breuken optellen',doel:'Ik kan breuken gelijknamig maken en optellen.',
 uitleg:['Een breuk is een deel van een geheel. 3/4 betekent: in 4 gelijke stukken, en je hebt er 3.','Gelijknamig maken: zoek een getal waar beide noemers in passen.','Wat je met de noemer doet, doe je ook met de teller.','Zijn de noemers gelijk? Tel dan alleen de tellers op.'],
 beeld:V.strook(),tip:'Een breuk typ je zo: 3/4. Een heel getal mag ook: 1.',
 voorbeelden:[{t:'1/3 + 1/4',s:[['3 en 4 passen allebei in 12.'],['1/3 = …/12',4],['1/4 = …/12',3],['4/12 + 3/12 =','7/12']]}],
 probeer:[{v:'1/2 = …/4',a:2},{v:'1/4 + 2/4 = …',a:'3/4',h:'Gelijke noemers: tel de tellers op.'},{v:'1/2 + 1/4 = …',a:'3/4',h:'1/2 = 2/4.'}],
 oefenen:[{v:'2/3 = …/6',a:4},{v:'3/5 = …/10',a:6},{v:'1/5 + 2/5 = …',a:'3/5'},{v:'1/2 + 1/3 = …',a:'5/6',h:'Maak er zesden van.'},{v:'3/4 − 1/2 = …',a:'1/4',h:'1/2 = 2/4.'},{v:'Welke breuk is groter?',k:['2/3','3/5'],a:0,h:'Maak er vijftienden van.',u:'2/3 = 10/15 en 3/5 = 9/15.'}],
 toepassen:[{v:'Een pizza is in 8 stukken gesneden. Je eet er 3. Welk deel van de pizza heb je op?',a:'3/8'},{v:'Sem drinkt 1/2 liter en Noor 1/4 liter. Hoeveel liter is dat samen?',a:'3/4',e:'liter',h:'1/2 = 2/4.'}],
 fout:{v:'Iemand schrijft: 1/2 + 1/2 = 2/4. Wat is het goede antwoord?',a:1,h:'Twee halve pizza\'s zijn samen …'},
 kampioen:{v:'Je leest op maandag 1/3 van een boek en op dinsdag 1/2. Welk deel moet je nog lezen?',a:'1/6',h:'Maak er zesden van: 2/6 + 3/6.',u:'Gelezen: 5/6. Nog te lezen: 1/6.'}}],
plan:['Kommagetallen','Breuk en kommagetal','Verhaalsommen']});})();

/* Cito-training groep 6: eigen vragen in de stijl van de M6- en E6-toets. Geen echte Cito-vragen. */
(()=>{const V=VIS;
const T1=V.tekst('De Afsluitdijk','De Afsluitdijk is een dijk van 32 kilometer lang. Hij was klaar in 1932.','De dijk scheidt de Waddenzee van het IJsselmeer. Vroeger was het IJsselmeer een zee: de Zuiderzee. Bij storm liep het land eromheen vaak onder water.','Door de dijk werd Nederland veiliger. Ook werd het water in het IJsselmeer langzaam zoet.');
const T2=V.tekst('Opa\'s moestuin','Elke zaterdag help ik opa in zijn moestuin. Hij heeft vier bakken. In de eerste bak groeien tomaten, in de tweede sla. In de derde bak staan aardbeien: mijn lievelingsbak. De vierde bak is nog leeg.','"Wat zullen we daar zaaien?" vraagt opa. Ik twijfel tussen pompoenen en wortels. Uiteindelijk kies ik wortels, want die kan ik zelf uit de grond trekken.');
LEERPAD.cito('groep-6',[
 {titel:'M6-toets',items:[
  {v:'1/2 + 1/4 = …',a:'3/4'},{v:'Welk getal is het grootst?',k:['0,7','0,65','0,09'],a:0},{v:'24 × 15 = …',a:360},{v:'1.000 − 365 = …',a:635},
  {v:'Hoeveel minuten is 2 1/2 uur?',a:150,e:'min'},{v:'Een pizza is in 8 stukken gesneden. Jij eet er 2. Welk deel is dat? Vereenvoudig.',a:'1/4',x:1},{v:'3,5 + 1,75 = …',a:5.25},
  {v:'Hoe lang is de Afsluitdijk?',b:T1,a:32,e:'km',lezen:1},{v:'Hoe heette het IJsselmeer vroeger?',b:T1,k:['Waddenzee','Zuiderzee','Noordzee'],a:1,lezen:1},{v:'Wat was het belangrijkste doel van de dijk?',b:T1,k:['Het land beschermen tegen overstromingen.','Een weg aanleggen voor auto\'s.','Zoet water maken voor de koeien.'],a:0,lezen:1}]},
 {titel:'E6-toets',items:[
  {v:'2/3 van 27 = …',a:18},{v:'4,8 × 10 = …',a:48},{v:'156 : 12 = …',a:13},{v:'Rond 6,47 af op één cijfer achter de komma.',a:6.5},
  {v:'Een vierkant heeft zijden van 7 cm. Wat is de omtrek?',a:28,e:'cm'},{v:'Een fiets kost € 240. Je betaalt nu de helft. De rest betaal je in 4 gelijke delen. Hoeveel is één deel?',a:30,p:'€'},{v:'Welke breuk is gelijk aan 0,25?',k:['1/2','1/4','2/5'],a:1},
  {v:'Wat groeit er in de derde bak?',b:T2,k:['tomaten','sla','aardbeien'],a:2,lezen:1},{v:'Hoeveel bakken zijn al gevuld?',b:T2,a:3,lezen:1},{v:'Waarom kiest de schrijver voor wortels?',b:T2,k:['Omdat opa dat wil.','Omdat hij ze zelf uit de grond kan trekken.','Omdat pompoenen niet groeien.'],a:1,lezen:1}]}
]);})();
