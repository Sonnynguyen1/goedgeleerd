// Toegang tot RekenWereld: accounts, wachtwoorden, cookies en de paginastijl.
// Dit bestand is zelf geen pagina. De accounts staan in dezelfde KV als de reviews (binding: REVIEWS):
//   rw:acc:<naam>  metadata {tot, notitie, proef}   tot = laatste dag waarop het account werkt, proef = gratis proef
//   rw:ww:<naam>   {zout, hash, v}           v is de willekeurige inlogcode in de cookie, nieuw bij elk nieuw wachtwoord
//   rw:mis:<hash>  teller van foute pogingen per internetverbinding, verdwijnt na een kwartier
// tot en wachtwoord staan apart, zodat verlengen nooit een net gewijzigd wachtwoord terugzet.
// Let op: KV loopt tot een minuut achter en onthoudt zo lang ook dat een sleutel NIET bestaat. Lees dus
// nooit iets met get() vlak voordat je het voor het eerst opslaat.

const COOKIE = '__Host-gg-speler';
const BEHEER_COOKIE = '__Host-gg-beheer';
const DAG = 86400;
const MAX_FOUT = 8;
// De wachtwoorden zijn willekeurig gemaakt, en het gratis Workers-plan geeft 10 ms rekentijd per verzoek.
const RONDES = 20000;
export const WHATSAPP = '31644977294';
export const SITE = 'https://goedgeleerd.com';

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const willekeurig = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));

function gelijk(a, b) {
  if (a.length !== b.length) return false;
  let verschil = 0;
  for (let i = 0; i < a.length; i++) verschil |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return verschil === 0;
}

async function hmac(sleutel, tekst) {
  const k = await crypto.subtle.importKey('raw', enc.encode(sleutel), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(tekst)));
}

async function wachtwoordHash(wachtwoord, zout) {
  const k = await crypto.subtle.importKey('raw', enc.encode(wachtwoord), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(zout), iterations: RONDES }, k, 256));
}

// ---------- datums (JJJJ-MM-DD, Nederlandse tijd) ----------
export const vandaag = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

export function plusDagen(datum, dagen) {
  const d = new Date(datum + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + dagen);
  return d.toISOString().slice(0, 10);
}

export function plusMaanden(datum, maanden) {
  const [j, m, d] = datum.split('-').map(Number);
  const laatste = new Date(Date.UTC(j, m - 1 + maanden + 1, 0)).getUTCDate(); // 31 januari + 1 maand = 28 februari
  return new Date(Date.UTC(j, m - 1 + maanden, Math.min(d, laatste))).toISOString().slice(0, 10);
}

export const isDatum = (s) => /^20\d\d-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s));
export const mooieDatum = (s) => new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(s + 'T12:00:00Z'));

// ---------- cookies ----------
function leesCookie(request, naam) {
  for (const deel of (request.headers.get('cookie') || '').split(';')) {
    const i = deel.indexOf('=');
    if (i > 0 && deel.slice(0, i).trim() === naam) return deel.slice(i + 1).trim();
  }
  return '';
}

const zetCookie = (naam, waarde, seconden) => `${naam}=${waarde}; Path=/; Max-Age=${seconden}; HttpOnly; Secure; SameSite=Lax`;
export const wisSpeler = zetCookie(COOKIE, '', 0);
export const wisBeheer = zetCookie(BEHEER_COOKIE, '', 0);

const nu = () => Math.floor(Date.now() / 1000);

export const spelerCookie = ({ naam, v }) => zetCookie(COOKIE, naam + '.' + v, 60 * DAG);

const gezien = new Map(); // naam -> {t, acc, ww}, zodat niet elk spelbestand opnieuw KV leest

// Wie is er ingelogd? Geeft {rol:'beheer'}, {rol:'speler', naam, tot, v}, {verlopen:true} of null.
// Met vers=true wordt het account opnieuw opgehaald. Dat gebeurt bij elke keer openen van /spelen.
export async function wieIsDit(request, env, vers = false) {
  if (!env.REVIEWS) return null;
  if (await isBeheer(request, env)) return { rol: 'beheer' };
  const [naam, v] = leesCookie(request, COOKIE).split('.');
  if (!v || !isNaam(naam)) return null;
  let a = gezien.get(naam);
  if (vers || !a || a.ww.v !== v || nu() - a.t > 60) {
    const [acc, ww] = await Promise.all([leesAccount(env, naam), env.REVIEWS.get('rw:ww:' + naam, 'json')]);
    if (!acc || !ww) { gezien.delete(naam); return null; }
    a = { t: nu(), acc, ww };
    gezien.set(naam, a);
  }
  if (!gelijk(a.ww.v, v)) return null;
  if (a.acc.tot < vandaag()) return { verlopen: true };
  return { rol: 'speler', naam, tot: a.acc.tot, v };
}

// ---------- beheer ----------
// De cookie is ondertekend met het beheerwachtwoord zelf, dus inloggen hangt niet van KV af.
// Een nieuw BEHEER_WACHTWOORD logt overal uit.
const beheerTeken = (env, t) => hmac(env.BEHEER_WACHTWOORD, 'beheer|' + t);
export const beheerKlaar = (env) => Boolean(env.REVIEWS) && (env.BEHEER_WACHTWOORD || '').trim().length >= 12;

export async function isBeheer(request, env) {
  if (!beheerKlaar(env)) return false;
  const [gemaakt, sig] = leesCookie(request, BEHEER_COOKIE).split('.');
  if (!sig || !(nu() - Number(gemaakt) < 7 * DAG)) return false;
  return gelijk(sig, await beheerTeken(env, gemaakt));
}

export async function beheerLogin(env, poging) {
  const zout = willekeurig(16);
  // trim: bij plakken in Cloudflare of hier komt er makkelijk een spatie of regeleinde mee.
  if (!gelijk(await hmac(zout, poging.trim()), await hmac(zout, env.BEHEER_WACHTWOORD.trim()))) return null;
  const t = nu();
  return zetCookie(BEHEER_COOKIE, t + '.' + (await beheerTeken(env, t)), 7 * DAG);
}

// ---------- accounts ----------
export const netteNaam = (s) => String(s ?? '').trim().toLowerCase();
export const isNaam = (s) => /^[a-z0-9-]{3,30}$/.test(s);

export async function leesAccount(env, naam) {
  return (await env.REVIEWS.getWithMetadata('rw:acc:' + naam)).metadata;
}

export async function alleAccounts(env) {
  const lijst = [];
  let cursor;
  do {
    const blad = await env.REVIEWS.list({ prefix: 'rw:acc:', cursor });
    for (const k of blad.keys) if (k.metadata) lijst.push({ naam: k.name.slice(7), ...k.metadata });
    cursor = blad.list_complete ? undefined : blad.cursor;
  } while (cursor);
  return lijst;
}

export const bewaarAccount = (env, naam, { tot, notitie, proef }) => env.REVIEWS.put('rw:acc:' + naam, '1', { metadata: { tot, notitie, ...(proef && { proef: true }) } });

export async function nieuwWachtwoord(env, naam) {
  const wachtwoord = maakWachtwoord();
  const zout = willekeurig(16);
  await env.REVIEWS.put('rw:ww:' + naam, JSON.stringify({ zout, hash: await wachtwoordHash(wachtwoord, zout), v: willekeurig(16) }));
  return wachtwoord;
}

export async function verwijderAccount(env, naam) {
  await env.REVIEWS.delete('rw:acc:' + naam);
  await env.REVIEWS.delete('rw:ww:' + naam);
}

export async function controleerLogin(env, naam, wachtwoord) {
  const geldig = isNaam(naam) && wachtwoord.length <= 100;
  const ww = geldig ? await env.REVIEWS.get('rw:ww:' + naam, 'json') : null;
  // Ook zonder account rekenen, anders verraadt de wachttijd welke namen bestaan.
  const hash = await wachtwoordHash(wachtwoord.slice(0, 100), ww ? ww.zout : 'geen-account');
  if (!ww || !gelijk(hash, ww.hash)) return null;
  const acc = await leesAccount(env, naam);
  return acc ? { naam, tot: acc.tot, v: ww.v } : null;
}

const WOORDEN = ('anker appel banaan beker bever boom boter brief brood brug bus cactus citroen dak dolfijn doos draak druif eend egel ' +
  'emmer fiets fluit gitaar giraf glas gras haas hamer hert hond honing huis iglo jas kaars kaas kameel kasteel kat ketting kikker kip koffer ' +
  'kompas konijn kroon kruk kwast ladder lamp leeuw lepel maan mand mier molen motor muis muts nest noot olifant oven paard panda pannenkoek ' +
  'papegaai peer pen piano pinda pizza plant poes pompoen potlood raam raket regen ridder ring robot roos schaap schat schip schommel sjaal ' +
  'slak sleutel sneeuw sok spiegel spin steen ster stoel strand taart tafel tent tijger toren trein trommel tulp uil varken vis vlag vlieger ' +
  'vlinder vogel vork vos walvis water wiel wolk wortel zadel zebra zeep zon zwaan').split(' ');

function kies(n) { // eerlijk getal onder n
  const max = Math.floor(2 ** 32 / n) * n;
  let x;
  do x = crypto.getRandomValues(new Uint32Array(1))[0]; while (x >= max);
  return x % n;
}
const maakWachtwoord = () => [0, 0, 0].map(() => WOORDEN[kies(WOORDEN.length)]).join('-') + '-' + String(kies(1000)).padStart(3, '0');

// ---------- rem op raden ----------
async function misSleutel(request) {
  const ip = request.headers.get('cf-connecting-ip') || 'onbekend';
  return 'rw:mis:' + hex(await crypto.subtle.digest('SHA-256', enc.encode('rekenwereld:' + ip))).slice(0, 24);
}
export async function teVaakFout(request, env) {
  return Number(await env.REVIEWS.get(await misSleutel(request))) >= MAX_FOUT;
}
export async function telFout(request, env) {
  const k = await misSleutel(request);
  try {
    await env.REVIEWS.put(k, String(Number(await env.REVIEWS.get(k)) + 1), { expirationTtl: 900 });
  } catch { /* KV staat één keer schrijven per seconde toe: een gemiste tel is niet erg */ }
}

// Formulieren alleen aannemen vanaf de eigen site.
export const eigenSite = (request) => request.headers.get('origin') === new URL(request.url).origin;

// ---------- pagina's ----------
export const esc = (s) => String(s).replace(/[&<>"']/g, (t) => `&#${t.charCodeAt(0)};`);

export function naar(pad, cookie) {
  const headers = new Headers({ location: pad, 'cache-control': 'no-store' });
  if (cookie) headers.append('set-cookie', cookie);
  return new Response(null, { status: 303, headers });
}

export function pagina(titel, inhoud, { status = 200, breed = false } = {}) {
  return new Response(`<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)} | Goedgeleerd</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="preload" href="/font/dm-serif-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/font/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>${STIJL}</style>
</head>
<body>
<header><a class="merk" href="/">Goedgeleerd</a><a href="/rekenwereld">Over RekenWereld</a></header>
<main${breed ? ' class="breed"' : ''}>
${inhoud}
</main>
</body>
</html>`, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-frame-options': 'DENY',
      'referrer-policy': 'same-origin',
    },
  });
}

const STIJL = `
/* eigen lettertypen; de vervangers hebben dezelfde maten, zodat er niets verspringt tijdens het laden */
@font-face{font-family:"DM Serif Display";src:url(/font/dm-serif-display.woff2) format("woff2");font-display:swap}
@font-face{font-family:"DM Serif Display";font-style:italic;src:url(/font/dm-serif-display-cursief.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Instrument Sans";font-weight:400 700;src:url(/font/instrument-sans.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Kop vervanger";src:local("Georgia");ascent-override:103.6%;descent-override:33.5%;line-gap-override:0%}
@font-face{font-family:"Kop vervanger 2";src:local("Times New Roman"),local("Liberation Serif");size-adjust:109.8%;ascent-override:94.4%;descent-override:30.5%;line-gap-override:0%}
@font-face{font-family:"Tekst vervanger";src:local("Arial"),local("Liberation Sans");size-adjust:102.7%;ascent-override:94.5%;descent-override:24.3%;line-gap-override:0%}
:root{color-scheme:light;--ink:#1f1c14;--act:#2340d0;--act2:#172d9c;--yel:#ffd23f;--soft:#fff3c4;--paper:#fffefb;--rood:#a3220f;--serif:"DM Serif Display","Kop vervanger","Kop vervanger 2",Georgia,serif}
*{box-sizing:border-box;min-width:0}
body{margin:0;min-height:100vh;background:var(--yel);color:var(--ink);font:18px/1.5 "Instrument Sans","Tekst vervanger",system-ui,sans-serif}
:focus-visible{outline:3px solid var(--act);outline-offset:3px}
h1,h2,p,ul{margin:0;padding:0}ul{list-style:none}
h1{font:400 clamp(36px,6vw,54px)/1.05 var(--serif);text-wrap:balance}
h2{font:400 30px/1.15 var(--serif)}
a{color:inherit}
header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px max(20px,4vw)}
header a{display:inline-flex;align-items:center;min-height:44px;font-size:16px;font-weight:500}
header .merk{font:24px/1 var(--serif);text-decoration:none}
main{width:min(470px,100% - 32px);margin:clamp(12px,5vh,56px) auto 60px}
main.breed{width:min(1000px,100% - 32px)}
.blad{background:var(--paper);border-radius:14px;padding:clamp(22px,4vw,36px)}
.blad+.blad{margin-top:20px}
.blad>p{margin-top:.6em}
form.velden{display:grid;gap:16px;margin-top:22px}
label{display:grid;gap:5px;font-size:16px;font-weight:600}
label small{font-size:15px;font-weight:400}
input,select,textarea{width:100%;min-height:50px;border:1.5px solid #857d68;border-radius:8px;background:#fff;color:var(--ink);font:400 18px/1.4 "Instrument Sans","Tekst vervanger",system-ui,sans-serif;padding:10px 14px}
textarea{min-height:250px;resize:vertical}
button,.knop{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 26px;border:0;border-radius:999px;background:var(--act);color:#fff;font:600 18px "Instrument Sans","Tekst vervanger",system-ui,sans-serif;text-decoration:none;cursor:pointer}
button:hover,.knop:hover{background:var(--act2)}
.lijn{background:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.lijn:hover{background:var(--ink);color:#fff}
.klein{min-height:44px;padding:0 18px;font-size:16px}
.gevaar{background:var(--rood)}.gevaar:hover{background:#7d1808}
.fout{color:var(--rood);font-weight:600}
.rij{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px}
.kop{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:22px}
.nieuw{background:var(--ink);color:var(--paper)}
.twee{grid-template-columns:repeat(3,minmax(0,1fr));align-items:end}
.twee .rij{grid-column:1/-1;margin:0}
.label{display:inline-block;margin-left:8px;padding:2px 10px;border-radius:999px;background:var(--yel);font-size:15px;font-weight:600;vertical-align:2px}
.accounts{margin-top:12px}
.accounts>li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 24px;align-items:center;padding:18px 0;border-top:1.5px solid rgba(31,28,20,.2)}
.accounts b{font-size:20px;overflow-wrap:anywhere}
.accounts p{font-size:16px;overflow-wrap:anywhere}
.accounts .rij{margin:0}
details{grid-column:1/-1}
summary{display:inline-flex;align-items:center;min-height:44px;cursor:pointer;font-size:16px;text-decoration:underline}
@media(max-width:720px){.twee,.accounts>li{grid-template-columns:minmax(0,1fr)}}
`;
