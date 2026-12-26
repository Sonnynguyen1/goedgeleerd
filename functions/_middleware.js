// Houdt de bestanden van het spel (/spel/...) achter de login.
// Dit draait voor de hele site en niet alleen voor /spel/*: Cloudflare geeft een bestand ook terug
// op een vermomd adres zoals /%73pel/js/app.js, en dat zou een controle op alleen /spel/* missen.
// _routes.json slaat de drukste openbare pagina's over.
import { SITE, wieIsDit } from './_toegang.js';

// Het echte pad achter een adres: %-codes, dubbele schuine strepen en ../ uitgewerkt.
function echtPad(pad) {
  for (let i = 0; i < 5 && pad.includes('%'); i++) {
    try { pad = decodeURIComponent(pad); } catch { return null; }
  }
  if (pad.includes('%')) return null;
  const delen = [];
  for (const deel of pad.replace(/\\/g, '/').split('/')) {
    if (deel === '..') delen.pop();
    else if (deel && deel !== '.') delen.push(deel);
  }
  return '/' + delen.join('/');
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const adres = url.pathname;
  // Eén vast adres: inloggen en het bewaarde spel gelden per domein, dus www zou een tweede, leeg spel geven.
  // /api/ blijft werken op www, want een formulier van de openbare pagina's kan zo'n omleiding niet volgen.
  if (url.hostname === 'www.' + new URL(SITE).hostname && request.method === 'GET' && !adres.startsWith('/api/')) {
    return Response.redirect(SITE + adres + url.search, 301);
  }
  const pad = echtPad(adres);
  if (pad === null) return new Response('Onbekend adres', { status: 400 });
  if (!pad.toLowerCase().startsWith('/spel/')) return next();
  if (pad !== adres) return new Response('Niet gevonden', { status: 404 });
  if (pad.startsWith('/spel/beeld/uitleg/')) return next(); // plaatjes van de openbare pagina /rekenwereld

  const wie = await wieIsDit(request, env);
  if (!wie?.rol) return new Response('Log eerst in op /inloggen.', { status: 403, headers: { 'cache-control': 'no-store', 'content-type': 'text/plain; charset=utf-8' } });
  const res = await next();
  const uit = new Response(res.body, res);
  // "private": alleen de browser van de speler mag dit bewaren, geen gedeelde cache.
  uit.headers.set('cache-control', /^\/spel\/(beeld|font)\//.test(pad) ? 'private, max-age=604800' : 'private, no-cache');
  return uit;
}
