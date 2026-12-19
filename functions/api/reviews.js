// Reviews voor Goedgeleerd: opgeslagen in Cloudflare KV (binding: REVIEWS).
// Elke review is een eigen sleutel "r:...". Verwijderen kan in Cloudflare:
// Storage & databases > Workers KV > goedgeleerd-reviews > sleutel verwijderen.

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

export async function onRequestGet({ env }) {
  if (!env.REVIEWS) return json({ error: 'niet-ingesteld' }, 503);
  const reviews = [];
  let cursor;
  do {
    const page = await env.REVIEWS.list({ prefix: 'r:', cursor });
    for (const k of page.keys) if (k.metadata) reviews.push(k.metadata);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor && reviews.length < 2000);
  return json({ reviews }); // nieuwste eerst
}

export async function onRequestPost({ request, env }) {
  if (!env.REVIEWS) return json({ error: 'niet-ingesteld' }, 503);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'fout' }, 400);
  }
  if (body.website) return json({ ok: true }); // spamval: stil negeren

  const naam = String(body.naam ?? '').trim().replace(/\s+/g, ' ');
  const tekst = String(body.tekst ?? '').trim().replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n');
  const sterren = Number(body.sterren);
  if (naam.length < 1 || naam.length > 40) return json({ error: 'naam' }, 400);
  if (tekst.length < 10 || tekst.length > 500) return json({ error: 'tekst' }, 400);
  if (!Number.isInteger(sterren) || sterren < 1 || sterren > 5) return json({ error: 'sterren' }, 400);

  // Maximaal één review per 10 minuten per internetverbinding (alleen een hash wordt kort bewaard).
  const ip = request.headers.get('cf-connecting-ip') || 'onbekend';
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('goedgeleerd:' + ip));
  const hash = [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
  const limitKey = 'ip:' + hash;
  if (await env.REVIEWS.get(limitKey)) return json({ error: 'te-snel' }, 429);

  const review = { n: naam, s: sterren, t: tekst, d: new Date().toISOString().slice(0, 10) };
  if (new TextEncoder().encode(JSON.stringify(review)).length > 1000) return json({ error: 'tekst' }, 400);

  const key = 'r:' + String(9999999999999 - Date.now()).padStart(13, '0') + ':' + crypto.randomUUID().slice(0, 8);
  await env.REVIEWS.put(key, JSON.stringify(review), { metadata: review });
  await env.REVIEWS.put(limitKey, '1', { expirationTtl: 600 });
  return json({ ok: true, review }, 201);
}
