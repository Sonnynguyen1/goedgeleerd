(()=>{const V=VIS;LEERPAD.voegToe({
id:'groep-4',titel:'Tafels en klokkijken',intro:'Begin met de tafel van 5. De andere tafels en de klok komen daarna.',
domeinen:{g:{naam:'Getallen',kl:'#1a8f6a'}},
hoofdstukken:[{id:'01',d:'g',titel:'De tafel van 5',doel:'Ik ken de tafel van 5 en kan hem slim uitrekenen.',
 uitleg:['De tafel van 5 is tellen met sprongen van 5: 5, 10, 15, 20, …','Een uitkomst van de tafel van 5 eindigt altijd op 0 of 5.','Handig: × 5 is de helft van × 10. 6 × 10 = 60, dus 6 × 5 = 30.'],
 beeld:V.tabel([['× 5','1','2','3','4','5','6','7','8','9','10'],['=','5','10','15','20','25','30','35','40','45','50']]),tip:'Eindigt je antwoord niet op 0 of 5? Dan klopt het niet.',
 voorbeelden:[{t:'4 × 5',s:[['Spring met 5: 5, 10, 15, …',20]]},{t:'7 × 5',s:[['7 × 10 =',70],['De helft van 70 =',35]]}],
 probeer:[{v:'3 × 5 = …',a:15},{v:'5 × 5 = …',a:25},{v:'8 × 5 = …',a:40,h:'8 × 10 = 80. De helft is …'}],
 oefenen:[{v:'2 × 5 = …',a:10},{v:'6 × 5 = …',a:30},{v:'9 × 5 = …',a:45,h:'9 × 10 = 90.'},{v:'10 × 5 = …',a:50},{v:'… × 5 = 35',a:7,h:'Tel sprongen van 5 tot 35.'},{v:'Welke uitkomst hoort bij de tafel van 5?',k:['32','45','28'],a:1,h:'Eindigt op 0 of 5.'}],
 toepassen:[{v:'In een zakje zitten 5 snoepjes. Je koopt 6 zakjes. Hoeveel snoepjes heb je?',a:30},{v:'Een ster heeft 5 punten. Hoeveel punten hebben 7 sterren samen?',a:35}],
 fout:{v:'Iemand schrijft: 8 × 5 = 45. Wat is het goede antwoord?',a:40,h:'45 is 9 × 5.'},
 kampioen:{v:'4 kinderen steken allebei hun handen op. Aan elke hand zitten 5 vingers. Hoeveel vingers zie je?',a:40,h:'Hoeveel handen zijn het?',u:'4 × 2 = 8 handen. 8 × 5 = 40 vingers.'}}],
plan:['Tafels van 1, 2 en 10','Sommen tot 100','Hele en halve uren','Kwartieren']});})();

/* Cito-training groep 4: eigen vragen in de stijl van de M4- en E4-toets. Geen echte Cito-vragen. */
(()=>{const V=VIS;
const T1=V.tekst('Snuf is weg!','Lotte heeft een konijn gekregen. Het heet Snuf. Snuf woont in een hok in de tuin.','Elke ochtend geeft Lotte hem verse sla en water.','Op een dag staat het hokje open. Snuf is weg! Lotte zoekt overal. Ze vindt hem onder de struik, waar hij aan een wortel knabbelt.');
const T2=V.tekst('De schoolreis','Groep 4 gaat op schoolreis naar de dierentuin. De bus vertrekt om 8 uur. Juf Anna telt de kinderen: 26.','In de dierentuin zien ze eerst de olifanten. Daarna eten ze hun boterham bij de apen.','Om 3 uur \'s middags gaan ze terug. Iedereen is moe, maar blij.');
LEERPAD.cito('groep-4',[
 {titel:'M4-toets',items:[
  {v:'45 + 30 = …',a:75},{v:'62 − 8 = …',a:54},{v:'6 × 5 = …',a:30},{v:'7 × 2 = …',a:14},
  {v:'Hoe laat is het?',b:V.klok(3,30),k:['half drie','half vier','drie uur'],a:1},{v:'In een doos zitten 10 krijtjes. Hoeveel krijtjes zitten er in 4 dozen?',a:40},{v:'Welk getal komt na 79?',a:80},
  {v:'Waar woont Snuf?',b:T1,k:['in huis','in een hok in de tuin','onder de struik'],a:1,lezen:1},{v:'Waarom is Snuf weg?',b:T1,k:['Het hokje stond open.','Lotte had hem meegenomen.','Hij had geen eten.'],a:0,lezen:1},{v:'Wat doet Snuf als Lotte hem vindt?',b:T1,k:['Hij slaapt.','Hij eet een wortel.','Hij drinkt water.'],a:1,lezen:1}]},
 {titel:'E4-toets',items:[
  {v:'38 + 25 = …',a:63},{v:'71 − 36 = …',a:35},{v:'8 × 10 = …',a:80},{v:'35 : 5 = …',a:7},
  {v:'Hoe laat is het?',b:V.klok(9,15),k:['kwart over negen','kwart voor negen','kwart over drie'],a:0},{v:'Je hebt € 50. Je koopt een spel van € 35. Hoeveel houd je over?',a:15,p:'€'},{v:'… + 27 = 60',a:33},
  {v:'Waar gaat groep 4 naartoe?',b:T2,k:['naar het strand','naar de dierentuin','naar het bos'],a:1,lezen:1},{v:'Wat zien de kinderen als eerste?',b:T2,k:['de apen','de olifanten','de leeuwen'],a:1,lezen:1},{v:'Hoeveel uur zijn ze weg, van 8 uur tot 3 uur?',b:T2,a:7,e:'uur',lezen:1}]}
]);})();
