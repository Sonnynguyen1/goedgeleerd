(()=>{const V=VIS;LEERPAD.voegToe({
id:'groep-7',titel:'Procenten en verhoudingen',intro:'Procenten, korting en verhoudingstabellen.',
domeinen:{v:{naam:'Verhoudingen',kl:'#c2297a'}},
hoofdstukken:[{id:'01',d:'v',titel:'Wat is een procent?',doel:'Ik kan uitrekenen hoeveel een percentage van een getal is.',
 uitleg:['Procent betekent: van de honderd. 25% is 25 van de 100.','100% is het geheel. 50% is de helft, 25% een kwart, 10% een tiende.','Reken eerst 10% uit door te delen door 10. Daarmee maak je andere procenten.'],
 beeld:V.honderd(25,'#c2297a'),tip:'Begin bijna altijd bij 10%.',
 voorbeelden:[{t:'30% van 60',s:[['10% van 60 =',6],['30% = 3 × 6 =',18]]},{t:'€ 40 met 25% korting',s:[['25% = 1/4. De korting is 40 : 4 =',10,'euro'],['Je betaalt 40 − 10 =',30,'euro']]}],
 probeer:[{v:'50% van 40 = …',a:20,h:'De helft.'},{v:'10% van 90 = …',a:9},{v:'25% van 80 = …',a:20,h:'Een kwart.'}],
 oefenen:[{v:'10% van 250 = …',a:25},{v:'20% van 50 = …',a:10,h:'10% = 5.'},{v:'75% van 40 = …',a:30,h:'25% = 10.'},{v:'5% van 80 = …',a:4,h:'10% = 8. De helft.'},{v:'Schrijf 1/2 als percentage.',a:50,e:'%'},{v:'15% van 200 = …',a:30,h:'10% + 5%.'}],
 toepassen:[{v:'Een jas kost € 60. Er is 15% korting. Wat betaal je?',a:51,p:'€',h:'10% = 6 en 5% = 3.',u:'Korting € 9. 60 − 9 = € 51.'},{v:'Van de 30 kinderen in de klas heeft 20% een hond. Hoeveel kinderen zijn dat?',a:6,h:'10% van 30 = 3.'}],
 fout:{v:'Iemand zegt: 10% van 70 = 10. Wat is het goede antwoord?',a:7,h:'Deel door 10.'},
 kampioen:{v:'Een fiets kost € 200. Er gaat eerst 10% af en daarna nog € 20. Wat betaal je?',a:160,p:'€',h:'10% van 200 = 20.',u:'200 − 20 = 180. 180 − 20 = € 160.'}}],
plan:['Korting en btw','Verhoudingstabellen','Schaal en kaarten','Verhaalsommen']});})();

/* Cito-training groep 7: eigen vragen in de stijl van de M7- en E7-toets. Geen echte Cito-vragen. */
(()=>{const V=VIS;
const T1=V.tekst('Plastic soep','In de oceanen drijft heel veel plastic. Wetenschappers noemen dat "plastic soep". Veel van dat plastic komt via rivieren in zee terecht.','In de zon breekt plastic langzaam in kleine stukjes, maar het verdwijnt nooit helemaal. Vissen en vogels denken dat de stukjes eten zijn. Daardoor worden ze ziek.','Je kunt zelf helpen: gebruik minder plastic en gooi nooit afval op straat.');
const T2=V.tekst('Bericht van de gemeente','Beste bewoners,','Van maandag 3 tot en met vrijdag 14 maart krijgt de Kerkstraat nieuwe stenen. De straat is dan afgesloten voor auto\'s. Fietsers en voetgangers kunnen over de stoep langs het werk.','Het afval wordt op maandag niet in de Kerkstraat opgehaald, maar op de hoek bij het plein. Heeft u vragen? Bel dan de gemeente.');
LEERPAD.cito('groep-7',[
 {titel:'M7-toets',items:[
  {v:'25% van 160 = …',a:40},{v:'3/5 van 45 = …',a:27},{v:'1,25 × 4 = …',a:5},{v:'Een tekening heeft schaal 1 : 100. Een kamer is op de tekening 4 cm lang. Hoe lang is de kamer echt?',a:4,e:'m'},
  {v:'3 broden kosten € 6,90. Wat kost 1 brood?',a:2.3,p:'€'},{v:'Wat is het grootst?',k:['3/4','0,7','70%'],a:0},{v:'7.506 − 2.789 = …',a:4717},
  {v:'Wat bedoelen wetenschappers met "plastic soep"?',b:T1,k:['Soep uit een plastic bak.','Heel veel plastic dat in de oceaan drijft.','Een soort zeewier.'],a:1,lezen:1},{v:'Waarom is plastic soep gevaarlijk voor dieren?',b:T1,k:['Ze eten het en worden ziek.','Ze kunnen niet meer zwemmen.','Het water wordt te warm.'],a:0,lezen:1},{v:'Wat wil de schrijver vooral?',b:T1,k:['De lezer aan het lachen maken.','Uitleggen wat plastic soep is en hoe je kunt helpen.','Een verhaal over een vis vertellen.'],a:1,lezen:1}]},
 {titel:'E7-toets',items:[
  {v:'15% van 80 = …',a:12},{v:'Een jas van € 90 krijgt 30% korting. Wat kost hij nu?',a:63,p:'€'},{v:'2 1/2 + 1 3/4 = …',a:'4 1/4'},{v:'6,3 : 0,9 = …',a:7},
  {v:'Een auto rijdt 80 km per uur. Hoeveel km rijdt hij in 2 1/2 uur?',a:200,e:'km'},{v:'0,6 liter = … ml',a:600,e:'ml'},{v:'Wat is het gemiddelde van 12, 15 en 18?',a:15},
  {v:'Hoeveel dagen duurt het werk, van maandag 3 tot en met vrijdag 14 maart?',b:T2,a:12,e:'dagen',lezen:1},{v:'Waar moeten de bewoners op maandag hun afval neerzetten?',b:T2,k:['voor de deur','op de hoek bij het plein','bij het gemeentehuis'],a:1,lezen:1},{v:'Voor wie is dit bericht vooral bedoeld?',b:T2,k:['voor kinderen op school','voor mensen die in of bij de Kerkstraat wonen','voor toeristen'],a:1,lezen:1}]}
]);})();
