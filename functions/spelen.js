// De spelpagina. Zonder geldig account ga je naar /inloggen.
import { wieIsDit, spelerCookie, naar } from './_toegang.js';

export async function onRequest({ request, env }) {
  const wie = await wieIsDit(request, env, true);
  if (!wie) return naar('/inloggen');
  if (wie.verlopen) return naar('/inloggen?verlopen');

  const bestand = await env.ASSETS.fetch(new URL('/spelen', request.url));
  const gegevens = wie.rol === 'beheer' ? 'data-rol="beheer"' : `data-rol="speler" data-account="${wie.naam}" data-tot="${wie.tot}"`;
  const html = (await bestand.text()).replace('<html lang="nl">', `<html lang="nl" ${gegevens}>`);
  const headers = new Headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  if (wie.rol === 'speler') headers.append('set-cookie', await spelerCookie(env, wie));
  return new Response(html, { status: bestand.status, headers });
}
