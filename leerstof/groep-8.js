/* Rekenmeester groep 8: het complete leerpad.
   Gebaseerd op het Rekenmeester leer- en oefenboek groep 8 (editie 2026).
   Velden per vraag: v = vraag, a = antwoord, e = eenheid achter het vak, p = teken ervoor (€),
   h = hint, u = uitleg na het antwoord, k = meerkeuze (a = nummer, vanaf 0),
   o = volgorde (goede volgorde), f = meerdere vakjes, x = moet precies in deze vorm, b = plaatje. */
(()=>{
const V=VIS;
const g='g',v='v',m='m',b='b',a='a';
LEERPAD.voegToe({
id:'groep-8',
titel:'Rekenmeester groep 8',
intro:'Leer, oefen en ga met vertrouwen naar de brugklas. 13 hoofdstukken, een eindtoets en een diploma.',
diploma:'Rekenkampioen',
bron:'Opgebouwd rond de vier rekendomeinen, met basis richting 1F en verdieping richting 1S. Eigen opgaven, geen officiële toets.',
domeinen:{g:{naam:'Getallen',kl:'#2340d0'},v:{naam:'Verhoudingen',kl:'#d9472b'},m:{naam:'Meten en meetkunde',kl:'#1a8f6a'},b:{naam:'Verbanden',kl:'#8a3ffc'},a:{naam:'Alle domeinen',kl:'#1f1c14'}},
hoofdstukken:[
/* 01 */{id:'01',d:g,titel:'Getallen, optellen & aftrekken',doel:'Ik kan grote en negatieve getallen lezen, afronden, optellen en aftrekken.',
 uitleg:['De plaats van een cijfer bepaalt zijn waarde. In 273.641 is de 7 gelijk aan 70.000.','Rond af: kijk naar het eerste cijfer dat wegvalt. Is het 5 of hoger? Rond naar boven af.','Bij cijferen zet je eenheden onder eenheden, tientallen onder tientallen. Wissel zo nodig een tiental om voor 10 eenheden.','Op een getallenlijn staan negatieve getallen links van nul. Naar rechts worden getallen groter.'],
 beeld:V.getallenlijn(-5,5),
 tip:'Schat je uitkomst. Een antwoord dat ver van je schatting ligt, verdient een extra controle.',
 voorbeelden:[
  {t:'4.782 + 1.659',s:[['Splits 1.659 in 1.600 + 59.'],['4.782 + 1.600 =',6382],['6.382 + 59 =',6441]],klaar:'Antwoord: 6.441.'},
  {t:'8.000 − 2.746',s:[['Reken via 2.750. Dat is makkelijker.'],['8.000 − 2.750 =',5250],['Je trok 4 te veel af. Tel 4 erbij: 5.250 + 4 =',5254]],klaar:'Antwoord: 5.254.'}],
 probeer:[
  {v:'Wat is de waarde van de 6 in 362.905?',a:60000,h:'Tel de plaatsen vanaf rechts: eenheden, tientallen, honderdtallen, duizendtallen, tienduizendtallen.',u:'De 6 staat op de plaats van de tienduizendtallen: 60.000.'},
  {v:'Rond 84.763 af op duizendtallen.',a:85000,h:'Kijk naar het cijfer van de honderdtallen. Is het 5 of hoger?',u:'Het honderdtal is 7, dus naar boven: 85.000.'},
  {v:'Het is −4 °C en het wordt 9 graden warmer. Hoe warm is het dan?',a:9-4,e:'°C',h:'Ga op de getallenlijn 9 stappen naar rechts vanaf −4.',b:V.getallenlijn(-5,5,-4),u:'Van −4 naar 0 zijn 4 stappen, dan nog 5: 5 °C.'},
  {v:'2.695 + 1.805 = …',a:4500,h:'2.695 + 5 = 2.700. Wat blijft er van 1.805 over?'}],
 oefenen:[
  {v:'6.485 + 2.796 = …',a:9281,h:'Splits: 6.485 + 2.800 en dan 4 eraf.'},
  {v:'14.307 + 8.654 = …',a:22961,h:'14.307 + 8.000, dan + 654.'},
  {v:'9.000 − 3.582 = …',a:5418,h:'Reken via 3.600: 9.000 − 3.600 = 5.400. Je trok 18 te veel af.'},
  {v:'26.104 − 8.967 = …',a:17137,h:'Reken via 9.000 en tel er daarna 33 bij.'},
  {v:'125.830 + 75.420 = …',a:201250,h:'Tel eerst de duizendtallen: 125.000 + 75.000.'},
  {v:'100.000 − 36.785 = …',a:63215,h:'Wat moet je bij 36.785 optellen om 100.000 te krijgen?'},
  {v:'Rond 48.596 af op honderdtallen.',a:48600,h:'Kijk naar het tiental: 9. Dat is 5 of hoger.'},
  {v:'Rond 649.320 af op tienduizendtallen.',a:650000,h:'Kijk naar het duizendtal: 9.'},
  {v:'Zet van klein naar groot.',o:['−7','−2','0','5'],h:'Hoe verder links op de getallenlijn, hoe kleiner.'},
  {v:'Welk getal ligt precies tussen 39.999 en 40.001?',a:40000,h:'Tel 1 op bij 39.999.'},
  {v:'27.450 + 9.995 − 1.200 = …',a:36245,h:'9.995 is 10.000 − 5.'},
  {v:'Vul in: 48.351 + … = 60.000',a:11649,h:'Reken 60.000 − 48.351. Spring eerst naar 48.400, dan naar 50.000.'}],
 toepassen:[
  {v:'Een museum heeft 18.746 bezoekers in mei en 22.385 in juni. Hoeveel bezoekers zijn dat samen?',a:41131,h:'Optellen: 18.746 + 22.385.',u:'18.746 + 22.385 = 41.131 bezoekers.'},
  {v:'Een school wil € 12.000 sparen. Er is € 7.895 binnen. Hoeveel ontbreekt er nog?',a:4105,p:'€',h:'12.000 − 7.895. Spring via 8.000.',u:'7.895 + 105 = 8.000 en dan nog 4.000: € 4.105.'},
  {v:"Het is 's ochtends −6 °C en 's middags 3 °C. Hoeveel graden is het warmer geworden?",a:9,e:'graden',b:V.getallenlijn(-6,4),h:'Tel de stappen van −6 naar 3 op de getallenlijn.',u:'Van −6 naar 0 is 6, van 0 naar 3 is 3. Samen 9 graden.'},
  {v:'Welke schatting klopt het best voor 6.089 + 3.912?',k:['A  8.000','B  10.000','C  12.000'],a:1,h:'Rond allebei af op duizendtallen.',u:'6.000 + 4.000 = 10.000.'}],
 fout:{v:'Ilias schrijft: 7.300 − 2.850 = 5.550. Wat is het goede antwoord?',a:4450,h:'Controleer met optellen: 2.850 + 5.550 is te veel.',u:'7.300 − 2.850 = 4.450. Controle: 4.450 + 2.850 = 7.300.'},
 kampioen:{v:'Twee getallen verschillen 3.750. Samen zijn ze 16.250. Welke getallen zijn het?',f:['groot','klein'],a:[10000,6250],h:'Haal het verschil eraf: 16.250 − 3.750. Wat overblijft zijn twee even grote stukken.',u:'16.250 − 3.750 = 12.500. De helft is 6.250. Het grote getal is 6.250 + 3.750 = 10.000.'}},

/* 02 */{id:'02',d:g,titel:'Vermenigvuldigen',doel:'Ik kan tafels gebruiken, grotere getallen vermenigvuldigen en slim rekenen.',
 uitleg:['Een keersom is herhaald optellen. 7 × 6 betekent 7 groepen van 6.','Splits een factor: 23 × 14 = 23 × 10 + 23 × 4.','Bij × 10, × 100 of × 1.000 schuiven de cijfers één, twee of drie plaatsen naar links.','Handig rekenen: × 99 kan met × 100 en daarna één keer het getal eraf.'],
 tip:'Splits in tientallen en eenheden. Vergeet de nul niet bij vermenigvuldigen met tientallen.',
 voorbeelden:[
  {t:'36 × 27',s:[['Splits 27 in 20 + 7.'],['36 × 20 =',720],['36 × 7 =',252],['720 + 252 =',972]]},
  {t:'48 × 25',s:[['25 × 4 =',100],['48 = 12 × 4, dus 48 × 25 = 12 × 100 =',1200]]}],
 probeer:[{v:'9 × 8 = …',a:72,h:'10 × 8 = 80, dan één 8 eraf.'},{v:'7 × 60 = …',a:420,h:'7 × 6 = 42, en dan × 10.'},{v:'32 × 15 = …',a:480,h:'32 × 10 + 32 × 5.'},{v:'125 × 40 = …',a:5000,h:'125 × 4 = 500, dan × 10.'}],
 oefenen:[
  {v:'12 × 8 = …',a:96,h:'10 × 8 + 2 × 8.'},{v:'16 × 7 = …',a:112,h:'10 × 7 + 6 × 7.'},{v:'48 × 6 = …',a:288,h:'40 × 6 + 8 × 6.'},{v:'204 × 5 = …',a:1020,h:'200 × 5 + 4 × 5.'},
  {v:'35 × 40 = …',a:1400,h:'35 × 4 = 140, dan × 10.'},{v:'54 × 23 = …',a:1242,h:'54 × 20 + 54 × 3.'},{v:'126 × 34 = …',a:4284,h:'126 × 30 + 126 × 4.'},{v:'308 × 16 = …',a:4928,h:'300 × 16 + 8 × 16.'},
  {v:'1.406 × 8 = …',a:11248,h:'1.400 × 8 + 6 × 8.'},{v:'72 × 99 = …',a:7128,h:'72 × 100 en dan 72 eraf.'},{v:'56 × 125 = …',a:7000,h:'8 × 125 = 1.000. En 56 = 7 × 8.'},{v:'… × 24 = 1.200',a:50,h:'Hoe vaak past 24 in 1.200? Denk aan 24 × 5 = 120.'}],
 toepassen:[
  {v:'Een sporthal heeft 18 rijen met 26 stoelen. Hoeveel stoelen zijn er?',a:468,h:'18 × 26 = 18 × 20 + 18 × 6.',u:'360 + 108 = 468 stoelen.'},
  {v:'Een school koopt 32 pakken met 125 vellen papier. Hoeveel vellen zijn dat?',a:4000,h:'8 × 125 = 1.000.',u:'32 = 4 × 8, dus 4 × 1.000 = 4.000 vellen.'},
  {v:'Een bezorger rijdt 47 km per werkdag. Hoeveel km rijdt hij in 23 werkdagen?',a:1081,e:'km',h:'47 × 20 + 47 × 3.',u:'940 + 141 = 1.081 km.'},
  {v:'Een festival verkoopt 185 tickets per dag, 14 dagen lang. Hoeveel tickets zijn dat precies?',a:2590,h:'Schat eerst: ongeveer 200 × 14 = 2.800. Reken dan 185 × 10 + 185 × 4.',u:'1.850 + 740 = 2.590 tickets. Dat ligt dicht bij de schatting.'}],
 fout:{v:'Iemand rekent: 56 × 32 = 56 × 3 + 56 × 2 = 280. Wat is het goede antwoord?',a:1792,h:'32 is 30 + 2, niet 3 + 2.',u:'56 × 30 = 1.680 en 56 × 2 = 112. Samen 1.792.'},
 kampioen:{v:'16 kratten bevatten elk 25 flesjes. Elk flesje bevat 250 ml. Hoeveel liter is dat samen?',a:100,e:'liter',h:'Reken eerst het aantal flesjes uit. Dan het aantal ml. 1 liter = 1.000 ml.',u:'16 × 25 = 400 flesjes. 400 × 250 ml = 100.000 ml = 100 liter.'}},

/* 03 */{id:'03',d:g,titel:'Delen',doel:'Ik kan grote getallen delen en in een situatie beslissen wat een rest betekent.',
 uitleg:['Delen is het omgekeerde van vermenigvuldigen. 84 : 7 = 12, want 12 × 7 = 84.','Splits het deeltal in handige stukken die je makkelijk kunt delen.','Bij delen met rest geldt: deeltal = deler × uitkomst + rest. De rest is kleiner dan de deler.','Bij bussen of dozen moet je soms naar boven afronden. Bij volle porties juist naar beneden.'],
 tip:'Gebruik bij grote deelsommen hapjes die je makkelijk kunt delen.',
 voorbeelden:[
  {t:'1.764 : 7',s:[['Splits 1.764 in 1.400 + 350 + 14.'],['1.400 : 7 =',200],['350 : 7 =',50],['14 : 7 =',2],['200 + 50 + 2 =',252]]},
  {t:'157 leerlingen, 24 per bus. Hoeveel bussen?',s:[['6 × 24 =',144],['Hoeveel leerlingen blijven er over? 157 − 144 =',13],['Voor die 13 is nog een bus nodig. Hoeveel bussen samen?',7]]}],
 probeer:[{v:'96 : 12 = …',a:8,h:'Welk getal keer 12 is 96?'},{v:'630 : 9 = …',a:70,h:'63 : 9 = 7.'},{v:'1.440 : 12 = …',a:120,h:'144 : 12 = 12.'},{v:'47 : 6 = … rest …',f:['','rest'],a:[7,5],h:'7 × 6 = 42. Hoeveel blijft er over?'}],
 oefenen:[
  {v:'84 : 7 = …',a:12,h:'Tafel van 7.'},{v:'156 : 12 = …',a:13,h:'12 × 13 = ?'},{v:'648 : 8 = …',a:81,h:'640 : 8 + 8 : 8.'},{v:'1.260 : 6 = …',a:210,h:'1.200 : 6 + 60 : 6.'},
  {v:'2.736 : 9 = …',a:304,h:'2.700 : 9 + 36 : 9.'},{v:'4.872 : 12 = …',a:406,h:'4.800 : 12 + 72 : 12.'},{v:'3.744 : 16 = …',a:234,h:'3.200 : 16 = 200. Wat blijft er over?'},{v:'6.552 : 18 = …',a:364,h:'5.400 : 18 = 300. Daarna 1.152 : 18.'},
  {v:'113 : 8 = … rest …',f:['','rest'],a:[14,1],h:'14 × 8 = 112.'},{v:'295 : 12 = … rest …',f:['','rest'],a:[24,7],h:'24 × 12 = 288.'},{v:'… : 15 = 48',a:720,h:'Keer andersom: 48 × 15.'},{v:'1.250 : 25 = …',a:50,h:'Hoe vaak past 25 in 100? En in 1.250?'}],
 toepassen:[
  {v:'Een drukker verdeelt 2.184 folders over 14 dozen. Hoeveel folders gaan er in elke doos?',a:156,h:'1.400 : 14 = 100. Daarna 784 : 14.',u:'100 + 50 + 6 = 156 folders per doos.'},
  {v:'Je hebt 137 stickers. In een zakje passen er 8. Hoeveel volle zakjes krijg je en hoeveel stickers houd je over?',f:['…zakjes','…over'],a:[17,1],h:'17 × 8 = 136.',u:'17 volle zakjes, en 1 sticker blijft over.'},
  {v:'Een theater zet 194 bezoekers aan tafels van 6. Hoeveel tafels zijn er minimaal nodig?',a:33,e:'tafels',h:'194 : 6 = 32 rest 2. Moeten die 2 ook zitten?',u:'32 tafels zijn vol en 2 mensen hebben nog een tafel nodig: 33 tafels.'},
  {v:'Een wandelaar loopt elke dag 18 km. Hoeveel hele dagen heeft hij nodig voor 157 km?',a:9,e:'dagen',h:'8 × 18 = 144. Is hij dan al klaar?',u:'Na 8 dagen is hij op 144 km. Hij heeft een 9e dag nodig.'}],
 fout:{v:'Iemand rekent: 89 : 7 = 11 rest 12. Wat is het goede antwoord?',f:['','rest'],a:[12,5],h:'De rest moet kleiner zijn dan 7.',u:'12 × 7 = 84 en 89 − 84 = 5. Dus 12 rest 5.'},
 kampioen:{v:'2.880 kralen gaan in zakjes van 5. Er gaan 24 zakjes in een doos. Hoeveel volle dozen krijg je?',a:24,e:'dozen',h:'Hoeveel kralen gaan er in één doos?',u:'Eén doos = 24 × 5 = 120 kralen. 2.880 : 120 = 24 dozen.'}},

/* 04 */{id:'04',d:g,titel:'Breuken',doel:'Ik kan breuken vergelijken, vereenvoudigen, optellen, aftrekken en een deel berekenen.',
 uitleg:['De noemer (onder) zegt in hoeveel gelijke delen het geheel is verdeeld. De teller (boven) zegt hoeveel delen je hebt.','Vereenvoudig door teller én noemer door hetzelfde getal te delen.','Maak noemers gelijk vóór optellen of aftrekken. Tel daarna alleen de tellers op of trek ze af.','Een breuk van een aantal: deel eerst door de noemer en vermenigvuldig daarna met de teller.'],
 beeld:V.strook(),
 tip:'Stel je voor dat twee breuken stukken van even grote repen zijn. Een breuk typ je zo: 3/4. Een gemengd getal zo: 1 3/4.',
 voorbeelden:[
  {t:'2/3 + 1/4',s:[['Maak de noemers gelijk. 12 past bij 3 én bij 4.'],['2/3 = …/12',8],['1/4 = …/12',3],['8/12 + 3/12 =','11/12']]},
  {t:'3/5 van 45',s:[['Deel eerst door de noemer: 45 : 5 =',9],['Keer de teller: 3 × 9 =',27]]}],
 probeer:[
  {v:'Vereenvoudig 8/12.',a:'2/3',x:1,h:'Deel teller en noemer allebei door 4.'},
  {v:'Welke breuk is groter?',k:['3/4','2/3'],a:0,h:'Maak de noemers gelijk: twaalfden.',u:'3/4 = 9/12 en 2/3 = 8/12.'},
  {v:'1/6 + 2/6 = … (vereenvoudig)',a:'1/2',x:1,h:'1/6 + 2/6 = 3/6. Kan dat eenvoudiger?'},
  {v:'2/5 van 35 = …',a:14,h:'35 : 5 = 7, dan × 2.'}],
 oefenen:[
  {v:'Vereenvoudig 12/18.',a:'2/3',x:1,h:'Deel allebei door 6.'},
  {v:'Vul in: 3/4 = …/20',a:15,h:'4 × 5 = 20. Doe de teller ook × 5.'},
  {v:'Zet van klein naar groot.',o:['1/3','1/2','5/6'],h:'Maak er zesden van.'},
  {v:'5/8 − 1/8 = …',a:'1/2',h:'Gelijke noemers: trek alleen de tellers af.'},
  {v:'2/5 + 1/10 = …',a:'1/2',h:'2/5 = 4/10.'},
  {v:'3/4 − 1/6 = …',a:'7/12',h:'Maak twaalfden: 9/12 − 2/12.'},
  {v:'1 1/4 + 2/3 = …',a:'1 11/12',h:'1/4 = 3/12 en 2/3 = 8/12.'},
  {v:'2 1/5 − 3/5 = …',a:'1 3/5',h:'Schrijf 2 1/5 als 11/5.'},
  {v:'7/9 van 81 = …',a:63,h:'81 : 9 = 9, dan × 7.'},
  {v:'3 × 2/7 = …',a:'6/7',h:'Keer alleen de teller.'},
  {v:'Schrijf 11/4 als gemengd getal.',a:'2 3/4',x:1,h:'Hoe vaak past 4 in 11? Wat blijft over?'},
  {v:'2/3 × 3/5 = …',a:'2/5',h:'Teller keer teller, noemer keer noemer. Vereenvoudig daarna.'}],
 toepassen:[
  {v:'Een klas van 30 leerlingen kiest een sport. 2/5 kiest basketbal. Hoeveel leerlingen zijn dat?',a:12,e:'leerlingen',h:'30 : 5, dan × 2.',u:'30 : 5 = 6 en 2 × 6 = 12.'},
  {v:'Van een pad van 12 km is 7/8 afgelegd. Hoeveel km moet je nog?',a:1.5,e:'km',h:'Er is nog 1/8 over.',u:'1/8 van 12 km = 12 : 8 = 1,5 km.'},
  {v:'Een fles is voor 3/4 gevuld. Er zit 900 ml in. Hoeveel ml past er in de hele fles?',a:1200,e:'ml',h:'3/4 is 900 ml. Hoeveel is 1/4?',u:'1/4 = 900 : 3 = 300 ml. De hele fles = 4 × 300 = 1.200 ml.'},
  {v:"Saar heeft 45 van de 120 pagina's gelezen. Aziz 36 van de 80. Wie heeft het grootste deel gelezen?",k:['Saar','Aziz','Ze zijn gelijk'],a:1,h:'Maak er procenten of kommagetallen van.',u:'Saar: 45/120 = 0,375. Aziz: 36/80 = 0,45. Aziz heeft meer gelezen.'}],
 fout:{v:'Iemand schrijft: 1/3 + 1/4 = 2/7. Wat is het goede antwoord?',a:'7/12',h:'Tellers en noemers mag je niet zomaar optellen. Maak eerst gelijke noemers.',u:'1/3 = 4/12 en 1/4 = 3/12. Samen 7/12.'},
 kampioen:{v:'Van een bak appels wordt eerst 1/4 verkocht en daarna 1/3 van wat over is. Welk deel van alle appels blijft over?',a:'1/2',h:'Na de eerste keer is 3/4 over. Wat is 1/3 van 3/4?',u:'1/3 van 3/4 = 1/4. Verkocht: 1/4 + 1/4 = 1/2. Over: 1/2.'}},

/* 05 */{id:'05',d:v,titel:'Procenten',doel:'Ik kan percentages omzetten, een deel berekenen en rekenen met korting of stijging.',
 uitleg:['Procent betekent per honderd. 1% = 1/100 = 0,01.','Handige ankers: 10% = 1/10, 25% = 1/4, 50% = 1/2 en 75% = 3/4.','Bereken 1% door het geheel door 100 te delen. Vermenigvuldig daarna met het percentage.','Bij 15% korting betaal je 85% van de oude prijs. Bij 15% stijging wordt het 115%.'],
 beeld:V.honderd(25)+'<p style="text-align:center;margin-top:8px">25 van de 100 vakjes: 25% = 25/100 = 1/4 = 0,25</p>',
 tip:'Bepaal steeds welk getal 100% is.',
 voorbeelden:[
  {t:'35% van 240',s:[['10% van 240 =',24],['30% = 3 × 24 =',72],['5% is de helft van 10% =',12],['72 + 12 =',84]]},
  {t:'Een koptelefoon van € 80 met 15% korting',s:[['10% van 80 =',8],['5% van 80 =',4],['De korting is 8 + 4 =',12,'euro'],['Je betaalt 80 − 12 =',68,'euro']]}],
 probeer:[{v:'50% van 86 = …',a:43,h:'50% is de helft.'},{v:'Schrijf 0,35 als percentage.',a:35,e:'%',h:'0,35 = 35/100.'},{v:'20% van 150 = …',a:30,h:'10% = 15.'},{v:'€ 90 met 10% korting kost …',a:81,p:'€',h:'10% van 90 = 9.'}],
 oefenen:[
  {v:'10% van 470 = …',a:47,h:'Deel door 10.'},{v:'25% van 132 = …',a:33,h:'25% = 1/4.'},{v:'5% van 360 = …',a:18,h:'10% = 36. 5% is de helft.'},{v:'15% van 260 = …',a:39,h:'10% + 5%.'},
  {v:'35% van 180 = …',a:63,h:'30% + 5%.'},{v:'80% van 95 = …',a:76,h:'100% − 20%.'},{v:'Schrijf 3/5 als percentage.',a:60,e:'%',h:'3/5 = 6/10.'},{v:'Schrijf 0,08 als percentage.',a:8,e:'%',h:'0,08 = 8/100.'},
  {v:'18 van de 60 is …%',a:30,e:'%',h:'18/60 = 3/10.'},{v:'€ 90 met 20% korting = …',a:72,p:'€',h:'Je betaalt 80%.'},{v:'€ 150 met 8% stijging = …',a:162,p:'€',h:'1% = 1,50. 8% = 12.'},{v:'120% van 75 = …',a:90,h:'100% + 20%.'}],
 toepassen:[
  {v:'Een gamingmuis kost € 52. Er is 25% korting. Wat betaal je?',a:39,p:'€',h:'25% = 1/4. Je betaalt 3/4.',u:'52 : 4 = 13 korting. 52 − 13 = € 39.'},
  {v:'Van de 180 leerlingen neemt 35% een lunch mee. Hoeveel leerlingen zijn dat?',a:63,h:'10% = 18. Dan 30% en 5%.',u:'54 + 9 = 63 leerlingen.'},
  {v:'Een sportclub had 240 leden en groeit met 15%. Hoeveel leden zijn er nu?',a:276,h:'15% van 240 = 24 + 12.',u:'240 + 36 = 276 leden.'},
  {v:'Een boek kost eerst € 24 en nu € 18. Hoeveel procent korting is dat?',a:25,e:'%',h:'Hoeveel euro is de korting? Welk deel van 24 is dat?',u:'De korting is € 6. 6/24 = 1/4 = 25%.'}],
 fout:{v:'Iemand zegt: 30% korting op € 70 betekent dat je € 21 betaalt. Wat betaal je echt?',a:49,p:'€',h:'€ 21 is de korting, niet de prijs.',u:'30% van 70 = 21 korting. Je betaalt 70 − 21 = € 49.'},
 kampioen:{v:'Een prijs van € 100 stijgt 20% en daalt daarna 20%. Wat is de eindprijs?',a:96,p:'€',h:'Na de stijging is 100% een ander getal geworden.',u:'100 + 20 = 120. 20% van 120 = 24. 120 − 24 = € 96.'}},

/* 06 */{id:'06',d:g,titel:'Kommagetallen',doel:'Ik kan kommagetallen vergelijken, afronden en ermee rekenen.',
 uitleg:['Na de komma staan tienden, honderdsten en duizendsten. 0,304 = 3 tienden en 4 duizendsten.','Vergelijk getallen door zo nodig nullen achteraan te zetten: 0,8 = 0,80 is groter dan 0,79.','Bij optellen en aftrekken zet je de komma\'s onder elkaar.','Bij × 10 wordt het getal tien keer zo groot. Bij : 10 tien keer zo klein. Schat waar de komma hoort.'],
 beeld:V.tabel([['tiental','eenheid',',','tiende','honderdste','duizendste'],['1','2',',','3','0','4']],false),
 tip:'Schrijf een extra nul achter de komma als dat vergelijken of rekenen makkelijker maakt.',
 voorbeelden:[
  {t:'12,5 − 3,78',s:[['Schrijf 12,5 als 12,50.'],['12,50 − 3,78 =',8.72],['Controle: 8,72 + 3,78 =',12.5]]},
  {t:'2,4 × 3,5',s:[['Reken eerst zonder komma: 24 × 35 =',840],['Samen hebben de getallen twee cijfers na de komma. 840 : 100 =',8.4]]}],
 probeer:[{v:'Welke is groter?',k:['0,62','0,7'],a:1,h:'Schrijf 0,7 als 0,70.'},{v:'Rond 6,487 af op twee decimalen.',a:6.49,h:'Kijk naar het derde cijfer na de komma.'},{v:'7,2 + 0,85 = …',a:8.05,h:'Schrijf 7,20 + 0,85.'},{v:'0,46 × 100 = …',a:46,h:'De komma schuift twee plaatsen.'}],
 oefenen:[
  {v:'8,75 + 3,6 = …',a:12.35,h:'3,6 = 3,60.'},{v:'24,5 − 8,76 = …',a:15.74,h:'24,50 − 8,76.'},{v:'0,875 + 2,09 = …',a:2.965,h:'2,09 = 2,090.'},{v:'10 − 0,385 = …',a:9.615,h:'10 = 10,000.'},
  {v:'5,37 × 10 = …',a:53.7,h:'Eén plaats opschuiven.'},{v:'82,4 : 100 = …',a:.824,h:'Twee plaatsen terug.'},{v:'4,8 × 6 = …',a:28.8,h:'48 × 6 = 288.'},{v:'1,25 × 8 = …',a:10,h:'125 × 8 = 1.000.'},
  {v:'3,2 × 1,5 = …',a:4.8,h:'32 × 15 = 480. Twee cijfers achter de komma.'},{v:'9,6 : 4 = …',a:2.4,h:'96 : 4 = 24.'},{v:'6,3 : 0,7 = …',a:9,h:'Hoe vaak past 0,7 in 6,3? Denk aan 63 : 7.'},{v:'Zet van klein naar groot.',o:['2,09','2,19','2,9'],h:'Schrijf ze met twee decimalen: 2,09, 2,90, 2,19.'}],
 toepassen:[
  {v:'Een hardloper loopt 3,85 km en later 4,7 km. Hoeveel km is dat samen?',a:8.55,e:'km',h:'4,7 = 4,70.',u:'3,85 + 4,70 = 8,55 km.'},
  {v:'Een plank van 5 m wordt 1,68 m korter gemaakt. Hoe lang is hij nog?',a:3.32,e:'m',h:'5,00 − 1,68.',u:'5,00 − 1,68 = 3,32 m.'},
  {v:'Een fles bevat 0,75 l. Hoeveel liter zit er in 12 flessen?',a:9,e:'liter',h:'4 flessen is 3 liter.',u:'12 × 0,75 = 9 liter.'},
  {v:'Welke afstand is het grootst?',k:['A  1,09 km','B  1,9 km','C  1,19 km'],a:1,h:'Schrijf ze met twee decimalen.',u:'1,90 is groter dan 1,19 en 1,09.'}],
 fout:{v:'Iemand schrijft: 4,8 + 0,26 = 0,74. Wat is het goede antwoord?',a:5.06,h:'Zet de komma\'s onder elkaar: 4,80 + 0,26.',u:'4,80 + 0,26 = 5,06. De fout: de komma\'s stonden niet onder elkaar.'},
 kampioen:{v:'Een lint van 8,4 m wordt in stukken van 0,35 m geknipt. Hoeveel stukken krijg je?',a:24,e:'stukken',h:'Reken in centimeters: 840 : 35.',u:'840 cm : 35 cm = 24 stukken.'}},

/* 07 */{id:'07',d:v,titel:'Verhoudingen & schaal',doel:'Ik kan verhoudingstabellen invullen, recepten aanpassen en op schaal rekenen.',
 uitleg:['Bij een verhouding blijft de verhouding tussen twee hoeveelheden gelijk.','Maak een verhoudingstabel: doe boven en onder steeds dezelfde keer- of deelsom.','De schaal 1 : 50.000 betekent dat 1 cm op de kaart in het echt 50.000 cm is.','Vergelijk aanbiedingen door terug te rekenen naar 1 stuk, 1 kg of 1 uur.'],
 beeld:V.tabel([['Aantal kaartjes','4','1','6'],['Prijs in €','18','4,50','27']]),
 tip:'Reken eerst naar één als je niet meteen ziet hoe je verder kunt.',
 voorbeelden:[
  {t:'4 kaartjes kosten € 18. Wat kosten er 6?',b:V.tabel([['Aantal kaartjes','4','1','6'],['Prijs in €','18','?','?']]),s:[['1 kaartje kost 18 : 4 =',4.5,'euro'],['6 kaartjes kosten 6 × 4,50 =',27,'euro']]},
  {t:'Kaart met schaal 1 : 25.000. Afstand op de kaart: 6 cm',s:[['In het echt: 6 × 25.000 =',150000,'cm'],['150.000 cm =',1500,'m'],['1.500 m =',1.5,'km']]}],
 probeer:[{v:'3 broodjes kosten € 7,50. Wat kosten er 8?',a:20,p:'€',h:'Eén broodje kost 7,50 : 3.'},{v:'2 : 7 = 6 : …',a:21,h:'2 × 3 = 6.'},{v:'Voor 4 personen gebruik je 240 g rijst. Hoeveel voor 6 personen?',a:360,e:'g',h:'Voor 2 personen is het 120 g.'},{v:'Schaal 1 : 100.000. 2 cm op de kaart = … km',a:2,e:'km',h:'100.000 cm = 1 km.'}],
 oefenen:[
  {v:'4 : 9 = 12 : …',a:27,h:'4 × 3 = 12.'},{v:'5 : 8 = … : 32',a:20,h:'8 × 4 = 32.'},{v:'6 flessen kosten € 9. Wat kost één fles?',a:1.5,p:'€',h:'9 : 6.'},{v:'2 kg meel kost € 5,60. Wat kost 3 kg?',a:8.4,p:'€',h:'1 kg = 2,80.'},
  {v:'3 liter is genoeg voor 12 bekers. Hoeveel liter heb je nodig voor 20 bekers?',a:5,e:'liter',h:'1 liter = 4 bekers.'},{v:'Voor 8 wraps heb je 320 g vulling. Hoeveel voor 14 wraps?',a:560,e:'g',h:'1 wrap = 40 g.'},{v:'1 deel siroop op 5 delen water. Hoeveel water bij 80 ml siroop?',a:400,e:'ml',h:'5 × zoveel.'},{v:'Schaal 1 : 10.000. 7 cm = … m',a:700,e:'m',h:'7 × 10.000 = 70.000 cm.'},
  {v:'Schaal 1 : 200.000. 3,5 cm = … km',a:7,e:'km',h:'1 cm = 2 km.'},{v:'Een model op schaal 1 : 50. 8 cm op het model = … m',a:4,e:'m',h:'8 × 50 = 400 cm.'},{v:'Vereenvoudig de verhouding 24 : 36.',f:['',':'],a:[2,3],h:'Deel allebei door 12.',u:'24 : 36 = 2 : 3.'},{v:'Een fietser rijdt 18 km in 1 uur. Hoeveel km in 2,5 uur?',a:45,e:'km',h:'2 uur = 36 km, een half uur = 9 km.'}],
 toepassen:[
  {v:'Een recept voor 5 personen heeft 350 g rijst. Hoeveel rijst heb je nodig voor 8 personen?',a:560,e:'g',h:'Eén persoon: 350 : 5.',u:'350 : 5 = 70 g. 8 × 70 = 560 g.'},
  {v:'Een plattegrond heeft schaal 1 : 250. Een plein is 12 cm lang op papier. Hoe lang is het echt?',a:30,e:'m',h:'12 × 250 cm. Hoeveel meter is dat?',u:'12 × 250 = 3.000 cm = 30 m.'},
  {v:'Limonade: 2 delen siroop op 7 delen water. Hoeveel water hoort bij 300 ml siroop?',a:1050,e:'ml',h:'1 deel = 300 : 2.',u:'1 deel = 150 ml. 7 × 150 = 1.050 ml.'},
  {v:'Pakket A: 4 rollen voor € 7,20. Pakket B: 6 rollen voor € 10,20. Welk pakket is per rol goedkoper?',k:['Pakket A','Pakket B','Ze zijn even duur'],a:1,h:'Reken de prijs voor één rol uit.',u:'A: 7,20 : 4 = € 1,80. B: 10,20 : 6 = € 1,70. B is goedkoper.'}],
 fout:{v:'Iemand zegt: bij schaal 1 : 50.000 is 4 cm op de kaart 200 km in het echt. Hoeveel km is het echt?',a:2,e:'km',h:'4 × 50.000 = 200.000 cm. Hoeveel km is dat?',u:'200.000 cm = 2.000 m = 2 km.'},
 kampioen:{v:'Een afstand is in het echt 9 km. Op de kaart is die 6 cm. Wat is de schaal?',a:150000,p:'1 :',h:'9 km is 900.000 cm. Hoeveel cm in het echt is 1 cm op de kaart?',u:'900.000 : 6 = 150.000. De schaal is 1 : 150.000.'}},

/* 08 */{id:'08',d:v,titel:'Geldrekenen',doel:'Ik kan prijzen vergelijken, wisselgeld uitrekenen, aanbiedingen beoordelen en budgetteren.',
 uitleg:['€ 1 = 100 cent. Schrijf bedragen met twee cijfers achter de komma, zoals € 3,50.','Totale kosten = aantal × prijs per stuk. Wisselgeld = betaald bedrag − kosten.','Prijs per stuk = totaalprijs : aantal. Vergelijk dezelfde eenheden.','Bij een budget houd je bij wat binnenkomt, wat je betaalt en wat overblijft.'],
 tip:'Zet alle bedragen onder elkaar en trek pas aan het eind de kosten af.',
 voorbeelden:[
  {t:'3 schriften van € 2,45 en een pen van € 1,80. Je betaalt met € 10.',s:[['3 × 2,45 =',7.35,'euro'],['7,35 + 1,80 =',9.15,'euro'],['Wisselgeld: 10 − 9,15 =',.85,'euro']]},
  {t:'750 g appels bij € 2,40 per kg',s:[['750 g = 3/4 kg.'],['1/4 kg kost 2,40 : 4 =',.6,'euro'],['3/4 kg kost 3 × 0,60 =',1.8,'euro']]}],
 probeer:[{v:'€ 20 − € 13,65 = …',a:6.35,p:'€',h:'13,65 + 0,35 = 14.'},{v:'4 pennen van € 1,75 kosten …',a:7,p:'€',h:'2 pennen = 3,50.'},{v:'€ 8,40 : 6 = …',a:1.4,p:'€',h:'840 cent : 6.'},{v:'Je spaart 5 weken € 6,50. Hoeveel heb je dan?',a:32.5,p:'€',h:'5 × 6 + 5 × 0,50.'}],
 oefenen:[
  {v:'€ 7,85 + € 12,95 = …',a:20.8,p:'€',h:'12,95 is bijna 13.'},{v:'€ 50 − € 27,45 = …',a:22.55,p:'€',h:'Spring van 27,45 naar 28, dan naar 50.'},{v:'6 × € 3,25 = …',a:19.5,p:'€',h:'6 × 3 + 6 × 0,25.'},{v:'€ 36 : 8 = …',a:4.5,p:'€',h:'32 : 8 = 4. Wat blijft over?'},
  {v:'3,5 kg à € 2 per kg = …',a:7,p:'€',h:'3,5 × 2.'},{v:'Melk kost € 2,60 per liter. Wat kost 500 ml?',a:1.3,p:'€',h:'500 ml is een halve liter.'},{v:'€ 45 met 20% korting = …',a:36,p:'€',h:'10% = 4,50.'},{v:'3 voor € 12. Wat kost één?',a:4,p:'€',h:'12 : 3.'},
  {v:'€ 125 + 8 × € 7,50 = …',a:185,p:'€',h:'Eerst keer, dan plus.'},{v:'€ 30 − 2 × € 8,95 = …',a:12.1,p:'€',h:'2 × 8,95 = 17,90.'},{v:'4 stuks kosten € 9,80. Wat kost één?',a:2.45,p:'€',h:'9,80 : 2 : 2.'},{v:'€ 48 voor 6 uur werk. Hoeveel is dat per uur?',a:8,p:'€',h:'48 : 6.'}],
 toepassen:[
  {v:'Je hebt € 60. Je bestelt twee boeken van € 18,95 en betaalt € 3,50 bezorgkosten. Hoeveel houd je over?',a:18.6,p:'€',h:'Kosten: 2 × 18,95 + 3,50.',u:'37,90 + 3,50 = 41,40. 60 − 41,40 = € 18,60.'},
  {v:'Een filmavond kost € 9,25 per persoon. Wat betaal je voor 4 personen plus € 6,50 popcorn?',a:43.5,p:'€',h:'4 × 9,25 = 37.',u:'37 + 6,50 = € 43,50.'},
  {v:'Pak A: 400 g voor € 2,00. Pak B: 600 g voor € 2,70. Welk pak is per 100 g goedkoper?',k:['Pak A','Pak B','Even duur'],a:1,h:'Reken uit wat 100 g kost bij elk pak.',u:'A: 2,00 : 4 = € 0,50. B: 2,70 : 6 = € 0,45. Pak B.'},
  {v:'Je wilt € 145 sparen. Je hebt al € 52 en spaart € 8 per week. Hoeveel weken heb je minimaal nodig?',a:12,e:'weken',h:'Hoeveel mis je nog? Hoe vaak past 8 daarin?',u:'145 − 52 = 93. 11 weken = 88 is te weinig, dus 12 weken.'}],
 fout:{v:'Iemand rekent: 2 kaartjes van € 12,50 plus € 4 reserveringskosten (per bestelling) = € 33. Wat is het goede bedrag?',a:29,p:'€',h:'De € 4 betaal je maar één keer.',u:'2 × 12,50 = 25. Plus 4 = € 29.'},
 kampioen:{v:'Je koopt 3 artikelen van € 18. Eén artikel is half geld. Daarna krijg je nog € 5 kassakorting. Wat betaal je?',a:40,p:'€',h:'3 × 18, min de helft van één artikel, min 5.',u:'54 − 9 = 45. 45 − 5 = € 40.'}},

/* 09 */{id:'09',d:m,titel:'Meten & maten',doel:'Ik kan lengte, gewicht, inhoud en oppervlakte omrekenen.',
 uitleg:['Lengte: km, hm, dam, m, dm, cm, mm. Eén stap naar rechts is × 10, naar links : 10.','Gewicht: kg, hg, dag, g. 1 kg = 1.000 g.','Inhoud: 1 l = 1.000 ml en 1 dl = 100 ml. Ook: 1 dm³ = 1 l en 1 cm³ = 1 ml.','Bij vierkante maten (m², cm²) is elke stap × 100. Bij kubieke maten (m³, dm³) × 1.000.'],
 beeld:V.maten(),
 tip:'Schrijf de begin- en de eindeenheid op. Tel dan de stappen.',
 voorbeelden:[
  {t:'2,75 km omrekenen naar meter',s:[['1 km = … m',1000],['2,75 × 1.000 =',2750,'m']]},
  {t:'3,5 m² omrekenen naar cm²',s:[['1 m = 100 cm, dus 1 m² = 100 × 100 =',10000,'cm²'],['3,5 × 10.000 =',35000,'cm²']]}],
 probeer:[{v:'4,2 kg = … g',a:4200,e:'g',h:'× 1.000.'},{v:'560 cm = … m',a:5.6,e:'m',h:': 100.'},{v:'1,8 l = … ml',a:1800,e:'ml',h:'× 1.000.'},{v:'250 cm² = … dm²',a:2.5,e:'dm²',h:'Bij vierkante maten is één stap 100.'}],
 oefenen:[
  {v:'0,85 km = … m',a:850,e:'m'},{v:'32 dm = … m',a:3.2,e:'m',h:'10 dm = 1 m.'},{v:'7,4 cm = … mm',a:74,e:'mm',h:'1 cm = 10 mm.'},{v:'3.650 g = … kg',a:3.65,e:'kg',h:': 1.000.'},
  {v:'0,06 kg = … g',a:60,e:'g',h:'× 1.000.'},{v:'5,5 g = … mg',a:5500,e:'mg',h:'1 g = 1.000 mg.'},{v:'2,7 l = … cl',a:270,e:'cl',h:'1 l = 100 cl.'},{v:'0,45 l = … ml',a:450,e:'ml'},
  {v:'650 ml = … l',a:.65,e:'l'},{v:'1,6 m² = … cm²',a:16000,e:'cm²',h:'1 m² = 10.000 cm².'},{v:'3.500 cm³ = … l',a:3.5,e:'l',h:'1.000 cm³ = 1 l.'},{v:'0,4 m³ = … l',a:400,e:'l',h:'1 m³ = 1.000 dm³ = 1.000 l.'}],
 toepassen:[
  {v:'Een tas weegt 1,25 kg. Je doet er boeken van 870 g bij. Hoeveel gram weegt alles?',a:2120,e:'g',h:'Maak eerst gram van 1,25 kg.',u:'1.250 + 870 = 2.120 g.'},
  {v:'Een kan bevat 2,4 l. Je schenkt 7 glazen van 250 ml vol. Hoeveel ml blijft er over?',a:650,e:'ml',h:'2,4 l = 2.400 ml.',u:'7 × 250 = 1.750 ml. 2.400 − 1.750 = 650 ml.'},
  {v:'Je loopt 1,8 km naar school en 650 m naar de sporthal. Hoeveel meter is dat samen?',a:2450,e:'m',h:'1,8 km = 1.800 m.',u:'1.800 + 650 = 2.450 m.'},
  {v:'Een regenton bevat 0,35 m³ water. Hoeveel liter is dat?',a:350,e:'liter',h:'1 m³ = 1.000 l.',u:'0,35 × 1.000 = 350 liter.'}],
 fout:{v:'Iemand schrijft: 5 m² = 500 cm². Hoeveel cm² is het echt?',a:50000,e:'cm²',h:'1 m² = 100 × 100 cm².',u:'5 × 10.000 = 50.000 cm². De fout: bij m² is de stap 100 × 100, niet 100.'},
 kampioen:{v:'In een doos passen 24 flesjes van 330 ml. Hoeveel liter zit er in 15 volle dozen?',a:118.8,e:'liter',h:'Eerst ml per doos, dan liter per doos.',u:'24 × 330 = 7.920 ml = 7,92 l. 15 × 7,92 = 118,8 liter.'}},

/* 10 */{id:'10',d:m,titel:'Tijd & snelheid',doel:'Ik kan tijdsduur berekenen en afstand, tijd en snelheid verbinden.',
 uitleg:['1 uur = 60 minuten. 1 minuut = 60 seconden. Een kwartier = 15 minuten.','Reken een tijdsduur via het volgende hele uur.','Afstand = snelheid × tijd. Bij km/u moet de tijd in uren staan.','Snelheid = afstand : tijd. Tijd = afstand : snelheid.'],
 beeld:V.klok(14,45)+'<p style="text-align:center;margin-top:8px">14:45 = kwart voor drie. 15 min = 1/4 uur = 0,25 uur.</p>',
 tip:'Minuten zijn geen honderdsten van een uur: 0,25 uur is 15 minuten. Een tijd typ je zo: 15:12.',
 voorbeelden:[
  {t:'Hoe lang is het van 13:47 tot 15:12?',s:[['Van 13:47 tot 14:00 zijn … minuten',13],['Van 14:00 tot 15:00 is 60 minuten. Van 15:00 tot 15:12 is … minuten',12],['Samen: 13 + 60 + 12 =',85,'min'],['85 minuten = 1 uur en … minuten',25]]},
  {t:'Je fietst 40 minuten met 18 km/u',s:[['40 minuten = 2/3 uur.'],['18 : 3 × 2 =',12,'km']]}],
 probeer:[{v:'2 uur 15 min = … min',a:135,e:'min',h:'2 × 60 + 15.'},{v:'16:45 + 50 min = …',a:'17:35',h:'Na 15 minuten is het 17:00.'},{v:'Hoe lang duurt het van 10:25 tot 12:10?',f:['…uur','…min'],a:[1,45],h:'Van 10:25 naar 11:25 is 1 uur.'},{v:'24 km in 2 uur. Hoe snel is dat?',a:12,e:'km/u',h:'24 : 2.'}],
 oefenen:[
  {v:'3 uur 20 min = … min',a:200,e:'min'},{v:'1,5 uur = … min',a:90,e:'min',h:'0,5 uur is een half uur.'},{v:'240 seconden = … min',a:4,e:'min',h:': 60.'},{v:'09:48 + 37 min = …',a:'10:25',h:'Na 12 minuten is het 10:00.'},
  {v:'14:05 − 55 min = …',a:'13:10',h:'55 minuten is 1 uur min 5 minuten.'},{v:'23:40 + 65 min = …',a:'00:45',h:'Na 20 minuten is het middernacht: 00:00.'},{v:'Hoe lang duurt het van 08:55 tot 11:20?',f:['…uur','…min'],a:[2,25],h:'08:55 naar 09:00 is 5 minuten.'},{v:'48 km/u × 2 uur = … km',a:96,e:'km'},
  {v:'60 km/u, 15 minuten lang = … km',a:15,e:'km',h:'15 minuten = 1/4 uur.'},{v:'120 km in 1,5 uur = … km/u',a:80,e:'km/u',h:'In een half uur: 40 km.'},{v:'36 km fietsen met 12 km/u duurt … uur',a:3,e:'uur',h:'36 : 12.'},{v:'12 km in 45 min = … km/u',a:16,e:'km/u',h:'45 min = 3/4 uur. Hoeveel in 15 min?'}],
 toepassen:[
  {v:'Een trein vertrekt om 08:42 en komt om 10:06 aan. Hoe lang duurt de reis?',f:['…uur','…min'],a:[1,24],h:'08:42 naar 09:42 is 1 uur.',u:'08:42 → 09:42 = 1 uur. 09:42 → 10:06 = 24 min.'},
  {v:'Een training duurt 75 minuten en moet om 17:20 klaar zijn. Hoe laat begint de training?',a:'16:05',h:'75 minuten = 1 uur en 15 minuten.',u:'17:20 − 1 uur = 16:20. Nog 15 minuten terug: 16:05.'},
  {v:'Een wandelaar loopt 5 km/u. Hoe ver komt hij in 1 uur en 42 minuten?',a:8.5,e:'km',h:'1 uur 42 min = 1,7 uur. (42 : 60 = 0,7)',u:'5 × 1,7 = 8,5 km.'},
  {v:'Een fietser rijdt 27 km in anderhalf uur. Wat is zijn gemiddelde snelheid?',a:18,e:'km/u',h:'In een half uur rijdt hij 27 : 3.',u:'27 : 1,5 = 18 km/u.'}],
 fout:{v:'Iemand schrijft: 1 uur en 30 minuten = 1,30 uur. Hoeveel uur is het echt?',a:1.5,e:'uur',h:'30 minuten is een half uur.',u:'1 uur en 30 min = 1,5 uur.'},
 kampioen:{v:'Je fietst 12 km met 16 km/u, rust 15 minuten en fietst 12 km terug met 12 km/u. Hoe lang duurt alles?',f:['…uur','…min'],a:[2,0],h:'Heen: 12 : 16 uur. Terug: 12 : 12 uur.',u:'Heen 45 min, rust 15 min, terug 60 min. Samen 2 uur.'}},

/* 11 */{id:'11',d:m,titel:'Meetkunde',doel:'Ik kan omtrek, oppervlakte en inhoud berekenen en vormen herkennen.',
 uitleg:['Omtrek is de lengte rondom. Rechthoek: 2 × (lengte + breedte).','Oppervlakte rechthoek = lengte × breedte. Driehoek = basis × hoogte : 2.','Inhoud balk = lengte × breedte × hoogte. Schrijf cm³, dm³ of m³.','Een rechte hoek is 90°, een gestrekte hoek 180°. Bij coördinaten lees je eerst x (opzij), dan y (omhoog).'],
 beeld:V.rechthoek(9,4),
 tip:'Maak een schets en schrijf alle maten erbij. Deel lastige vormen op in rechthoeken.',
 voorbeelden:[
  {t:'Rechthoek: 9 m lang, 4 m breed',b:V.rechthoek(9,4),s:[['Omtrek = 2 × (9 + 4) =',26,'m'],['Oppervlakte = 9 × 4 =',36,'m²']]},
  {t:'Bak: 40 cm × 25 cm × 20 cm',s:[['Inhoud = 40 × 25 × 20 =',20000,'cm³'],['1.000 cm³ = 1 l. Dus de bak is … liter',20]]}],
 probeer:[{v:'Een vierkant heeft zijden van 6 cm. Wat is de omtrek?',a:24,e:'cm',h:'4 zijden.'},{v:'Een rechthoek is 7 m bij 8 m. Wat is de oppervlakte?',a:56,e:'m²',h:'lengte × breedte.'},{v:'Een driehoek heeft basis 8 cm en hoogte 5 cm. Wat is de oppervlakte?',a:20,e:'cm²',h:'8 × 5 : 2.'},{v:'Een hoek van 120° is …',k:['scherp','recht','stomp'],a:2,h:'Groter dan 90°?'}],
 oefenen:[
  {v:'Rechthoek 12 cm × 5 cm. Omtrek?',a:34,e:'cm',h:'2 × (12 + 5).'},{v:'Vierkant met zijde 9 m. Oppervlakte?',a:81,e:'m²'},{v:'Driehoek: basis 14 m, hoogte 6 m. Oppervlakte?',a:42,e:'m²',h:'14 × 6 : 2.'},{v:'Oppervlakte 48 m², breedte 6 m. Hoe lang?',a:8,e:'m',h:'… × 6 = 48.'},
  {v:'Balk 6 cm × 4 cm × 5 cm. Inhoud?',a:120,e:'cm³'},{v:'Kubus met ribbe 5 dm. Inhoud?',a:125,e:'dm³',h:'5 × 5 × 5.'},{v:'Bak 20 cm × 30 cm × 50 cm. Hoeveel liter?',a:30,e:'liter',h:'Reken cm³ uit en deel door 1.000.'},{v:'Hoeveel symmetrieassen heeft een vierkant?',a:4,h:'Denk ook aan de diagonalen.'},
  {v:'Hoeveel graden is een rechte hoek?',a:90,e:'°'},{v:'Een hoek van 35° is …',k:['scherp','recht','stomp'],a:0},{v:'Punt (4, 2). Wat is x en wat is y?',f:['x =','y ='],a:[4,2],h:'Eerst x, dan y.'},{v:'Hoeveel zijvlakken heeft een kubus?',a:6,h:'Denk aan een dobbelsteen.'}],
 toepassen:[
  {v:'Bereken de oppervlakte van de L-vormige tuin.',b:V.lvorm(),a:28,e:'m²',h:'Deel de L op: een strook van 8 × 2 en een stuk van 4 × 3.',u:'8 × 2 = 16 en 4 × 3 = 12. Samen 28 m².'},
  {v:'Bereken de omtrek van dezelfde L-vormige tuin.',b:V.lvorm(),a:26,e:'m',h:'Loop rondom: 4 + 3 + 4 + 2 + 8 + 5.',u:'4 + 3 + 4 + 2 + 8 + 5 = 26 m.'},
  {v:'Wat zijn de coördinaten van punt P?',b:V.rooster(2,4),f:['x =','y ='],a:[2,4],h:'Eerst opzij (x), dan omhoog (y).'},
  {v:'Een aquarium is 50 cm × 30 cm × 40 cm. Het is voor 3/4 gevuld. Hoeveel liter water zit erin?',a:45,e:'liter',h:'Eerst de hele inhoud in liter.',u:'50 × 30 × 40 = 60.000 cm³ = 60 l. 3/4 van 60 = 45 liter.'}],
 fout:{v:'Iemand zegt: een vierkant van 7 m heeft een oppervlakte van 28 m². Wat is de echte oppervlakte?',a:49,e:'m²',h:'28 is de omtrek. Oppervlakte = zijde × zijde.',u:'7 × 7 = 49 m².'},
 kampioen:{v:'Een vloer van 6 m × 4 m krijgt tegels van 50 cm × 50 cm. Hoeveel tegels zijn er nodig?',a:96,e:'tegels',h:'Hoeveel tegels passen er in de lengte? En in de breedte?',u:'6 m = 12 tegels, 4 m = 8 tegels. 12 × 8 = 96 tegels.'}},

/* 12 */{id:'12',d:b,titel:'Tabellen, grafieken & gemiddelden',doel:'Ik kan tabellen en grafieken aflezen, vergelijken en het gemiddelde berekenen.',
 uitleg:['Lees eerst de titel, de assen, de schaalverdeling en de legenda.','Een staafdiagram vergelijkt aantallen. Een lijngrafiek laat zien hoe iets verandert in de tijd.','Een cirkeldiagram verdeelt het geheel: alle delen samen zijn 100%.','Gemiddelde = alle waarden opgeteld : het aantal waarden.'],
 beeld:V.staaf('Stemmen',['A','B','C'],[6,9,14],16,'#8a3ffc'),
 tip:'Kijk goed naar de getallen langs de as. Niet elk hokje is 1.',
 voorbeelden:[
  {t:'Wat is het gemiddelde van 6, 8, 10 en 12?',s:[['Tel op: 6 + 8 + 10 + 12 =',36],['Hoeveel getallen zijn het?',4],['36 : 4 =',9]]},
  {t:'Een cirkeldiagram: 45%, 25%, 10% en een onbekend deel',b:V.cirkel('Cirkeldiagram',[['A',45],['B',25],['C',10],['D',null]]),s:[['45 + 25 + 10 =',80,'%'],['Het geheel is 100%. Het onbekende deel = 100 − 80 =',20,'%']]}],
 probeer:[{v:'Een staaf loopt tot 18, een andere tot 11. Wat is het verschil?',a:7},{v:'Gemiddelde van 4, 8 en 12 = …',a:8,h:'Tel op en deel door 3.'},{v:'Een cirkeldiagram heeft 40%, 35% en …%',a:25,e:'%',h:'Samen moet het 100% zijn.'},{v:'5 dagen: 12, 8, 10, 7 en 13 km. Hoeveel km in totaal?',a:50,e:'km'}],
 oefenen:(()=>{const L=V.lijn('Afstand per dag (km)',['ma','di','wo','do','vr'],[4,6,8,10,12],12),S=V.staaf('Keuze activiteiten (stemmen)',['muziek','film','sport','spel'],[10,15,20,5],20);return [
  {v:'Hoeveel km op dinsdag?',b:L,a:6,e:'km'},{v:'Op welke dag was de afstand het grootst?',b:L,k:['maandag','woensdag','vrijdag'],a:2},{v:'Hoeveel km meer op vrijdag dan op maandag?',b:L,a:8,e:'km'},{v:'Hoeveel km op maandag en woensdag samen?',b:L,a:12,e:'km'},
  {v:'Hoeveel km op alle vijf dagen samen?',b:L,a:40,e:'km',h:'4 + 6 + 8 + 10 + 12.'},{v:'Wat is de gemiddelde afstand per dag?',b:L,a:8,e:'km',h:'Het totaal gedeeld door 5.'},{v:'Hoeveel stemmen kreeg film?',b:S,a:15},{v:'Welke activiteit kreeg de meeste stemmen?',b:S,k:['muziek','film','sport','spel'],a:2},
  {v:'Hoeveel stemmen voor muziek en film samen?',b:S,a:25},{v:'Hoeveel stemmen meer voor sport dan voor muziek?',b:S,a:10},{v:'Hoeveel stemmen zijn er in totaal?',b:S,a:50},{v:'Welk percentage koos sport?',b:S,a:40,e:'%',h:'20 van de 50. Hoeveel is dat van de 100?'}]})(),
 toepassen:(()=>{const C=V.cirkel('Hoe kom je naar school? (200 leerlingen)',[['Fiets',45],['Bus',25],['Auto',10],['Lopen',null]]);return [
  {v:'Welk percentage gaat lopend naar school?',b:C,a:20,e:'%',h:'Alles samen is 100%.',u:'45 + 25 + 10 = 80. 100 − 80 = 20%.'},
  {v:'Er zijn 200 leerlingen ondervraagd. Hoeveel komen er met de fiets?',b:C,a:90,e:'leerlingen',h:'10% van 200 = 20.',u:'45% van 200 = 90 leerlingen.'},
  {v:'Hoeveel leerlingen komen met de bus of de auto samen?',b:C,a:70,e:'leerlingen',h:'25% + 10% = 35%.',u:'35% van 200 = 70 leerlingen.'},
  {v:'Een team haalt vier dagen lang 14, 17, 12 en 21 punten. Wat is het gemiddelde?',a:16,e:'punten',h:'Tel op en deel door 4.',u:'14 + 17 + 12 + 21 = 64. 64 : 4 = 16.'}]})(),
 fout:{v:'Lotte telt 6, 10 en 14 op en deelt door 2. Wat is het echte gemiddelde?',a:10,h:'Hoeveel getallen zijn er?',u:'6 + 10 + 14 = 30. Er zijn 3 getallen: 30 : 3 = 10.'},
 kampioen:{v:'Na vier toetsen is je gemiddelde 7,5. De vijfde toets is een 10. Wat is je nieuwe gemiddelde?',a:8,h:'Hoeveel punten had je samen na vier toetsen?',u:'4 × 7,5 = 30. 30 + 10 = 40. 40 : 5 = 8.'}},

/* 13 */{id:'13',d:a,titel:'Verhaalsommen',doel:'Ik kan zelf bepalen welke informatie en berekening nodig zijn bij een rekenprobleem.',
 uitleg:['Lees de vraag: wat moet je aan het eind weten?','Kies de getallen en eenheden die je nodig hebt. Teken een schema of verhoudingstabel als dat helpt.','Kies de bewerkingen. Eerst haakjes, dan keer en delen, daarna plus en min.','Controleer met een schatting en geef antwoord op de vraag, met de eenheid erbij.'],
 tip:'Vraag jezelf af of je antwoord past bij de situatie: mensen, euro\'s, minuten of vierkante meters.',
 voorbeelden:[
  {t:'24 leerlingen gaan in groepjes van 4. Elk groepje krijgt 3 kaartjes van € 4,50.',s:[['Aantal groepjes: 24 : 4 =',6],['Aantal kaartjes: 6 × 3 =',18],['Kosten: 18 × 4,50 =',81,'euro']]},
  {t:'Een fietstocht van 32 km. 5/8 is gereden. Hoeveel nog?',s:[['32 : 8 × 5 =',20,'km gereden'],['32 − 20 =',12,'km nog']]}],
 probeer:[{v:'18 + 4 × 6 = …',a:42,h:'Eerst keer, dan plus.'},{v:'(18 + 4) × 6 = …',a:132,h:'Eerst de haakjes.'},{v:'Een doos heeft 18 repen. Hoeveel repen zitten er in 7 dozen?',a:126,e:'repen'},{v:'Een route is 25 km. 40% is gereden. Hoeveel km nog?',a:15,e:'km',h:'Er is nog 60% over.'}],
 oefenen:[
  {v:'Een school heeft 14 klassen met 27 kinderen. Hoeveel kinderen in totaal?',a:378,h:'14 × 27 = 10 × 27 + 4 × 27.'},{v:'Een bak van 1,8 l wordt over 6 glazen verdeeld. Hoeveel ml per glas?',a:300,e:'ml',h:'1,8 l = 1.800 ml.'},{v:'Een trui van € 45 kost nu 20% minder. Wat is de nieuwe prijs?',a:36,p:'€'},{v:'Een wandeltocht duurt van 10:12 tot 13:47. Hoe lang is dat?',f:['…uur','…min'],a:[3,35],h:'10:12 → 13:12 is 3 uur.'},
  {v:"Een boek van 260 pagina's is voor 3/5 gelezen. Hoeveel pagina's nog?",a:104,e:"pagina's",h:'Er is nog 2/5 over.'},{v:'Schaal 1 : 50.000. 8 cm op de kaart = … km',a:4,e:'km'},{v:'Een fietser rijdt 42 km in 2 uur. Hoe snel is dat?',a:21,e:'km/u'},{v:'Een vloer is 4,5 m × 3 m. Wat is de oppervlakte?',a:13.5,e:'m²'},
  {v:'6 dozen met 48 bananen. Er worden 35 bananen weggegeven. Hoeveel zijn er over?',a:253,h:'6 × 48 = 288.'},{v:'Je hebt € 25 en spaart € 7,50 per week. Hoeveel heb je na 6 weken?',a:70,p:'€'},{v:'Een zak van 2 kg. Je gebruikt 375 g. Hoeveel gram is er over?',a:1625,e:'g'},{v:'92 mensen gaan in auto\'s met 5 plaatsen. Hoeveel auto\'s zijn er minimaal nodig?',a:19,e:"auto's",h:"18 auto's = 90 plaatsen."}],
 toepassen:[
  {v:'Een schooluitje kost € 7,50 per leerling en € 180 voor de bus. Er gaan 48 leerlingen mee. Wat kost alles samen?',a:540,p:'€',h:'48 × 7,50 + 180.',u:'48 × 7,50 = 360. 360 + 180 = € 540.'},
  {v:'Een vereniging verkoopt 320 kaartjes. 3/8 zijn kinderkaartjes. Hoeveel kaartjes zijn voor volwassenen?',a:200,e:'kaartjes',h:'Volwassenen: 5/8.',u:'320 : 8 = 40. 5 × 40 = 200.'},
  {v:'Een bakker heeft 8 kg deeg en maakt broodjes van 125 g. Hij verkoopt 3/4 ervan. Hoeveel broodjes verkoopt hij?',a:48,e:'broodjes',h:'8.000 g : 125 g.',u:'8.000 : 125 = 64 broodjes. 3/4 van 64 = 48.'},
  {v:'Je vertrekt om 09:35. Je reist 50 min met de trein, wacht 18 min en fietst 22 min. Hoe laat kom je aan?',a:'11:05',h:'50 + 18 + 22 minuten.',u:'Samen 90 minuten = 1,5 uur. 09:35 + 1:30 = 11:05.'}],
 fout:{v:'Een jas van € 80 met 25% korting, daarna € 4 verzendkosten. Noor rekent: 80 − 25 + 4 = 59. Wat is het goede bedrag?',a:64,p:'€',h:'25% is niet hetzelfde als € 25.',u:'25% van 80 = 20. 80 − 20 = 60. Plus 4 = € 64.'},
 kampioen:{v:'Een moestuin van 12 m × 8 m ligt voor 1/4 vol aardbeien. Van de rest is 1/3 pad. Hoeveel m² blijft er over voor groenten?',a:48,e:'m²',h:'Eerst de hele tuin, dan de aardbeien eraf, dan het pad.',u:'96 m². Aardbeien 24, rest 72. Pad 1/3 van 72 = 24. Groenten: 48 m².'}}
],
extra:{
 foutenmaker:[
  {v:'2.750 + 3.480 = 5.230',a:6230,h:'Tel de duizendtallen eerst: 2.000 + 3.000.',u:'2.750 + 3.480 = 6.230.'},
  {v:'64 × 28 = 64 × 20 + 64 × 2 = 1.408',a:1792,h:'28 = 20 + 8.',u:'1.280 + 512 = 1.792.'},
  {v:'374 : 12 = 30 rest 14',f:['','rest'],a:[31,2],h:'De rest moet kleiner zijn dan 12.',u:'31 × 12 = 372. Rest 2.'},
  {v:'3/5 + 1/10 = 4/15',a:'7/10',h:'Maak eerst gelijke noemers.',u:'6/10 + 1/10 = 7/10.'},
  {v:'0,7 + 0,08 = 0,15',a:.78,h:'0,7 = 0,70.',u:'0,70 + 0,08 = 0,78.'},
  {v:'25% van € 96 = € 25',a:24,p:'€',h:'25% = 1/4.',u:'96 : 4 = € 24.'},
  {v:'3,2 kg = 320 g',a:3200,e:'g',h:'1 kg = 1.000 g.',u:'3,2 × 1.000 = 3.200 g.'},
  {v:'Van 11:48 tot 12:15 duurt 67 minuten.',a:27,e:'min',h:'Uren zijn geen 100 minuten. Reken via 12:00.',u:'12 + 15 = 27 minuten.'},
  {v:'Een rechthoek van 9 m × 5 m heeft een omtrek van 45 m.',a:28,e:'m',h:'45 is de oppervlakte. Omtrek = 2 × (l + b).',u:'2 × (9 + 5) = 28 m.'},
  {v:'Het gemiddelde van 8, 10, 12 en 14 = 44',a:11,h:'44 is het totaal. Deel nog door het aantal.',u:'44 : 4 = 11.'}],
 kampioen:[
  {v:'Ik denk aan een getal. Ik doe het keer 4 en trek er 17 af. Er blijft 63 over. Welk getal?',a:20,h:'Reken terug: 63 + 17, dan : 4.',u:'63 + 17 = 80. 80 : 4 = 20.'},
  {v:'Wat zijn de volgende twee getallen? 3, 7, 15, 31, …, …',f:['',''],a:[63,127],h:'Kijk naar de sprongen: +4, +8, +16, …',u:'Elke keer × 2 + 1: 63 en 127.'},
  {v:'Welke twee hele getallen tussen 30 en 70 zijn deelbaar door 6 én door 9?',f:['',''],a:[36,54],h:'Deelbaar door 6 en door 9 betekent deelbaar door 18.',u:'18, 36, 54, 72. Tussen 30 en 70: 36 en 54.'},
  {v:'Maak met de cijfers 1, 4, 6 en 9 (elk één keer) het grootste en het kleinste getal van vier cijfers. Wat is het verschil?',a:8172,h:'Grootste: 9.641. Kleinste: 1.469.',u:'9.641 − 1.469 = 8.172.'},
  {v:'Een doos heeft 48 rode en blauwe kralen. Er zijn 3 keer zoveel rode als blauwe. Hoeveel van elke kleur?',f:['rood','blauw'],a:[36,12],h:'Rood + blauw = 4 gelijke delen.',u:'48 : 4 = 12 blauw. 3 × 12 = 36 rood.'},
  {v:'Een rechthoek heeft een omtrek van 34 cm en is 11 cm lang. Wat is de oppervlakte?',a:66,e:'cm²',h:'Lengte + breedte = 17.',u:'Breedte = 6 cm. 11 × 6 = 66 cm².'},
  {v:'Een rugzak kost na 20% korting € 48. Wat was de oude prijs?',a:60,p:'€',h:'€ 48 is 80% van de oude prijs.',u:'80% = 48, dus 10% = 6 en 100% = € 60.'},
  {v:'Een smoothie is voor 2/5 banaan en voor 1/4 yoghurt. Welk deel is iets anders?',a:'7/20',h:'Maak twintigsten: 2/5 = 8/20 en 1/4 = 5/20.',u:'8/20 + 5/20 = 13/20. Over: 7/20.'}]
},
eindtoets:[
 {titel:'Getallen & bewerkingen',items:[
  {v:'Wat is de waarde van de 4 in 6.428.501?',k:['A  4.000','B  40.000','C  400.000'],a:2},
  {v:'Rond 257.649 af op duizendtallen.',a:258000},
  {v:'24.385 + 16.748 = …',a:41133},{v:'75.000 − 29.856 = …',a:45144},{v:'128 × 36 = …',a:4608},{v:'4.536 : 18 = …',a:252},
  {v:'157 : 12 = … rest …',f:['','rest'],a:[13,1]},{v:'7,08 + 14,6 = …',a:21.68},{v:'60 − 8 × 4 = …',a:28},
  {v:'Welk getal is het kleinst?',k:['A  −8','B  −2','C  1'],a:0},{v:'3/4 + 2/5 = …',a:'1 3/20'},{v:'0,45 × 8 = …',a:3.6}]},
 {titel:'Verhoudingen & meten',items:[
  {v:'Een jas kost € 75. Je krijgt 20% korting. Wat betaal je?',a:60,p:'€'},
  {v:'45% van 320 leerlingen kiest sport. Hoeveel leerlingen zijn dat?',a:144},
  {v:'Voor 6 personen heb je 420 g pasta nodig. Hoeveel voor 9 personen?',a:630,e:'g'},
  {v:'Op schaal 1 : 50.000 meet een afstand 9 cm. Hoeveel km is dat echt?',a:4.5,e:'km'},
  {v:'7/8 van 56 kaarten = …',a:49},{v:'3,75 kg = … g',a:3750,e:'g'},{v:'0,65 l = … ml',a:650,e:'ml'},{v:'2,4 m² = … cm²',a:24000,e:'cm²'},
  {v:'Een film begint om 18:47 en duurt 1 uur en 39 minuten. Hoe laat is hij afgelopen?',a:'20:26'},
  {v:'Een auto rijdt 144 km in 1,8 uur. Wat is de gemiddelde snelheid?',a:80,e:'km/u'},
  {v:'Een tuin is 13 m bij 8 m. Hoeveel meter hek is er nodig rondom?',a:42,e:'m'},
  {v:'Een doos meet 40 × 30 × 25 cm. Wat is de inhoud in liters?',a:30,e:'liter'}]},
 {titel:'Verbanden & toepassen',items:(()=>{const L=V.lijn('Leestijd per dag (minuten)',['ma','di','wo','do','vr'],[20,35,30,25,40],40);return [
  {v:'Hoeveel minuten werd er op woensdag gelezen?',b:L,a:30,e:'min'},
  {v:'Op welke dag werd het meest gelezen?',b:L,k:['maandag','dinsdag','vrijdag'],a:2},
  {v:'Hoeveel minuten werd er in totaal gelezen?',b:L,a:150,e:'min'},
  {v:'Wat was de gemiddelde leestijd per dag?',b:L,a:30,e:'min'},
  {v:'Een school koopt 18 dozen met 24 potloden. Er worden 135 gebruikt. Hoeveel zijn er over?',a:297},
  {v:'Een bedrag stijgt van € 80 naar € 100. Hoeveel procent stijging is dat?',a:25,e:'%'},
  {v:'Van 64 spelers komt 3/8 met de fiets. Hoeveel spelers komen niet met de fiets?',a:40},
  {v:'Een kaartje kost € 6,80. Je betaalt voor 5 kaartjes met € 40. Hoeveel krijg je terug?',a:6,p:'€'},
  {v:'Een touw van 3,6 m wordt in stukken van 45 cm geknipt. Hoeveel stukken?',a:8},
  {v:'Een bus heeft 42 zitplaatsen. Er gaan 169 mensen mee. Hoeveel bussen zijn er minimaal nodig?',a:5}]})()}
]
});
})();

/* Cito-training groep 8: eigen vragen in de stijl van de M8-toets. Geen echte Cito-vragen. */
(()=>{const V=VIS;
const T1=V.tekst('Moet de zomervakantie korter?','In Nederland duurt de zomervakantie zes weken. Sommige mensen vinden dat te lang. Leerlingen vergeten in die tijd veel van wat ze hebben geleerd, zeggen zij.','Anderen zijn het daar niet mee eens. Zij vinden dat kinderen juist tijd nodig hebben om uit te rusten en om andere dingen te leren, zoals zwemmen of samen spelen.','Wat vind jij?');
LEERPAD.cito('groep-8',[
 {titel:'M8-toets',items:[
  {v:'35% van 240 = …',a:84},{v:'3/8 van 64 = …',a:24},{v:'Schaal 1 : 25.000. 8 cm op de kaart = … km',a:2,e:'km'},{v:'4.725 : 15 = …',a:315},
  {v:'0,3 × 0,4 = …',a:.12},{v:'Een trein vertrekt om 13:48 en rijdt 1 uur en 25 minuten. Hoe laat komt hij aan?',a:'15:13'},{v:'Een recept voor 4 personen gebruikt 300 g bloem. Hoeveel bloem heb je nodig voor 10 personen?',a:750,e:'g'},
  {v:'Welke uitkomst is het grootst?',k:['1/3 van 90','40% van 80','0,25 × 100'],a:1},
  {v:'Hoeveel weken duurt de zomervakantie volgens de tekst?',b:T1,a:6,e:'weken',lezen:1},{v:'Wat is een argument vóór een kortere vakantie?',b:T1,k:['Kinderen hebben rust nodig.','Leerlingen vergeten veel van wat ze geleerd hebben.','Kinderen leren zwemmen.'],a:1,lezen:1},
  {v:'Wat voor tekst is dit?',b:T1,k:['een tekst die twee meningen laat zien','een recept','een sprookje'],a:0,lezen:1},{v:'Waarom eindigt de tekst met een vraag?',b:T1,k:['De schrijver weet het antwoord niet.','De schrijver wil dat de lezer zelf nadenkt.','Het is een raadsel.'],a:1,lezen:1}]}
]);})();
