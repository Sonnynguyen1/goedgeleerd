// Beheerpagina voor RekenWereld-accounts. Het wachtwoord staat in Cloudflare als BEHEER_WACHTWOORD.
import { SITE, alleAccounts, beheerKlaar, beheerLogin, bewaarAccount, eigenSite, esc, isBeheer, isDatum, isNaam, leesAccount, mooieDatum, naar, netteNaam, nieuwWachtwoord, pagina, plusDagen, plusMaanden, teVaakFout, telFout, vandaag, verwijderAccount } from './_toegang.js';

const DUUR = {
  '1m': ['1 maand', (d) => plusMaanden(d, 1)],
  '3m': ['3 maanden', (d) => plusMaanden(d, 3)],
  '12m': ['1 jaar', (d) => plusMaanden(d, 12)],
  '7d': ['Proefweek (7 dagen)', (d) => plusDagen(d, 6)],
};

// De rest van vandaag plus drie hele dagen, zodat een proef die 's avonds begint niet korter is.
const PROEF_DAGEN = 3;

const loginScherm = (fout = '', status = 200) => pagina('Beheer', `<section class="blad">
<h1>Beheer</h1>
<form class="velden" method="post" action="/beheer">
<input type="hidden" name="actie" value="login">
<input type="text" name="gebruiker" value="beheer" autocomplete="username" hidden>
<label>Beheerwachtwoord<input name="wachtwoord" type="password" required maxlength="200" autocomplete="current-password"></label>
${fout ? `<p class="fout" role="alert">${esc(fout)}</p>` : ''}
<button>Inloggen</button>
</form>
</section>`, { status });

const instellen = (env) => pagina('Beheer instellen', `<section class="blad">
<h1>Beheer staat nog niet aan</h1>
<p>${env.REVIEWS ? 'Zet in Cloudflare bij dit project een geheime variabele <b>BEHEER_WACHTWOORD</b> van minstens 12 tekens. Start daarna een nieuwe deployment.' : 'De KV-koppeling <b>REVIEWS</b> ontbreekt bij dit project in Cloudflare.'}</p>
</section>`, { status: 503 });

const knop = (actie, naam, tekst, { extra = '', stijl = 'lijn' } = {}) => `<form method="post" action="/beheer"><input type="hidden" name="actie" value="${actie}"><input type="hidden" name="naam" value="${esc(naam)}">${extra}<button class="${stijl} klein">${tekst}</button></form>`;

function rij({ naam, tot, notitie, proef }) {
  const nu = vandaag();
  const verlopen = tot < nu;
  // De nieuwe datum zit in de knop zelf, dus dubbel klikken verlengt niet twee keer.
  const nieuw = plusMaanden(verlopen ? nu : tot, 1);
  return `<li>
<div><b>${esc(naam)}</b>${proef ? '<span class="label">Gratis proef</span>' : ''}<p>${verlopen ? `<span class="fout">Verlopen op ${mooieDatum(plusDagen(tot, 1))}</span>` : `Werkt tot en met ${mooieDatum(tot)}`}${notitie ? ` · ${esc(notitie)}` : ''}</p></div>
<div class="rij">${knop('verleng', naam, 'Maand erbij', { extra: `<input type="hidden" name="tot" value="${nieuw}"><input type="hidden" name="betaald" value="1">`, stijl: '' })}${knop('wachtwoord', naam, 'Nieuw wachtwoord')}</div>
<details><summary>Datum wijzigen of verwijderen</summary>
<div class="rij"><form class="rij" method="post" action="/beheer"><input type="hidden" name="actie" value="verleng"><input type="hidden" name="naam" value="${esc(naam)}"><input type="date" name="tot" value="${tot}" required aria-label="Laatste dag voor ${esc(naam)}" style="width:auto"><button class="lijn klein">Datum opslaan</button></form>${knop('verwijder', naam, 'Account verwijderen', { stijl: 'gevaar' })}</div>
</details></li>`;
}

function kaartje({ naam, wachtwoord, tot, proef }) {
  const tekst = `Hoi! Je kunt RekenWereld ${proef ? `${PROEF_DAGEN} dagen gratis proberen` : 'spelen'} op ${SITE}/spelen\n\nGebruikersnaam: ${naam}\nWachtwoord: ${wachtwoord}\n\n${proef ? `Je proef loopt tot en met ${mooieDatum(tot)} en stopt vanzelf. Wil je daarna verder spelen? Stuur me dan een berichtje, het kost € 10 per maand.` : `Je account werkt tot en met ${mooieDatum(tot)}.`} Speel steeds op hetzelfde apparaat, want daar wordt het spel bewaard.`;
  return `<section class="blad nieuw" role="status">
<h2>Stuur dit naar de ouder</h2>
<p>Je ziet het wachtwoord alleen nu. Het kan een minuut duren voordat het werkt.</p>
<div class="rij"><textarea id="bericht" readonly aria-label="Bericht voor de ouder">${esc(tekst)}</textarea></div>
<div class="rij"><a class="knop klein" href="https://wa.me/?text=${encodeURIComponent(tekst)}" target="_blank" rel="noopener">Sturen via WhatsApp</a><button type="button" class="klein" id="kopieer">Kopiëren</button></div>
<script>document.getElementById('kopieer').addEventListener('click',async e=>{const t=document.getElementById('bericht');try{await navigator.clipboard.writeText(t.value);e.target.textContent='Gekopieerd'}catch{t.select()}})</script>
</section>`;
}

async function overzicht(request, env, { melding = '', fout = '', nieuw, gewijzigd, weg, invoer = {} } = {}) {
  let lijst = await alleAccounts(env);
  // De lijst van KV loopt soms een minuut achter, dus de laatste wijziging gaat eroverheen.
  if (gewijzigd || weg) lijst = lijst.filter((a) => a.naam !== (weg || gewijzigd.naam));
  if (gewijzigd) lijst.push(gewijzigd);
  lijst.sort((a, b) => a.tot.localeCompare(b.tot) || a.naam.localeCompare(b.naam)); // wie het eerst afloopt bovenaan
  return pagina('Beheer', `<div class="kop"><h1>Accounts</h1><div class="rij" style="margin:0"><a class="knop klein" href="/spelen">Zelf spelen</a><form method="post" action="/uitloggen"><button class="lijn klein">Uitloggen</button></form></div></div>
${nieuw ? kaartje(nieuw) : ''}
${melding ? `<section class="blad" role="status"><b>${esc(melding)}</b></section>` : ''}
<section class="blad">
<h2>Nieuw account</h2>
<form class="velden twee" method="post" action="/beheer">
<input type="hidden" name="actie" value="nieuw">
<label>Gebruikersnaam<input name="naam" value="${esc(invoer.naam || '')}" required minlength="3" maxlength="30" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="bijv. familie-jansen"></label>
<label>Notitie voor jezelf<input name="notitie" value="${esc(invoer.notitie || '')}" maxlength="60" autocomplete="off" placeholder="mag leeg blijven"></label>
<label>Hoe lang?<select name="duur">${Object.entries(DUUR).map(([k, [t]]) => `<option value="${k}"${k === invoer.duur ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
${fout ? `<p class="fout" role="alert" style="grid-column:1/-1">${esc(fout)}</p>` : ''}
<div class="rij"><button>Account maken</button><button class="lijn" name="proef" value="1">${PROEF_DAGEN} dagen gratis proef</button></div>
<p style="grid-column:1/-1;font-size:16px">De gratis proef stopt vanzelf. Bij de proef telt 'Hoe lang?' niet mee.</p>
</form>
</section>
<section class="blad">
<h2>${lijst.length === 1 ? '1 account' : lijst.length + ' accounts'}</h2>
${lijst.length ? `<ul class="accounts">${lijst.map(rij).join('')}</ul>` : '<p>Maak hierboven je eerste account.</p>'}
</section>`, { breed: true, status: fout ? 400 : 200 });
}

export async function onRequestGet({ request, env }) {
  if (!beheerKlaar(env)) return instellen(env);
  return (await isBeheer(request, env)) ? overzicht(request, env) : loginScherm();
}

export async function onRequestPost({ request, env }) {
  if (!beheerKlaar(env)) return instellen(env);
  if (!eigenSite(request)) return loginScherm('Laad de pagina opnieuw en probeer het nog eens.', 403);
  const form = await request.formData();
  const actie = form.get('actie');

  if (actie === 'login') {
    if (await teVaakFout(request, env)) return loginScherm('Te vaak geprobeerd. Wacht een kwartier.', 429);
    const cookie = await beheerLogin(env, String(form.get('wachtwoord') ?? ''));
    if (cookie) return naar('/beheer', cookie);
    await telFout(request, env);
    return loginScherm('Dat wachtwoord klopt niet.', 401);
  }
  if (!(await isBeheer(request, env))) return loginScherm('Log opnieuw in.', 401);

  const naam = netteNaam(form.get('naam'));
  if (actie === 'nieuw') {
    const invoer = { naam, notitie: String(form.get('notitie') ?? '').trim().slice(0, 60), duur: form.get('duur') };
    if (!isNaam(naam)) return overzicht(request, env, { invoer, fout: 'Gebruik voor de naam 3 tot 30 kleine letters, cijfers of streepjes, zonder spaties.' });
    if ((await alleAccounts(env)).some((a) => a.naam === naam)) return overzicht(request, env, { invoer, fout: `De naam ${naam} bestaat al. Kies een andere, of verleng het account hieronder.` });
    const proef = form.get('proef') === '1';
    const tot = proef ? plusDagen(vandaag(), PROEF_DAGEN) : (DUUR[invoer.duur] || DUUR['1m'])[1](vandaag());
    const acc = { naam, tot, notitie: invoer.notitie, proef };
    const wachtwoord = await nieuwWachtwoord(env, naam);
    await bewaarAccount(env, naam, acc);
    return overzicht(request, env, { gewijzigd: acc, nieuw: { naam, wachtwoord, tot, proef } });
  }

  const acc = isNaam(naam) && (await leesAccount(env, naam));
  if (!acc) return overzicht(request, env, { fout: 'Dat account bestaat niet meer.' });
  if (actie === 'verleng') {
    const tot = String(form.get('tot') ?? '');
    if (!isDatum(tot)) return overzicht(request, env, { fout: 'Die datum klopt niet.' });
    const na = { naam, tot, notitie: acc.notitie, proef: acc.proef && !form.get('betaald') }; // na een betaalde maand is het geen proef meer
    await bewaarAccount(env, naam, na);
    return overzicht(request, env, { gewijzigd: na, melding: `${naam} werkt nu tot en met ${mooieDatum(tot)}.` });
  }
  if (actie === 'wachtwoord') {
    const wachtwoord = await nieuwWachtwoord(env, naam);
    return overzicht(request, env, { nieuw: { naam, wachtwoord, tot: acc.tot, proef: acc.proef } });
  }
  if (actie === 'verwijder') {
    await verwijderAccount(env, naam);
    return overzicht(request, env, { weg: naam, melding: `${naam} is verwijderd en kan binnen een paar minuten niet meer spelen.` });
  }
  return overzicht(request, env);
}
