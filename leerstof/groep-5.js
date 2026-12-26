(()=>{const V=VIS;LEERPAD.voegToe({
id:'groep-5',titel:'Alle tafels en meten',intro:'Alle tafels, met slimme trucjes voor de lastige.',
domeinen:{g:{naam:'Getallen',kl:'#0f7fa8'}},
hoofdstukken:[{id:'01',d:'g',titel:'Slim met de tafels',doel:'Ik kan lastige tafelsommen slim uitrekenen en ermee delen.',
 uitleg:['Weet je een som niet? Gebruik een som die je wél weet.','× 4 is twee keer verdubbelen: 7 × 2 = 14, en 14 × 2 = 28.','× 9 is × 10 en dan één keer eraf: 6 × 9 = 60 − 6.','Delen is keer andersom: 56 : 8 = 7, want 7 × 8 = 56.'],
 tip:'Verdubbelen en halveren zijn je beste vrienden.',
 voorbeelden:[{t:'7 × 8',s:[['7 × 4 =',28],['8 is het dubbele van 4. Het dubbele van 28 =',56]]},{t:'6 × 9',s:[['6 × 10 =',60],['Eén keer 6 eraf: 60 − 6 =',54]]}],
 probeer:[{v:'6 × 4 = …',a:24,h:'6 × 2 = 12. Verdubbel.'},{v:'8 × 9 = …',a:72,h:'8 × 10 − 8.'},{v:'42 : 6 = …',a:7,h:'… × 6 = 42.'}],
 oefenen:[{v:'7 × 6 = …',a:42},{v:'8 × 8 = …',a:64,h:'8 × 4 = 32. Verdubbel.'},{v:'9 × 7 = …',a:63,h:'10 × 7 − 7.'},{v:'6 × 8 = …',a:48},{v:'63 : 9 = …',a:7},{v:'72 : 8 = …',a:9}],
 toepassen:[{v:'In een doos zitten 6 eieren. Hoeveel eieren zitten er in 8 dozen?',a:48},{v:'Je verdeelt 36 kaarten eerlijk over 4 spelers. Hoeveel kaarten krijgt ieder?',a:9}],
 fout:{v:'Iemand schrijft: 7 × 8 = 54. Wat is het goede antwoord?',a:56,h:'7 × 4 = 28. Verdubbel.'},
 kampioen:{v:'Ik zit in de tafel van 6 én in de tafel van 8. Ik ben kleiner dan 30. Welk getal ben ik?',a:24,h:'Schrijf de tafel van 8 op: 8, 16, 24, … Welke zit ook in de tafel van 6?'}}],
plan:['Sommen tot 1000','Afronden','Meten: cm, m en km']});})();

/* Cito-training groep 5: eigen vragen in de stijl van de M5- en E5-toets. Geen echte Cito-vragen. */
(()=>{const V=VIS;
const T1=V.tekst('Waarom vallen blaadjes?','In de herfst worden de bladeren van veel bomen geel, oranje of rood. Daarna vallen ze af. Dat heeft een reden.','In de winter is er weinig zon en is het koud. Een boom kan dan moeilijk water uit de grond halen. Via zijn bladeren zou de boom juist water verliezen.','Daarom laat de boom zijn bladeren vallen. In de lente groeien er weer nieuwe.');
const T2=V.tekst('Een brief aan oma','Lieve oma,','Gisteren was mijn verjaardag. Ik ben nu 9 jaar! Van papa en mama kreeg ik een fiets. Hij is blauw met witte strepen. Vandaag ben ik er al mee naar school gefietst.','Bedankt voor de kaart met het geld. Ik koop er een bel voor mijn fiets van. Komt u snel langs?','Kusjes, Daan');
LEERPAD.cito('groep-5',[
 {titel:'M5-toets',items:[
  {v:'7 × 8 = …',a:56},{v:'48 : 6 = …',a:8},{v:'356 + 228 = …',a:584},{v:'503 − 247 = …',a:256},
  {v:'Rond 467 af op tientallen.',a:470},{v:'Hoeveel centimeter is 3 meter?',a:300,e:'cm'},{v:'Een pak sap kost € 1,50. Wat kosten 4 pakken?',a:6,p:'€'},
  {v:'Wanneer vallen de bladeren?',b:T1,k:['in de lente','in de zomer','in de herfst'],a:2,lezen:1},{v:'Waarom laat een boom zijn bladeren vallen?',b:T1,k:['Omdat ze te zwaar worden.','Zo verliest hij minder water.','Omdat de wind te hard waait.'],a:1,lezen:1},{v:'Wat voor tekst is dit?',b:T1,k:['een verhaal','een uitleg (informatieve tekst)','een gedicht'],a:1,lezen:1}]},
 {titel:'E5-toets',items:[
  {v:'9 × 6 = …',a:54},{v:'72 : 8 = …',a:9},{v:'600 − 375 = …',a:225},{v:'25 × 4 = …',a:100},
  {v:'Hoeveel gram is 2 kilogram?',a:2000,e:'g'},{v:'Een film begint om 14:30 en duurt 90 minuten. Hoe laat is hij afgelopen?',a:'16:00'},{v:'Rond 1.849 af op honderdtallen.',a:1800},
  {v:'Hoe oud is Daan nu?',b:T2,a:9,e:'jaar',lezen:1},{v:'Wat koopt Daan van het geld van oma?',b:T2,k:['een fiets','een bel','een kaart'],a:1,lezen:1},{v:'Waarom schrijft Daan deze brief?',b:T2,k:['Om oma te bedanken en over zijn verjaardag te vertellen.','Om oma uit te nodigen voor een feest.','Om te vragen of oma een fiets koopt.'],a:0,lezen:1}]}
]);})();
