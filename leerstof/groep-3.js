(()=>{const V=VIS;LEERPAD.voegToe({
id:'groep-3',titel:'Sommen tot 20',intro:'Plussen en minnen over het tiental, stap voor stap.',
domeinen:{g:{naam:'Getallen',kl:'#d9472b'}},
hoofdstukken:[{id:'01',d:'g',titel:'Over het tiental',doel:'Ik kan plussen en minnen over de 10 heen.',
 uitleg:['Bij 8 + 5 maak je eerst 10: 8 + 2 = 10.','Daarna tel je de rest erbij: 10 + 3 = 13.','Bij min doe je het andersom: 14 − 6 = 14 − 4 − 2.'],
 beeld:V.stippen(13,'#d9472b'),tip:'Eerst naar de 10, dan verder.',
 voorbeelden:[{t:'8 + 5',s:[['8 + … = 10',2],['5 is 2 + …',3],['10 + 3 =',13]]},{t:'14 − 6',s:[['14 − 4 =',10],['Nog 2 eraf. 10 − 2 =',8]]}],
 probeer:[{v:'9 + 4 = …',a:13,h:'9 + 1 = 10. Dan nog 3.'},{v:'7 + 6 = …',a:13,h:'7 + 3 = 10. Dan nog 3.'},{v:'12 − 5 = …',a:7,h:'12 − 2 = 10. Dan nog 3 eraf.'}],
 oefenen:[{v:'6 + 5 = …',a:11},{v:'8 + 7 = …',a:15,h:'8 + 2 = 10, dan nog 5.'},{v:'9 + 9 = …',a:18,h:'Het dubbele van 9.'},{v:'13 − 4 = …',a:9,h:'13 − 3 = 10.'},{v:'15 − 7 = …',a:8,h:'15 − 5 = 10.'},{v:'17 − 9 = …',a:8,h:'17 − 7 = 10.'}],
 toepassen:[{v:'Je hebt 8 knikkers en wint er 6. Hoeveel knikkers heb je nu?',a:14,h:'8 + 6.'},{v:'Er zitten 15 kinderen in de bus. Er stappen 7 uit. Hoeveel zitten er nog in?',a:8,h:'15 − 7.'}],
 fout:{v:'Iemand schrijft: 7 + 5 = 11. Wat is het goede antwoord?',a:12,h:'7 + 3 = 10. Dan nog 2.'},
 kampioen:{v:'Lisa heeft 4 euro meer dan Bram. Samen hebben ze 16 euro. Hoeveel euro heeft Lisa?',a:10,h:'Probeer: als Bram 5 heeft, heeft Lisa 9. Samen 14. Te weinig.',u:'Bram 6, Lisa 10. Samen 16.'}}],
plan:['Splitsen','Dubbelen en helften','Geld tot 20 euro']});})();

/* Cito-training groep 3: eigen vragen in de stijl van de M3- en E3-toets. Geen echte Cito-vragen. */
(()=>{const V=VIS;
const T1=V.tekst('Pim en Bob','Pim heeft een hond. De hond heet Bob.','Bob is bruin. Bob rent in de tuin.','Pim gooit een bal. Bob pakt de bal.');
const T2=V.tekst('Naar de markt','Op zaterdag gaat Sara met oma naar de markt.','Oma koopt appels en kaas. Sara mag een bloem kiezen. Ze kiest een gele bloem.','Thuis zet ze de bloem in een vaas.');
LEERPAD.cito('groep-3',[
 {titel:'M3-toets',items:[
  {v:'7 + 5 = …',a:12},{v:'Hoeveel bolletjes zijn het?',b:V.stippen(9),a:9},{v:'Welk getal ligt tussen 14 en 16?',a:15},{v:'Splits 10 in 6 en …',a:4},
  {v:'Je hebt 2 munten van 5 euro. Hoeveel euro is dat?',a:10,p:'€'},{v:'13 − 3 = …',a:10},{v:'Welk getal is het grootst?',k:['12','8','15'],a:2},
  {v:'Hoe heet de hond?',b:T1,k:['Pim','Bob','Bal'],a:1,lezen:1},{v:'Welke kleur heeft Bob?',b:T1,k:['zwart','wit','bruin'],a:2,lezen:1},{v:'Wat gooit Pim?',b:T1,k:['een stok','een bal','een bot'],a:1,lezen:1}]},
 {titel:'E3-toets',items:[
  {v:'9 + 6 = …',a:15},{v:'16 − 8 = …',a:8},{v:'Het dubbele van 7 is …',a:14},{v:'De helft van 18 is …',a:9},
  {v:'Een ijsje kost 3 euro. Je koopt er 4. Hoeveel euro betaal je?',a:12,p:'€'},{v:'20 − 7 = …',a:13},{v:'Zet van klein naar groot.',o:['3','9','12','19']},
  {v:'Met wie gaat Sara naar de markt?',b:T2,k:['mama','oma','opa'],a:1,lezen:1},{v:'Op welke dag gaan ze naar de markt?',b:T2,k:['vrijdag','zaterdag','zondag'],a:1,lezen:1},{v:'Wat doet Sara thuis met de bloem?',b:T2,k:['Ze geeft hem aan oma.','Ze zet hem in een vaas.','Ze plant hem in de tuin.'],a:1,lezen:1}]}
]);})();
