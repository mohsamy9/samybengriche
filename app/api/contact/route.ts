// Reçoit le formulaire de contact, le valide, filtre les robots et le transmet
// à Formspree, qui l'envoie par e-mail. L'adresse Formspree reste côté serveur.
// Les erreurs sont des codes : le formulaire les affiche dans la langue de la page.
import {NextResponse} from 'next/server';

const FORMSPREE = process.env.FORMSPREE_ENDPOINT ?? 'https://formspree.io/f/mgaongkb';
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({error: 'invalid'}, {status: 400});
  }
  if (body._gotcha) return NextResponse.json({ok: true});
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (limited(ip)) return NextResponse.json({error: 'limited'}, {status: 429});

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const message = clean(body.message, 5000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10 || !body.consent) {
    return NextResponse.json({error: 'incomplete'}, {status: 422});
  }

  const r = await fetch(FORMSPREE, {
    method: 'POST',
    headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
    body: JSON.stringify({
      name,
      email,
      company,
      message,
      _replyto: email,
      _subject: `Nouveau message de ${name}${company ? ` (${company})` : ''}`,
    }),
  }).catch(() => null);
  if (!r || !r.ok) return NextResponse.json({error: 'unavailable'}, {status: 502});
  return NextResponse.json({ok: true});
}
