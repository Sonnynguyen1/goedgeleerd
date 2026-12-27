// Inlogpagina voor RekenWereld.
import { WHATSAPP, controleerLogin, eigenSite, esc, mooieDatum, naar, netteNaam, pagina, spelerCookie, teVaakFout, telFout, vandaag, wieIsDit } from './_toegang.js';

const app = (tekst) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(tekst)}`;

function scherm({ fout = '', naam = '', verlopen = '', status = 200 } = {}) {
  const verlengen = 'Hoi! Ik wil RekenWereld graag een maand verlengen.' + (naam ? ` Mijn gebruikersnaam is ${naam}.` : '');
  return pagina('Inloggen bij RekenWereld', `<section class="blad">
<h1>Inloggen bij RekenWereld</h1>
${verlopen ? `<p role="alert"><b>${esc(verlopen)}</b> Stuur een berichtje om te verlengen. Je spel blijft op dit apparaat bewaard.</p>
<div class="rij"><a class="knop klein" href="${esc(app(verlengen))}" target="_blank" rel="noopener">Verlengen via WhatsApp</a></div>` : ''}
<form class="velden" method="post" action="/inloggen">
<label>Gebruikersnaam<input name="naam" value="${esc(naam)}" required maxlength="30" autocomplete="username" autocapitalize="none" spellcheck="false"></label>
<label>Wachtwoord<input name="wachtwoord" type="password" required maxlength="100" autocomplete="current-password"></label>
${fout ? `<p class="fout" role="alert">${esc(fout)}</p>` : ''}
<button>Inloggen en spelen</button>
</form>
</section>
<section class="blad">
<h2>Nog geen account?</h2>
<p>Probeer RekenWereld 3 dagen gratis. Stuur een berichtje, dan krijg je een gebruikersnaam en wachtwoord. De proef stopt vanzelf. Daarna kost het € 10 per maand, met een Tikkie.</p>
<div class="rij"><a class="knop lijn klein" href="${esc(app('Hoi! Ik wil RekenWereld graag 3 dagen gratis proberen.'))}" target="_blank" rel="noopener">3 dagen gratis proberen</a></div>
</section>`, { status });
}

export async function onRequestGet({ request, env }) {
  const wie = await wieIsDit(request, env, true);
  if (wie?.rol) return naar('/spelen');
  return scherm({ verlopen: wie?.verlopen ? 'Je toegang is verlopen.' : '' });
}

export async function onRequestPost({ request, env }) {
  if (!eigenSite(request)) return scherm({ fout: 'Laad de pagina opnieuw en probeer het nog eens.', status: 403 });
  if (!env.REVIEWS) return scherm({ fout: 'Inloggen werkt nu even niet. Stuur ons een berichtje.', status: 503 });
  const form = await request.formData();
  const naam = netteNaam(form.get('naam')).slice(0, 30);
  if (await teVaakFout(request, env)) return scherm({ naam, fout: 'Te vaak geprobeerd. Wacht een kwartier en probeer het dan opnieuw.', status: 429 });

  const acc = await controleerLogin(env, naam, String(form.get('wachtwoord') ?? '').trim().toLowerCase());
  if (!acc) {
    await telFout(request, env);
    return scherm({ naam, fout: 'Deze gebruikersnaam en dit wachtwoord horen niet bij elkaar. Kijk of je alles goed hebt overgetypt, ook de streepjes.', status: 401 });
  }
  if (acc.tot < vandaag()) return scherm({ naam, verlopen: `Je toegang liep tot en met ${mooieDatum(acc.tot)}.`, status: 403 });
  return naar('/spelen', spelerCookie(acc));
}
