// Teksten van de pagina's per niveau (/oefenboeken/groep-8 enzovoort).
// Titels, prijzen, hoofdstukken en aantallen komen uit oefenboeken.html, leerdoelen en voorbeeldvragen uit boeken.json.
// Na een wijziging: node bouw/niveaupaginas.mjs
//
// slug: het adres. niveaus: welke niveaus uit de winkel op de pagina staan.
// hulp: [wat je merkt, wat helpt, vak of 'vak/niveau' van het boek dat daarbij past]
export const PAGINAS = [
  {
    slug: 'groep-1-2', niveaus: ['groep-1-2'], naam: 'Groep 1 en 2', voor: 'groep 1 en 2',
    titel: 'Oefenboeken groep 1 en 2: tellen, rijmen en meer',
    omschrijving: 'Oefenboeken voor kleuters: tellen en vormen, klanken en rijmen, eerste Engelse woorden en de wereld om je heen. Bekijk wat je kind leert en oefen vast mee.',
    intro: 'Tellen, rijmen, kleuren in het Engels en kijken naar de wereld. Je doet de boeken samen, met grote letters en veel plaatjes. Tien minuten op de bank is genoeg.',
    kop: 'Wat leert een kleuter in groep 1 en 2?',
    tekst: [
      'Kleuters leren vooral door te spelen en te praten. Lezen en rekenen komen nog niet uit een schrift, maar de basis wordt wel nu gelegd. Wie rijmpjes hoort en losse klanken herkent, leert in groep 3 makkelijker lezen. Wie dingen kan tellen en vergelijken, snapt straks wat een som is.',
      'Jij leest de opdracht voor, je kind wijst aan, telt of vertelt. Heeft je kind er geen zin meer in? Stop dan gewoon en pak het boek morgen weer.',
    ],
    hulp: [
      ['Slaat getallen over bij het tellen', 'Tel echte dingen: traptreden, knopen, druiven. Raak alles één keer aan.', 'rekenen'],
      ['Hoort niet welke woorden rijmen', 'Begin met twee keuzes. Rijmt huis op muis of op boot?', 'nederlands'],
      ['Vraagt de hele dag waarom', 'Laat je kind zelf kijken: welke jas hoort bij welk seizoen, wat heeft een plant nodig?', 'wereld'],
      ['Zingt Engelse liedjes mee', 'Gebruik dat. Kleuren, dieren en tellen tot tien blijven zo vanzelf hangen.', 'engels'],
    ],
    vragen: [
      ['Is het niet te vroeg om te oefenen?', 'Het hoeft niet. Kleuters leren al veel op school en door te spelen. De boeken zijn bedoeld voor kinderen die het leuk vinden, of die wat extra hulp kunnen gebruiken bij tellen of klanken.'],
      ['Moet mijn kind al kunnen schrijven?', 'Nee. De meeste opdrachten zijn aanwijzen, tellen, omcirkelen of vertellen. Jij leest voor wat er staat.'],
    ],
  },
  {
    slug: 'groep-3', niveaus: ['groep-3'], naam: 'Groep 3', voor: 'groep 3',
    titel: 'Oefenboeken groep 3: leren lezen en sommen tot 20',
    omschrijving: 'Thuis oefenen met lezen en sommen tot 20 in groep 3. Bekijk per hoofdstuk wat je kind leert en maak een paar voorbeeldvragen met antwoord.',
    intro: 'In groep 3 leert je kind lezen en rekenen tot 20. Korte oefeningen thuis helpen om het vlot te krijgen. Grote letters, veel plaatjes en rustige bladzijden.',
    kop: 'Wat leert je kind in groep 3?',
    tekst: [
      'Dit is het jaar van de eerste echte woorden en sommen. Bij lezen gaat het van losse klanken naar korte woorden, en daarna naar zinnen. Bij rekenen draait het om splitsen: wie weet dat 10 hetzelfde is als 7 en 3, kan straks 8 + 5 uitrekenen zonder te tellen.',
      'Vlot worden kost herhaling. In het rekenboek zit daarom een hoofdstuk met elke dag een klein rijtje sommen.',
    ],
    hulp: [
      ['Telt elke som op de vingers', 'Oefen eerst splitsen. Als 10 = 7 + 3 vanzelf gaat, zijn de vingers niet meer nodig.', 'rekenen'],
      ['Raadt woorden bij het lezen', 'Leg een vinger onder het woord en plak de klanken hardop aan elkaar.', 'nederlands'],
      ['Haalt korte en lange klanken door elkaar', 'Zet ze naast elkaar: man en maan, bom en boom. Laat het verschil horen.', 'nederlands'],
      ['Wil weten hoe alles werkt', 'Maak samen een plattegrond van je straat of laat een boon kiemen.', 'wereld'],
    ],
    vragen: [
      ['Hoe lang moet mijn kind per dag oefenen?', 'Tien minuten is genoeg. Liever elke dag een klein stukje dan één keer per week een half uur. Stop als het nog leuk is.'],
      ['Past dit bij de methode van school?', 'De boeken volgen de gewone leerstof van groep 3, maar niet één bepaalde methode. De volgorde kan dus anders zijn dan in de klas. Kies het hoofdstuk dat past bij waar je kind nu mee bezig is.'],
    ],
  },
  {
    slug: 'groep-4', niveaus: ['groep-4'], naam: 'Groep 4', voor: 'groep 4',
    titel: 'Oefenboeken groep 4: tafels, klokkijken en spelling',
    omschrijving: 'Tafels oefenen, klokkijken en spelling voor groep 4, plus Engels, verkeer en wereldoriëntatie. Met uitleg, voorbeeldvragen en alle antwoorden.',
    intro: 'De eerste tafels, de klok en woorden met ei of ij. In groep 4 moet je kind opeens veel onthouden. Deze boeken leggen het uit en laten het vaak terugkomen.',
    kop: 'Wat leert je kind in groep 4?',
    tekst: [
      'In groep 4 beginnen de tafels, meestal met 1, 2, 5 en 10. Ook leert je kind klokkijken en rekenen tot 100. Bij taal komen de weetwoorden: of je ei of ij schrijft, hoor je niet, dat moet je onthouden.',
      'Dat onthouden lukt beter met een houvast. De tafel van 5 eindigt bijvoorbeeld altijd op 0 of 5, en op de klok kom je hem weer tegen. Zulke steuntjes staan bij elk hoofdstuk.',
    ],
    hulp: [
      ['Kent de tafels alleen op volgorde', 'Vraag ze door elkaar en draai ze om: 2 × 5 is hetzelfde als 5 × 2.', 'rekenen'],
      ['Vindt klokkijken lastig', 'Begin met hele uren en halve uren. Pas als die goed gaan, komen de kwartieren.', 'rekenen'],
      ['Schrijft trijn in plaats van trein', 'Leer woorden in groepjes en laat ze vaak terugkomen, een paar per keer.', 'nederlands'],
      ['Gaat steeds vaker zelf op pad', 'Oefen oversteken en kijken op jullie eigen route naar school.', 'verkeer'],
    ],
    vragen: [
      ['Welke tafels moet je kennen in groep 4?', 'Dat verschilt per school. Vaak beginnen kinderen met 1, 2, 5 en 10 en komen er later in het jaar meer bij. In dit rekenboek staan die eerste vier. Alle tafels van 1 tot en met 10 zitten in het boek voor <a href="/oefenboeken/groep-5">groep 5</a>.'],
      ['Mijn kind vindt sommen maken saai. Wat dan?', 'Wissel af. Een paar rijtjes uit het boek, en daarna een spelletje. In <a href="/rekenwereld">RekenWereld</a> bouwt je kind een boerderij met goede antwoorden.'],
    ],
  },
  {
    slug: 'groep-5', niveaus: ['groep-5'], naam: 'Groep 5', voor: 'groep 5',
    titel: 'Oefenboeken groep 5: alle tafels, spelling en topografie',
    omschrijving: 'Alle tafels, delen, spelling, topografie van de provincies en geschiedenis voor groep 5. Bekijk de leerdoelen per hoofdstuk en probeer voorbeeldvragen.',
    intro: 'Alle tafels, delen en rekenen tot 1000. En voor het eerst aardrijkskunde, geschiedenis en natuur als eigen vak. Zeven boeken, je kiest wat je kind nodig heeft.',
    kop: 'Wat leert je kind in groep 5?',
    tekst: [
      'De tafels moeten dit jaar vlot gaan. Dat is belangrijk, want delen, breuken en procenten leunen er later allemaal op. Bij taal leert je kind wanneer je één of twee letters schrijft, zoals in bomen en bommen.',
      'Daarnaast krijgen veel kinderen voor het eerst losse zaakvakken met een toets. Leren voor zo’n toets is ook iets wat je moet oefenen. Daarom zitten er in de zaakvakkenboeken woordkaartjes en een eindtoets.',
    ],
    hulp: [
      ['Blijft hangen bij 7 × 8 of 6 × 9', 'Reken via een som die je wel kent. 7 × 4 = 28, en dat twee keer is 56.', 'rekenen'],
      ['Schrijft bomen met twee m’en', 'Verdeel het woord in stukjes: bo-men. Een open stuk krijgt één klinker en één medeklinker.', 'nederlands'],
      ['Moet topografie leren', 'Leer de provincies in een vaste volgorde en wijs ze daarna door elkaar aan.', 'aardrijkskunde'],
      ['Haalt tijdvakken door elkaar', 'Maak een tijdlijn op de muur en hang elk onderwerp op zijn plek.', 'geschiedenis'],
    ],
    vragen: [
      ['Moet mijn kind alle tafels kennen in groep 5?', 'Veel scholen willen dat de tafels van 1 tot en met 10 aan het eind van groep 5 vlot gaan. Vraag de leerkracht wat jullie school verwacht. Zitten de eerste tafels nog niet goed, begin dan met het rekenboek voor <a href="/oefenboeken/groep-4">groep 4</a>.'],
      ['Zijn alle zeven boeken nodig?', 'Nee. Begin met het vak waar je kind op vastloopt. Een tweede boek kan altijd later.'],
    ],
  },
  {
    slug: 'groep-6', niveaus: ['groep-6'], naam: 'Groep 6', voor: 'groep 6',
    titel: 'Oefenboeken groep 6: breuken en begrijpend lezen',
    omschrijving: 'Breuken, kommagetallen en begrijpend lezen oefenen in groep 6, plus Engels en zaakvakken. Zie per hoofdstuk wat je kind leert en maak voorbeeldvragen.',
    intro: 'Breuken, kommagetallen en langere teksten. In groep 6 wordt de stof een stuk moeilijker. Hier zie je wat er in elk boek zit en kun je een paar vragen proberen.',
    kop: 'Wat leert je kind in groep 6?',
    tekst: [
      'Tot nu toe werden getallen groter als er meer in stond. Bij breuken klopt dat niet meer: ⅛ is kleiner dan ¼. Veel kinderen struikelen hier. Tekenen en verdelen helpt meer dan een regel uit het hoofd leren.',
      'Ook lezen verandert. Het gaat niet meer om de woorden, maar om wat de schrijver bedoelt. Wie signaalwoorden als maar, want en dus herkent, ziet hoe een tekst in elkaar zit. Dat helpt meteen bij geschiedenis en aardrijkskunde.',
    ],
    hulp: [
      ['Denkt dat ⅛ meer is dan ¼', 'Snijd een pizza in vieren en in achten. Wie krijgt het grootste stuk?', 'rekenen'],
      ['Leest een tekst en weet niet waar het over ging', 'Lees eerst de vragen, dan de tekst. Vat elke alinea samen in één zin.', 'nederlands'],
      ['Zegt I is in plaats van I am', 'Leer to be als één rijtje: I am, you are, he is.', 'engels'],
      ['Twijfelt over voorrang op de fiets', 'Oefen haaientanden, rotondes en linksaf slaan eerst op papier, dan buiten.', 'verkeer'],
    ],
    vragen: [
      ['Hoe help ik mijn kind met breuken?', 'Begin met iets wat je kunt zien: een reep, een pizza, een maatbeker. Vraag steeds in hoeveel gelijke stukken het verdeeld is. Pas daarna komen sommen zoals ⅔ van 12. Zo is het eerste hoofdstuk ook opgebouwd.'],
      ['Mijn kind leest technisch goed, maar begrijpend lezen gaat mis. Welk boek past?', 'Dan is Begrijpend lezen het goede boek. Het gaat over hoofdgedachte, signaalwoorden en moeilijke woorden, niet over hardop lezen.'],
    ],
  },
  {
    slug: 'groep-7', niveaus: ['groep-7'], naam: 'Groep 7', voor: 'groep 7',
    titel: 'Oefenboeken groep 7: procenten, d/t en verkeersexamen',
    omschrijving: 'Procenten, werkwoordspelling, topografie van Europa en het verkeersexamen oefenen in groep 7. Met leerdoelen per hoofdstuk en voorbeeldvragen.',
    intro: 'Procenten, d, t of dt, de landen van Europa en het verkeersexamen. Groep 7 is een vol jaar, met veel stof die in groep 8 terugkomt.',
    kop: 'Wat leert je kind in groep 7?',
    tekst: [
      'Bij rekenen komt veel samen. Een procent is ook een breuk en ook een kommagetal. Wie daar makkelijk tussen wisselt, vindt korting en schaal niet moeilijk meer.',
      'Bij taal is werkwoordspelling het grote onderwerp. Gokken tussen d, t en dt hoeft niet: met drie vaste stappen kom je er altijd uit. En in de lente doen veel klassen verkeersexamen, met theorie en een route op de fiets.',
    ],
    hulp: [
      ['Weet niet waar te beginnen bij procenten', 'Reken eerst 10% uit. Daarna maak je er 5%, 20% of 35% van.', 'rekenen'],
      ['Gokt bij hij vind of hij vindt', 'Zoek de persoonsvorm, zoek het onderwerp, en pak de ik-vorm plus t.', 'nederlands'],
      ['Heeft binnenkort verkeersexamen', 'Oefen eerst de borden, dan voorrang, en maak daarna het proefexamen van 25 vragen.', 'verkeer'],
      ['Moet hoofdsteden van Europa leren', 'Leer per hoek van de kaart vijf landen tegelijk, niet het hele rijtje.', 'aardrijkskunde'],
    ],
    vragen: [
      ['Is dit het officiële verkeersexamen?', 'Nee. De vragen zijn zelf geschreven, in dezelfde stijl en over dezelfde regels. Het proefexamen in het boek heeft 25 vragen. Je school vertelt welk examen de klas maakt en wanneer.'],
      ['Moet mijn kind in groep 7 al oefenen voor de doorstroomtoets?', 'Dat is niet nodig. Zorg liever dat procenten, breuken en lezen goed zitten. In groep 8 kan je kind dan rustig kennismaken met de <a href="/oefenboeken/doorstroomtoets">doorstroomtoets</a>.'],
    ],
  },
  {
    slug: 'groep-8', niveaus: ['groep-8'], naam: 'Groep 8', voor: 'groep 8',
    titel: 'Oefenboeken groep 8: rekenen, taal en zaakvakken',
    omschrijving: 'Oefenboeken voor groep 8: rekenen, Nederlands, Engels, geschiedenis, topografie en meer. Bekijk de leerdoelen per hoofdstuk en maak voorbeeldvragen.',
    intro: 'De laatste stap voor de middelbare school. Alle stof van rekenen en taal nog één keer op een rij, Engelse grammatica voor de brugklas en vier zaakvakken.',
    kop: 'Wat leert je kind in groep 8?',
    tekst: [
      'Er komt weinig nieuwe stof meer bij. Het gaat om door elkaar gebruiken wat je kind al kan: een verhaalsom waarin je eerst een oppervlakte uitrekent en daarna korting. Schrijven welke stappen je zet, voorkomt de meeste fouten.',
      'Eind januari of begin februari is de doorstroomtoets. De twee boeken Klaar voor de doorstroomtoets herhalen alle stof van het jaar. Zoek je alleen toetstraining met twee proeftoetsen, kijk dan bij de <a href="/oefenboeken/doorstroomtoets">boeken voor de doorstroomtoets</a>.',
      'Na de toets begint een andere voorbereiding: de brugklas. Daarvoor zijn vooral Engels, topografie en Zelf naar de middelbare school handig.',
    ],
    hulp: [
      ['Raakt de draad kwijt in lange verhaalsommen', 'Lees twee keer, streep de vraag aan en schrijf elke tussenstap op.', 'rekenen'],
      ['Maakt nog fouten met d en t', 'Loop de regels nog één keer door en oefen met lastige zinnen.', 'nederlands'],
      ['Had weinig Engels op school', 'Begin met to be en to have. Daar bouwt de rest op, ook in de brugklas.', 'engels'],
      ['Gaat straks ver fietsen naar school', 'Plan de route samen en rijd hem in de vakantie een keer.', 'verkeer'],
    ],
    vragen: [
      ['Wat is het verschil met de boeken voor de doorstroomtoets?', 'De boeken op deze pagina behandelen alle stof van groep 8, met uitleg en veel opgaven. De <a href="/oefenboeken/doorstroomtoets">toetstraining</a> gaat over de toets zelf: hoe hij werkt, tips per soort vraag en twee proeftoetsen op tijd. Is er veel stof die nog niet goed zit, kies dan eerst een boek van deze pagina.'],
      ['Heeft oefenen na de toets nog zin?', 'Ja, voor de overstap. In de brugklas gaat het tempo omhoog, vooral bij Engels en wiskunde. Een paar weken Engelse grammatica of breuken in de lente helpt dan meer dan stampen in de zomervakantie.'],
    ],
  },
  {
    slug: 'doorstroomtoets', niveaus: ['ex-doorstroom'], naam: 'Doorstroomtoets', voor: 'de doorstroomtoets',
    h1: 'Oefenen voor de doorstroomtoets',
    titel: 'Doorstroomtoets oefenen: boeken met twee proeftoetsen',
    omschrijving: 'Doorstroomtoets 2027 oefenen met twee boeken: rekenen, en lezen en taal. Elk met twee proeftoetsen en uitwerkingen. Lees ook wanneer de toets is.',
    intro: 'Eén boek voor rekenen en één voor lezen en taal. Je kind leert hoe de vragen eruitzien, oefent elk onderdeel en maakt twee proeftoetsen op tijd.',
    kop: 'Wat is de doorstroomtoets?',
    tekst: [
      'Alle leerlingen in groep 8 maken een doorstroomtoets. Hij laat zien welk niveau je kind heeft bij taal en rekenen. De school kiest zelf welke toets de klas maakt, en die kan op papier zijn of op de computer. Zakken kan niet.',
      'Je kind krijgt eerst een voorlopig schooladvies van de leerkracht. Is de uitslag van de toets hoger, dan past de school het advies in principe naar boven aan. Is de uitslag lager, dan blijft het advies staan. Er is dus niets te verliezen.',
      'De niveaus heten 1F, 1S en 2F. 1F is de basis voor eind groep 8. Bij rekenen is 1S een stap hoger, bij taal heet die stap 2F. In de proeftoetsen zitten vragen op beide niveaus.',
    ],
    tabel: {
      kop: 'Wanneer is de doorstroomtoets in 2027?',
      koppen: ['Wat', 'Wanneer'],
      rijen: [
        ['Voorlopig schooladvies', '10 tot en met 31 januari 2027'],
        ['De doorstroomtoets', '25 januari tot en met 12 februari 2027. Op papier: 26 en 27 januari'],
        ['Definitief schooladvies', 'Uiterlijk 24 maart 2027'],
        ['Aanmelden bij de middelbare school', '25 tot en met 31 maart 2027'],
      ],
      bron: 'Data voor schooljaar 2026-2027, van de <a href="https://vo-raad.nl/nieuws/data-2026-2027-rondom-doorstroomtoets-en-aanmelding-in-het-vo" rel="noopener">VO-raad</a> en <a href="https://www.rijksoverheid.nl/themas/onderwijs/schooladvies-en-doorstroomtoets-basisschool/tijdlijn-schooladvies-2027" rel="noopener">Rijksoverheid</a>. Je school vertelt op welke dag de klas de toets maakt.',
    },
    hulpKop: 'Zo oefen je zonder stress',
    hulp: [
      ['Er is nog een maand', 'Maak proeftoets 1 als start. Kijk samen welke onderdelen misgaan en oefen alleen die hoofdstukken.', 'rekenen'],
      ['Er is nog een week', 'Lees het hoofdstuk over hoe de toets werkt en maak proeftoets 2 op tijd. Leer geen nieuwe stof meer.', 'nederlands'],
      ['Je kind klapt dicht bij moeilijke vragen', 'Oefen overslaan. Streep weg wat zeker fout is, kies, en ga door.', 'rekenen'],
      ['Lezen kost te veel tijd', 'Eerst de vraag, dan de tekst. Wijs in de tekst aan waar het antwoord staat.', 'nederlands'],
    ],
    vragen: [
      ['Zijn dit echte vragen uit de doorstroomtoets?', 'Nee. Alle vragen zijn zelf geschreven, in dezelfde vorm en op hetzelfde niveau. Je school kan vertellen of er een voorbeeld is van de toets die jullie maken.'],
      ['Moet je oefenen voor de doorstroomtoets?', 'Het moet niet. De toets gaat over wat je kind in acht jaar geleerd heeft. Een paar keer oefenen helpt wel om te weten hoe de vragen eruitzien en om rustig te blijven met de tijd.'],
      ['Mijn kind mist nog veel stof. Is dit het goede boek?', 'Dan kun je beter beginnen met de <a href="/oefenboeken/groep-8">boeken voor groep 8</a>. Die leggen alles rustig uit en hebben meer opgaven. De toetstraining komt daarna.'],
    ],
  },
  {
    slug: 'vmbo', niveaus: ['vmbo-b', 'vmbo-k', 'vmbo-gt'], naam: 'Vmbo en mavo', voor: 'vmbo en mavo',
    titel: 'Oefenboeken vmbo: wiskunde, Nederlands en Engels',
    omschrijving: 'Oefenboeken voor vmbo basis, kader, gt en mavo, klas 1 en 2. Wiskunde, Nederlands en Engels met uitleg, voorbeeldvragen en alle antwoorden.',
    intro: 'Wiskunde, Nederlands en Engels voor klas 1 en 2. Per leerweg een eigen boek, zodat de uitleg en de opgaven passen bij wat je op school krijgt.',
    kop: 'Basis, kader of gt?',
    tekst: [
      'De boeken voor vmbo basis gaan over dingen die je echt tegenkomt: wisselgeld, een rooster, een formulier, eten bestellen in het Engels. Kader gaat een stap verder, met negatieve getallen, zinsontleding en meer grammatica. In de boeken voor gt en mavo begin je met algebra, schrijf je langere teksten en leer je de Engelse tijden.',
      'Zit je tussen twee niveaus in, bijvoorbeeld in een brugklas kader en gt? Maak dan bij beide boeken de voorbeeldvragen hieronder. Gaan die van kader makkelijk, kies dan gt.',
    ],
    hulp: [
      ['Breuken en procenten zijn nooit goed gelukt', 'Begin daar, ook als de klas verder is. Verhoudingstabellen maken het overzichtelijk.', 'rekenen/vmbo-k'],
      ['Letters in een som, daar haak je af', 'Een letter is een getal dat je nog niet weet. Start met gelijke letters bij elkaar nemen.', 'rekenen/vmbo-gt'],
      ['Je mist punten door spelling', 'Oefen de woorden en werkwoorden die je het vaakst gebruikt.', 'nederlands/vmbo-b'],
      ['Engels praten gaat, grammatica niet', 'Leer eerst wanneer je do en does gebruikt en ga dan naar de verleden tijd.', 'engels/vmbo-k'],
    ],
    vragen: [
      ['Voor welke klas zijn deze boeken?', 'Voor klas 1 en 2. Zit je in het examenjaar, kijk dan bij de <a href="/oefenboeken/examentraining-vmbo">examentraining voor het vmbo</a>.'],
      ['Is mavo hetzelfde als vmbo gt?', 'Mavo is een andere naam voor vmbo-tl. De leerwegen gl en tl doen bij wiskunde, Nederlands en Engels hetzelfde examen. Het boek voor gt past dus bij allebei.'],
    ],
  },
  {
    slug: 'havo', niveaus: ['havo'], naam: 'Havo', voor: 'havo',
    titel: 'Oefenboeken havo klas 1 en 2: wiskunde, Engels, Nederlands',
    omschrijving: 'Oefenboeken voor havo klas 1 en 2: algebra en vergelijkingen, teksten analyseren, Engels lezen en schrijven. Met voorbeeldvragen en antwoorden.',
    intro: 'Voor klas 1 en 2, en om bij te spijkeren voor klas 3. Wiskunde, Nederlands en Engels, met de stof waar je in de bovenbouw op verder bouwt.',
    kop: 'Waar gaat het om in de onderbouw van de havo?',
    tekst: [
      'Op de havo wordt van je verwacht dat je zelf verbanden legt. Bij wiskunde reken je niet alleen een som uit, je stelt ook een formule op en lost een vergelijking op. Haakjes wegwerken moet daarvoor vanzelf gaan, anders verlies je onderweg een minteken.',
      'Bij Nederlands en Engels lees je steeds vaker om iets met de tekst te doen: samenvatten, argumenten aanwijzen, een zakelijke mail beantwoorden. Daar komt op het eindexamen veel van terug.',
    ],
    hulp: [
      ['(x + 5)² wordt bij jou x² + 25', 'Schrijf het kwadraat uit als twee keer dezelfde haakjes. Dan zie je de 10x die je mist.', 'rekenen'],
      ['Je samenvatting is bijna net zo lang als de tekst', 'Laat voorbeelden en herhaling weg. Per alinea blijft één zin over.', 'nederlands'],
      ['Je Engelse mail klinkt te informeel', 'Leer vaste zinnen voor begin en slot, en wissel I want in voor I would like.', 'engels'],
      ['Vergelijkingen met x² lopen vast', 'Zet eerst alles aan één kant. Kies dan pas een van de drie methodes.', 'rekenen'],
    ],
    vragen: [
      ['Is dit ook geschikt voor een brugklas havo/vwo?', 'Ja. Wil je meer uitdaging, bekijk dan ook de voorbeeldvragen bij <a href="/oefenboeken/vwo">vwo</a>.'],
      ['Kan ik hiermee van mavo naar havo?', 'De boeken helpen om de stof van de onderbouw bij te spijkeren, vooral algebra. Voor de overstap naar havo 4 vraagt je school misschien meer. Overleg dat met je mentor.'],
      ['Ik doe dit jaar eindexamen. Welk boek heb ik nodig?', 'Dan past de <a href="/oefenboeken/examentraining-havo">examentraining voor de havo</a> beter. Daar zitten twee proefexamens per vak in.'],
    ],
  },
  {
    slug: 'vwo', niveaus: ['vwo'], naam: 'Vwo', voor: 'vwo',
    titel: 'Oefenboeken vwo klas 1 en 2: wiskunde, Nederlands, Engels',
    omschrijving: 'Oefenboeken voor vwo onderbouw en gymnasium: vergelijkingen en functies, argumenteren en Engelse grammatica. Met voorbeeldvragen en antwoorden.',
    intro: 'Voor de onderbouw van atheneum en gymnasium. Drie boeken die verder gaan dan een rijtje sommen: exact rekenen, een betoog opbouwen en Engels op hoog niveau.',
    kop: 'Wat vraagt het vwo van je?',
    tekst: [
      'Veel vwo-leerlingen kwamen op de basisschool mee zonder te leren. In de onderbouw houdt dat een keer op, vaak bij wiskunde. Je moet dan laten zien hoe je aan je antwoord komt, en het exact opschrijven: 2√3, niet 3,46.',
      'Bij Nederlands leer je redeneringen uit elkaar halen. Welk argument hoort bij welk standpunt, en waar zit een drogreden? Bij Engels gaat het om precisie, zoals het verschil tussen if I knew en if I had known.',
    ],
    hulp: [
      ['Je rekent alles uit op je rekenmachine', 'Oefen met machten en wortels zonder rekenmachine tot je het patroon ziet.', 'rekenen'],
      ['Je weet niet welke manier van ontbinden past', 'Kijk eerst of je iets buiten haakjes kunt halen. Dan pas de product-sommethode.', 'rekenen'],
      ['Je betoog overtuigt niet', 'Noem zelf het sterkste tegenargument en leg uit waarom het niet genoeg is.', 'nederlands'],
      ['Je Engels is goed, maar slordig', 'Conditionals en reported speech zijn de snelste winst.', 'engels'],
    ],
    vragen: [
      ['Voor welke klas zijn deze boeken?', 'Ze zijn gemaakt voor klas 1 en 2. De laatste hoofdstukken zijn pittig, dus in klas 3 kun je er ook nog mee herhalen.'],
      ['Zijn de boeken te doen zonder hulp?', 'Ja. Elk hoofdstuk begint met uitleg en uitgewerkte voorbeelden, en achterin staan alle antwoorden. Bij lastige opgaven staat erbij waarom.'],
      ['Welk boek heb ik nodig voor het eindexamen?', 'Kijk bij de <a href="/oefenboeken/examentraining-vwo">examentraining voor het vwo</a>.'],
    ],
  },
  {
    slug: 'examentraining', niveaus: [], naam: 'Examentraining', voor: 'je eindexamen',
    overzicht: ['examentraining-vmbo', 'examentraining-havo', 'examentraining-vwo'],
    h1: 'Examentraining voor je eindexamen',
    titel: 'Examentraining 2027 voor vmbo, havo en vwo',
    omschrijving: 'Oefenen voor je eindexamen Nederlands, Engels en wiskunde. Met de examendata van 2027, een planning en per niveau een boek met twee proefexamens.',
    intro: 'Nederlands, Engels en wiskunde, voor elk niveau een eigen boek. Je oefent per soort vraag, maakt twee proefexamens en kijkt ze na met de uitwerkingen.',
    kop: 'Hoe bereid je je voor op het centraal examen?',
    tekst: [
      'Stof leren is de helft. De andere helft is weten wat een vraag van je wil. Bij wiskunde betekent bereken algebraïsch iets anders dan bereken. Bij Nederlands kost een antwoord met te veel woorden punten. Dat leer je alleen door te oefenen en streng na te kijken.',
      'Gebruik ook de oude examens op <a href="https://www.examenblad.nl/" rel="noopener">examenblad.nl</a>. Die zijn gratis en echt. Onze boeken komen daarvoor: ze leggen uit hoe je een soort vraag aanpakt, zodat je bij een oud examen niet meteen vastloopt.',
    ],
    tabel: {
      kop: 'Wanneer zijn de examens in 2027?',
      koppen: ['Niveau', 'Nederlands', 'Engels', 'Wiskunde'],
      rijen: [
        ['vmbo basis en kader', 'Digitaal, je school plant de dag', 'Digitaal, je school plant de dag', 'Digitaal, je school plant de dag'],
        ['vmbo gl en tl (mavo)', '14 mei, 13.30 tot 15.30 uur', '19 mei, 13.30 tot 15.30 uur', '20 mei, 13.30 tot 15.30 uur'],
        ['havo', '18 mei, 13.30 tot 16.30 uur', '25 mei, 13.30 tot 16.00 uur', 'Wiskunde A: 14 mei, 13.30 tot 16.30 uur'],
        ['vwo', '21 mei, 13.30 tot 16.30 uur', '18 mei, 13.30 tot 16.00 uur', 'Wiskunde A: 28 mei, 13.30 tot 16.30 uur'],
      ],
      bron: 'Eerste tijdvak 2027, volgens de roosters van DUO voor <a href="https://duo.nl/images/1e-tv-rooster-vmbo-gltl-2027.pdf" rel="noopener">vmbo gl en tl</a>, <a href="https://duo.nl/images/1e-tv-rooster-havo-2027.pdf" rel="noopener">havo</a> en <a href="https://duo.nl/images/1e-tv-rooster-vwo-2027.pdf" rel="noopener">vwo</a>. Kijk voor de zekerheid ook op het rooster van je school.',
    },
    hulpKop: 'Een planning die je volhoudt',
    hulp: [
      ['Vanaf januari', 'Maak proefexamen 1, ook als je nog niet alles kent. Je ziet meteen waar je punten verliest.'],
      ['Februari en maart', 'Werk elke week één hoofdstuk door, te beginnen met het zwakste. Kijk na met de uitwerkingen en schrijf op wat je steeds fout doet.'],
      ['April', 'Maak proefexamen 2 op tijd en zonder telefoon. Daarna oude examens van examenblad.nl.'],
      ['De laatste week', 'Alleen herhalen. Lees je eigen foutenlijstje en de examentips, en slaap genoeg.'],
    ],
    vragen: [
      ['Zijn dit oude examens?', 'Nee. Alle opgaven en teksten zijn zelf geschreven en opgebouwd zoals een echt centraal examen. Oude examens staan gratis op examenblad.nl en zijn een goede volgende stap.'],
      ['Is er ook een boek voor wiskunde B?', 'Nog niet. Voor havo en vwo is er wiskunde A. Heb je wiskunde B, dan passen deze boeken niet bij je examen.'],
      ['Wanneer moet ik beginnen met oefenen?', 'Drie maanden voor het examen is ruim genoeg als je er elke week een paar uur aan besteedt. Begin je later, maak dan eerst een proefexamen en kies de twee onderdelen waar de meeste punten liggen.'],
    ],
  },
  {
    slug: 'examentraining-vmbo', niveaus: ['ex-vmbo-b', 'ex-vmbo-k', 'ex-vmbo-gt'], naam: 'Examentraining vmbo', voor: 'het vmbo-examen', ouder: 'examentraining',
    h1: 'Examentraining vmbo basis, kader en gt',
    titel: 'Examentraining vmbo en mavo: wiskunde, Nederlands, Engels',
    omschrijving: 'Oefenen voor het vmbo-examen: basis, kader, gt en mavo. Boeken voor wiskunde, Nederlands en Engels met twee proefexamens en uitwerkingen.',
    intro: 'Negen boeken, drie per leerweg. Je leest hoe het examen werkt, oefent per soort vraag en maakt twee proefexamens die je zelf kunt nakijken.',
    kop: 'Hoe ziet het vmbo-examen eruit?',
    tekst: [
      'Doe je basis of kader, dan maak je Nederlands, Engels en wiskunde op de computer. Er is geen vaste landelijke dag: je school maakt het rooster. Vraag dus op tijd wanneer jij aan de beurt bent. Op de computer schrijf je bij wiskunde nog steeds je berekening op, want ook tussenstappen leveren punten op.',
      'Doe je gl of tl (mavo), dan zit je met de rest van het land tegelijk in de gymzaal. Nederlands is op 14 mei 2027, Engels op 19 mei en wiskunde op 20 mei. Elk examen duurt twee uur.',
    ],
    hulp: [
      ['Je leest over getallen heen bij wiskunde', 'Lees eerst de vraag en zoek dan pas in de tabel of tekening wat je nodig hebt.', 'rekenen/ex-vmbo-b'],
      ['Formules maken je zenuwachtig', 'Vul eerst de getallen in en schrijf dat op. Dan pas uitrekenen.', 'rekenen/ex-vmbo-k'],
      ['Je twijfelt vaak tussen twee antwoorden', 'Zoek de zin in de tekst die één van de twee uitsluit.', 'nederlands/ex-vmbo-k'],
      ['Je kent te weinig Engelse woorden', 'Je mag een woordenboek gebruiken, maar raden uit de zin gaat sneller. Dat kun je leren.', 'engels/ex-vmbo-gt'],
    ],
    vragen: [
      ['Welk boek past bij mijn leerweg?', 'Basis en kader hebben elk een eigen boek, omdat de examens verschillen. Gl en tl maken hetzelfde examen, dus daar is één boek voor. Mavo is hetzelfde als tl.'],
      ['Is oefenen op papier wel handig voor een digitaal examen?', 'Voor de stof en de aanpak maakt het niet uit. Oefen daarnaast één keer op de computer, zodat je weet hoe het programma werkt. Je docent kan je laten zien waar dat kan.'],
      ['Zitten er antwoorden bij de proefexamens?', 'Ja, bij elke vraag staat een uitwerking. In de boeken voor gt en mavo staat er ook een normering bij, zodat je kunt schatten wat je zou halen.'],
    ],
  },
  {
    slug: 'examentraining-havo', niveaus: ['ex-havo'], naam: 'Examentraining havo', voor: 'het havo-examen', ouder: 'examentraining',
    h1: 'Examentraining havo',
    titel: 'Examentraining havo: wiskunde A, Nederlands en Engels',
    omschrijving: 'Oefenen voor het havo-examen 2027: wiskunde A, Nederlands en Engels. Per vak een boek met twee proefexamens, normering en uitwerkingen.',
    intro: 'Wiskunde A, Nederlands en Engels. Elk boek heeft uitleg per soort examenvraag en twee proefexamens met normering, zodat je weet waar je staat.',
    kop: 'Hoe ziet het havo-examen eruit?',
    tekst: [
      'Bij wiskunde A krijg je drie uur en mag je de grafische rekenmachine gebruiken. Schrijf steeds op welke functie je gebruikt, want alleen een getal levert vaak maar een deel van de punten op. Kansrekening hoort bij het schoolexamen. Die staat daarom niet in het boek.',
      'Nederlands en Engels gaan over lezen. Bij Nederlands zijn er drie uur voor zakelijke teksten, met vragen over verbanden, argumenten en de hoofdgedachte. Bij Engels heb je tweeënhalf uur. Een woordenboek mag bij allebei.',
      'In 2027 is wiskunde A op 14 mei, Nederlands op 18 mei en Engels op 25 mei, steeds om 13.30 uur.',
    ],
    hulp: [
      ['Je haalt lineair en exponentieel door elkaar', 'Komt er steeds evenveel bij, of wordt het steeds keer hetzelfde? Dat is de eerste vraag bij elke tabel.', 'rekenen'],
      ['Je antwoorden bij Nederlands zijn te lang', 'Tel je woorden. Is je antwoord goed na twaalf woorden, stop dan.', 'nederlands'],
      ['Gatenteksten bij Engels gaan mis', 'Bepaal eerst het verband: tegenstelling, gevolg of voorbeeld. Dan pas de opties.', 'engels'],
      ['Je hebt nooit genoeg tijd', 'Verdeel vooraf de minuten over de punten en oefen dat met een proefexamen.', 'rekenen'],
    ],
    vragen: [
      ['Zijn de proefexamens net zo lang als het echte examen?', 'Nee, ze zijn korter: 120 minuten per proefexamen. Zo kun je er een op een middag maken en ook nakijken. Voor de volle lengte gebruik je daarna een oud examen van examenblad.nl.'],
      ['Kan ik met deze boeken ook mijn schoolexamen voorbereiden?', 'Voor een deel. Leesvaardigheid, argumentatie en formules komen ook in schoolexamens terug. Onderdelen die alleen in het schoolexamen zitten, zoals kansrekening, staan er niet in.'],
    ],
  },
  {
    slug: 'examentraining-vwo', niveaus: ['ex-vwo'], naam: 'Examentraining vwo', voor: 'het vwo-examen', ouder: 'examentraining',
    h1: 'Examentraining vwo',
    titel: 'Examentraining vwo: wiskunde A, Nederlands en Engels',
    omschrijving: 'Oefenen voor het vwo-examen 2027: wiskunde A, Nederlands en Engels. Per vak een boek met twee proefexamens, normering en uitwerkingen.',
    intro: 'Wiskunde A, Nederlands en Engels. Met uitleg over wat een vraag precies van je wil en twee proefexamens per vak, inclusief normering en uitwerkingen.',
    kop: 'Hoe ziet het vwo-examen eruit?',
    tekst: [
      'Bij wiskunde A maakt één woord veel uit. Staat er algebraïsch of exact, dan laat je elke stap zien en telt een antwoord uit de grafische rekenmachine niet volledig mee. Kansverdelingen en hypothesetoetsen horen bij het schoolexamen. Het boek gaat over formules, groei, rijen, telproblemen en differentiëren.',
      'Bij Nederlands zijn de meeste vragen open. Punten verlies je vooral door antwoorden die half zijn: een vraag van drie punten vraagt meestal drie dingen. Bij Engels lees je ongeveer twaalf teksten in tweeënhalf uur. De tekst snappen is niet genoeg, je moet ook zien wat de schrijver ervan vindt.',
      'In 2027 is Engels op 18 mei, Nederlands op 21 mei en wiskunde A op 28 mei, steeds om 13.30 uur.',
    ],
    hulp: [
      ['Logaritmen blijven abstract', 'Lees een logaritme als een vraag: 2 tot de hoeveelste is 8? Reken daarna pas met de regels.', 'rekenen'],
      ['Je noemt een drogreden, maar krijgt geen punten', 'Benoemen is stap één. Leg ook uit waarom de redenering in deze tekst niet klopt.', 'nederlands'],
      ['Bij Engels lijken twee antwoorden goed', 'Eén is vaak waar, maar niet gevraagd. Lees de vraag opnieuw en kijk wat er direct na het gat komt.', 'engels'],
      ['Afgeleiden kun je, toepassen niet', 'Oefen de stap ervoor: van een verhaal naar een formule met één variabele.', 'rekenen'],
    ],
    vragen: [
      ['Hoe zwaar zijn de proefexamens?', 'Ze zijn opgebouwd zoals het echte examen, met zelfgeschreven teksten en opgaven. Bij wiskunde A duurt een proefexamen 150 minuten. Bij Nederlands en Engels is dat 120 minuten, en 150 minuten voor het tweede proefexamen Engels.'],
      ['Staan er ook oude examenvragen in?', 'Nee, alles is nieuw geschreven. Je kunt daarna dus nog alle oude examens van examenblad.nl maken zonder dat je de vragen al kent.'],
    ],
  },
];
