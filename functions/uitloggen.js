import { eigenSite, naar, wisSpeler, wisBeheer } from './_toegang.js';

export async function onRequestPost({ request }) {
  if (!eigenSite(request)) return new Response('Niet toegestaan', { status: 403 });
  const res = naar('/rekenwereld', wisSpeler);
  res.headers.append('set-cookie', wisBeheer);
  return res;
}
export const onRequestGet = () => naar('/rekenwereld');
