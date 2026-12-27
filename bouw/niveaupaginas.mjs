// Maakt de pagina's per niveau in /oefenboeken/ en zet ze in sitemap.xml.
// Gebruik: node bouw/niveaupaginas.mjs
// Draai dit na elke wijziging van een prijs, titel of hoofdstuk in oefenboeken.html, anders lopen de pagina's achter.
// Verander de bestanden in /oefenboeken/ niet met de hand: ze worden overschreven.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { PAGINAS } from './niveaupaginas-tekst.mjs';

const WORTEL = new URL('../', import.meta.url);
const SITE = 'https://goedgeleerd.com';
const lees = f => readFileSync(new URL(f, WORTEL), 'utf8');

// De winkel is de bron voor prijzen, titels, hoofdstukken en aantallen.
const winkel = lees('oefenboeken.html');
const begin = winkel.indexOf('const NIVEAUS='), eind = winkel.indexOf('// ---- Opbouw ----');
if (begin < 0 || eind < begin) throw new Error('De boekgegevens staan niet meer op de verwachte plek in oefenboeken.html');
const { NIVEAUS, VAKKEN, INHOUD, BOEK, bundelPrijs } = new Function(winkel.slice(begin, eind) + ';return{NIVEAUS,VAKKEN,INHOUD,BOEK,bundelPrijs}')();
const EXTRA = JSON.parse(lees('bouw/boeken.json'));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const kaal = s => s.replace(/<[^>]+>/g, '');
const euro = p => '€ ' + p.toFixed(2).replace('.', ',').replace(',00', ',-');
const klein = s => s[0].toLowerCase() + s.slice(1);
const rijtje = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' en ' + l.at(-1);
const TOETS = /toets|examen|eindspel|elke dag tien|woordkaartjes|antwoorden|uitwerkingen/i;

function boeken(niveauId) {
  const n = NIVEAUS.find(x => x.id === niveauId);
  return Object.keys(VAKKEN).filter(v => INHOUD[v][n.id]).map(vak => {
    const id = vak + '/' + n.id, v = VAKKEN[vak], ex = n.school === 'ex';
    const [titel, tek, tip, hs] = INHOUD[vak][n.id].split('|'), [blz, opgaven] = BOEK[id];
    let naam = n.school !== 'basis' && n.id !== 'ex-doorstroom' && v.vo ? v.vo : v.naam;
    if (vak === 'rekenen' && /^ex-(havo|vwo)$/.test(n.id)) naam = 'Wiskunde A';
    if (vak === 'nederlands' && n.id === 'ex-doorstroom') naam = 'Lezen en taal';
    const kop = titel.replace(/^(Rekenen|Nederlands): /, '').replace(/^Examentraining (\w)/, (m, c) => c.toUpperCase());
    return { id, vak, naam, titel, kop: kop[0].toUpperCase() + kop.slice(1), tek, tip, hs: hs.split(';'), blz, opgaven, prijs: n.prijs, n, ex, zaak: !!v.zaak, kl: v.kl, kt: v.kt, bg: v.bg, en: vak === 'engels' && !ex, ...EXTRA[id] };
  });
}

const kaft = b => `<div class="omslag" style="--kl:${b.kl};--kt:${b.kt}" aria-hidden="true"><small>${esc(b.naam)}</small><b${b.kop.length > 20 ? ' class="lang"' : ''}${b.en ? ' lang="en"' : ''}>${esc(b.kop)}</b><i>${esc(b.tek)}</i><span>${esc(b.n.id === 'ex-doorstroom' ? 'groep 8' : b.n.kort)}</span></div>`;

function boekBlok(b, meer) {
  const anker = meer ? b.id.replace('/', '-') : b.vak;
  const leer = b.hs.filter(h => !TOETS.test(h) && b.leert[h]), proef = b.hs.filter(h => /toets|examen|eindspel/i.test(h) && !/^Zo werkt|^Theorie/.test(h));
  const werkt = b.hs.find(h => /^Zo werkt/.test(h));
  const extra = [
    ...proef.map(h => klein(h)),
    b.hs.includes('Elke dag tien minuten') && 'een kort rijtje sommen voor elke dag',
    b.hs.includes('Woordkaartjes') && 'woordkaartjes om uit te knippen',
    b.ex ? 'uitwerkingen bij elke vraag' : 'alle antwoorden achterin',
  ].filter(Boolean);
  const kop = b.ex || /^Klaar voor de doorstroomtoets/.test(b.kop) ? `${b.titel}` : `${b.naam}: ${b.kop}`;
  return `<article class="boekblok" id="${anker}" style="--kl:${b.kl};--bg:${b.bg}">
    <div class="zij">${kaft(b)}</div>
    <div class="over">
      <h3>${esc(kop)}</h3>
      <p class="cijfers">${b.blz} bladzijden, ${b.opgaven} oefeningen${meer ? ', ' + esc(b.n.naam) : ''}</p>
      <table class="leert"><thead><tr><th>Hoofdstuk</th><th>Wat je leert</th></tr></thead><tbody>
${werkt ? `        <tr><td>${esc(werkt)}</td><td>${esc(b.leert[werkt])}</td></tr>\n` : ''}${leer.map(h => `        <tr><td${b.en ? ' lang="en"' : ''}>${esc(h)}</td><td>${esc(b.leert[h])}</td></tr>`).join('\n')}
      </tbody></table>
      <p class="ook"><b>Ook in dit boek:</b> ${esc(rijtje(extra))}.</p>
      <div class="proef">
        <h4>Probeer drie vragen</h4>
        <ol>
${b.vragen.map(([q, a]) => `          <li><details><summary>${esc(q.replace(/__/g, '..'))}</summary><p>${esc(a)}</p></details></li>`).join('\n')}
        </ol>
        <p class="tip"><b>${b.ex ? 'Examentip' : 'Tip uit het boek'}:</b> ${esc(b.tip)}</p>
      </div>
      <div class="koop"><p class="prijs">${euro(b.prijs)}<small>PDF per mail, na betaling</small></p><div class="knoppen"><a class="btn" href="/oefenboeken#${b.n.id}/${b.vak}" aria-label="Bestel dit boek: ${esc(kop)}">Bestel dit boek</a><a class="btn lijn" href="/oefenboeken#${b.n.id}/${b.vak}/kijk" aria-label="Kijk binnen: ${esc(kop)}">Kijk binnen</a></div></div>
    </div>
  </article>`;
}

function bundels(groep, n) {
  const uit = [];
  for (const [zaak, code] of [[false, 'bundel'], [true, 'bundel-zaak']]) {
    const l = groep.filter(b => b.zaak === zaak);
    if (l.length < 2) continue;
    const los = l.reduce((a, b) => a + b.prijs, 0), p = bundelPrijs(los);
    const soort = zaak ? 'Alle zaakvakken' : l.length === 2 ? 'Beide boeken' : 'Alle drie';
    uit.push(`<div><h3>${soort} voor ${esc(n.kort)}</h3><p>${esc(rijtje(l.map(b => b.naam)))} samen voor <b>${euro(p)}</b> in plaats van ${euro(los)}. <a href="/oefenboeken#${n.id}/${code}">Bestel de bundel</a></p></div>`);
  }
  return uit;
}

const FAQ_VAST = [
  ['Hoe krijg ik het boek?', 'Je bestelt via WhatsApp en krijgt een Tikkie. Zodra je betaald hebt, mailen we de PDF, meestal dezelfde dag en uiterlijk de volgende dag. Je kunt het boek dus niet meteen zelf downloaden. Printen mag zo vaak je wilt voor je eigen gezin.'],
  ['Krijg ik korting als ik bijles volg?', 'Ja, met <a href="/#tarieven">bijles van Goedgeleerd</a> krijg je 30% korting op de oefenboeken. Zet bij je bestelling in WhatsApp dat je bijles volgt, dan gaat het van je Tikkie af.'],
];

const basis = PAGINAS.filter(p => p.slug.startsWith('groep-')), rest = PAGINAS.filter(p => !basis.includes(p));
const link = (p, nu) => `<a href="/oefenboeken/${p.slug}"${p === nu ? ' aria-current="page"' : ''}>${esc(p.naam)}</a>`;

function pagina(p) {
  const url = `${SITE}/oefenboeken/${p.slug}`, og = `${SITE}/og-boeken/${p.slug}.png`;
  const h1 = p.h1 || `Oefenboeken voor ${p.voor}`;
  const groepen = p.niveaus.map(id => boeken(id)), alle = groepen.flat(), meer = p.niveaus.length > 1;
  const ouder = p.ouder && PAGINAS.find(x => x.slug === p.ouder);
  const kinderen = (p.overzicht || []).map(s => PAGINAS.find(x => x.slug === s));
  const toon = alle.length ? alle : kinderen.flatMap(k => boeken(k.niveaus.at(-1)));
  const stapel = meer ? groepen.map(g => g[0]) : p.overzicht ? kinderen.map(k => boeken(k.niveaus.at(-1))[kinderen.indexOf(k)]) : toon.slice(0, 3);
  const vanaf = Math.min(...(alle.length ? alle : kinderen.flatMap(k => k.niveaus.flatMap(boeken))).map(b => b.prijs));
  const anker = vak => vak.includes('/') ? vak.replace('/', '-') : vak;
  const boekVan = vak => alle.find(b => vak.includes('/') ? b.id === vak : b.vak === vak);
  for (const [, , vak] of p.hulp) if (vak && !boekVan(vak)) throw new Error(`${p.slug}: geen boek ${vak}`);

  const kruimels = [['Goedgeleerd', SITE + '/'], ['Oefenboeken', SITE + '/oefenboeken'], ...(ouder ? [[ouder.naam, `${SITE}/oefenboeken/${ouder.slug}`]] : []), [p.naam, url]];
  const graaf = [
    { '@type': 'CollectionPage', '@id': url + '#pagina', url, name: h1, description: p.omschrijving, inLanguage: 'nl-NL', image: og, isPartOf: { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Goedgeleerd' }, breadcrumb: { '@id': url + '#kruimels' }, ...(alle.length && { mainEntity: { '@id': url + '#lijst' } }) },
    { '@type': 'BreadcrumbList', '@id': url + '#kruimels', itemListElement: kruimels.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ];
  if (alle.length) graaf.push({
    '@type': 'ItemList', '@id': url + '#lijst', numberOfItems: alle.length, itemListElement: alle.map((b, i) => {
      const plek = `${url}#${meer ? b.id.replace('/', '-') : b.vak}`;
      return { '@type': 'ListItem', position: i + 1, item: {
        '@type': 'Product', '@id': plek, url: plek, sku: b.id.replace('/', '-'),
        name: b.ex ? b.titel : `Oefenboek ${b.naam} ${b.n.kort}: ${b.kop}`,
        description: `Oefenboek als PDF met ${b.blz} bladzijden en ${b.opgaven} oefeningen. Onderwerpen: ${rijtje(b.hs.filter(h => !TOETS.test(h)).map(h => b.en ? h : /^(Karel|Willem|De Tweede|De Eerste|Indonesië|Topografie)/.test(h) ? h : klein(h)))}.`,
        category: 'Oefenboeken', image: og, brand: { '@type': 'Brand', name: 'Goedgeleerd' },
        offers: { '@type': 'Offer', price: b.prijs.toFixed(2), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url: plek, seller: { '@type': 'Organization', '@id': SITE + '/#bedrijf', name: 'Goedgeleerd' } },
      } };
    }),
  });
  // < als \u003c, zodat een tekst het script nooit kan afsluiten
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graaf }).replace(/</g, '\\u003c');

  const hulp = p.hulp.map(([wat, tip, vak]) => {
    const b = vak && boekVan(vak);
    return `<div><dt>${esc(wat)}</dt><dd>${esc(tip)}${b ? ` <a href="#${anker(vak)}">Naar het boek ${esc(b.naam)}${meer ? ' ' + esc(b.n.kort) : ''}</a>` : ''}</dd></div>`;
  }).join('\n      ');

  const aanbod = p.overzicht ? `<section id="boeken">
  <div class="wrap">
    <h2>Kies je niveau</h2>
    <div class="rij">
${kinderen.map(k => { const g = k.niveaus.flatMap(boeken), pr = [...new Set(g.map(b => b.prijs))]; return `      <div><h3><a href="/oefenboeken/${k.slug}">${esc(k.naam)}</a></h3><p>${g.length} boeken: ${esc(rijtje([...new Set(g.map(b => b.naam))]))}${k.niveaus.length > 1 ? ', voor ' + esc(rijtje(k.niveaus.map(id => NIVEAUS.find(n => n.id === id).kort.replace(/^vmbo /, '')))) : ''}. ${pr.length > 1 ? 'Vanaf ' : ''}${euro(Math.min(...pr))} per boek.</p></div>`; }).join('\n')}
      <div><h3><a href="/oefenboeken/doorstroomtoets">Doorstroomtoets</a></h3><p>Zit je kind in groep 8? Dan zijn er twee boeken voor de doorstroomtoets, voor rekenen en voor lezen en taal.</p></div>
    </div>
  </div>
</section>` : `<section class="boeken" id="boeken">
  <div class="wrap">
    <h2>${alle.length === 2 ? 'De twee boeken' : `De ${{ 3: 'drie', 4: 'vier', 5: 'vijf', 7: 'zeven', 9: 'negen' }[alle.length]} boeken`}</h2>
${groepen.map((g, i) => `${meer ? `  <h3 class="niveaukop" id="${p.niveaus[i]}">${esc(g[0].n.naam[0].toUpperCase() + g[0].n.naam.slice(1))}</h3>\n` : ''}  ${g.map(b => boekBlok(b, meer)).join('\n  ')}
  <div class="rij bundels">${bundels(g, g[0].n).join('')}</div>`).join('\n')}
  </div>
</section>`;

  return `<!DOCTYPE html>
<!-- Gemaakt door bouw/niveaupaginas.mjs. Pas de teksten daar aan, niet hier. -->
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.titel)} | Goedgeleerd</title>
<meta name="description" content="${esc(p.omschrijving)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_NL">
<meta property="og:site_name" content="Goedgeleerd">
<meta property="og:title" content="${esc(p.titel)}">
<meta property="og:description" content="${esc(p.omschrijving)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(h1)}, van Goedgeleerd">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${ld}</script>
<link rel="preload" href="/font/dm-serif-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/font/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/bijles.css">
<link rel="stylesheet" href="/niveau.css">
</head>
<body>
<header class="nav">
  <a class="brand" href="/">Goedgeleerd</a>
  <nav aria-label="Hoofdmenu">
    <div class="lijst" id="menu"><a href="/#vakken">Vakken</a><a href="/#tarieven">Bijles</a><a href="/oefenboeken" aria-current="true">Oefenboeken</a><a href="/rekenwereld">RekenWereld</a><a href="/#reviews">Reviews</a></div><a class="cta" href="#boeken"><span class="lang">Bekijk de boeken</span><span class="kort">Boeken</span></a><button class="menuknop" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"></button>
  </nav>
</header>

<main>
<section class="hero">
  <div class="wrap">
    <div>
      <nav class="kruimels" aria-label="Kruimelpad"><a href="/oefenboeken">Oefenboeken</a>${ouder ? `<a href="/oefenboeken/${ouder.slug}">${esc(ouder.naam)}</a>` : ''}<span aria-current="page">${esc(p.naam)}</span></nav>
      <h1>${esc(h1)}</h1>
      <p class="sub">${p.intro}</p>
      <a class="btn" href="#boeken">Bekijk de boeken</a>
      <p class="vanaf">Vanaf ${euro(vanaf)} per boek. Je krijgt de PDF na betaling in je mail.</p>
    </div>
    <div class="waaier">${stapel.map(kaft).join('')}</div>
  </div>
</section>

<section id="leren">
  <div class="wrap twee">
    <h2>${esc(p.kop)}</h2>
    <div class="tekst">
${p.tekst.map(t => `      <p>${t}</p>`).join('\n')}
    </div>
  </div>
</section>
${p.tabel ? `
<section class="data" id="data">
  <div class="wrap">
    <h2>${esc(p.tabel.kop)}</h2>
    <table class="tab verg"><thead><tr>${p.tabel.koppen.map(k => `<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>
${p.tabel.rijen.map(([a, ...r]) => `      <tr><th scope="row">${esc(a)}</th>${r.map((c, i) => `<td data-k="${esc(p.tabel.koppen[i + 1])}">${esc(c)}</td>`).join('')}</tr>`).join('\n')}
    </tbody></table>
    <p class="bron">${p.tabel.bron}</p>
  </div>
</section>
` : ''}
<section class="zacht" id="hulp">
  <div class="wrap">
    <h2>${esc(p.hulpKop || (p.slug.startsWith('groep-') ? 'Merk je dit bij je kind?' : 'Herken je dit?'))}</h2>
    <dl class="rij">
      ${hulp}
    </dl>
  </div>
</section>

${aanbod}

<section class="zacht" id="vragen">
  <div class="wrap twee">
    <h2>Vragen over ${esc(p.overzicht ? 'examentraining' : 'deze boeken')}</h2>
    <div class="klapper">
${[...p.vragen, ...FAQ_VAST].map(([q, a]) => `      <details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section id="niveaus">
  <div class="wrap">
    <h2>Een ander niveau</h2>
    <nav class="niveaus" aria-label="Alle niveaus">
      <div><h3>Basisschool</h3><p>${basis.map(q => link(q, p)).join('')}${link(PAGINAS.find(q => q.slug === 'doorstroomtoets'), p)}</p></div>
      <div><h3>Middelbare school</h3><p>${rest.filter(q => ['vmbo', 'havo', 'vwo'].includes(q.slug)).map(q => link(q, p)).join('')}</p></div>
      <div><h3>Eindexamen</h3><p>${rest.filter(q => q.slug.startsWith('examentraining')).map(q => link(q, p)).join('')}</p></div>
    </nav>
  </div>
</section>
</main>
<footer class="ft"><div class="wrap"><span>© 2026 Goedgeleerd</span><nav aria-label="Voettekst"><a href="/">Bijles in Utrecht</a><a href="/online-bijles">Online bijles</a><a href="/oefenboeken">Oefenboeken</a><a href="/rekenwereld">RekenWereld</a><a href="/over-ons">Over ons</a><a href="/voorwaarden">Voorwaarden</a><a href="/voorwaarden#annuleren">Aankoop annuleren</a><a href="/privacy">Privacy</a></nav></div></footer>
<script>
// Menu op kleine schermen: de knop opent de lijst, een klik ernaast, een link of Escape sluit hem.
{
const knop=document.querySelector('.menuknop'),balk=knop.parentElement;
const zet=o=>{balk.classList.toggle('open',o);knop.setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>zet(knop.contains(e.target)&&!balk.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&balk.classList.contains('open')){zet(false);knop.focus()}});
balk.addEventListener('focusout',e=>{if(e.relatedTarget&&!balk.contains(e.relatedTarget))zet(false)});
}
</script>
</body>
</html>
`;
}

mkdirSync(new URL('oefenboeken/', WORTEL), { recursive: true });
let sitemap = lees('sitemap.xml');
const vandaag = new Date().toISOString().slice(0, 10);
for (const p of PAGINAS) {
  if (kaal(p.titel).length > 60 || p.omschrijving.length > 160) console.warn(`Te lang voor Google: ${p.slug} (${p.titel.length}/${p.omschrijving.length})`);
  const bestand = new URL(`oefenboeken/${p.slug}.html`, WORTEL), nieuw = pagina(p);
  let oud = ''; try { oud = readFileSync(bestand, 'utf8'); } catch {}
  if (oud === nieuw) continue;
  writeFileSync(bestand, nieuw);
  // de datum in de sitemap gaat alleen omhoog als de pagina echt veranderd is
  const loc = `<loc>${SITE}/oefenboeken/${p.slug}</loc>`, blok = `  <url>\n    ${loc}\n    <lastmod>${vandaag}</lastmod>\n  </url>\n`;
  sitemap = sitemap.includes(loc) ? sitemap.replace(new RegExp(`(${loc}\\s*<lastmod>)[^<]*`), `$1${vandaag}`) : sitemap.replace('</urlset>', blok + '</urlset>');
  console.log('Gemaakt: /oefenboeken/' + p.slug);
}
writeFileSync(new URL('sitemap.xml', WORTEL), sitemap);
