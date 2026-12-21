import { profile } from '../../../data/profile';

// Per-process outbound quota. Do not trust client-supplied IP headers.
const attempts: number[] = [];
const windowMs = 10 * 60_000;

export async function POST(request: Request) {
  const response = (status: number, code: string) => Response.json({code}, {
    status, headers: {'Cache-Control': 'no-store', ...(status === 429 ? {'Retry-After': '600'} : {})},
  });
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return response(503, 'unconfigured');
  const allowed = new Set([new URL(process.env.SITE_URL || request.url).origin]);
  if (process.env.VERCEL_URL) allowed.add(`https://${process.env.VERCEL_URL}`);
  if (process.env.VERCEL_BRANCH_URL) allowed.add(`https://${process.env.VERCEL_BRANCH_URL}`);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) allowed.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  if (!allowed.has(request.headers.get('origin') ?? '')) return response(403, 'origin');
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return response(415, 'type');
  const reader = request.body?.getReader();
  if (!reader) return response(400, 'invalid');
  const chunks: Uint8Array[] = [];
  let size = 0, data;
  try {
    for (;;) {
      const {value, done} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 8192) { await reader.cancel(); return response(413, 'size'); }
      chunks.push(value);
    }
    data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch { return response(400, 'invalid'); }
  const {name, email, message} = data ?? {};
  if (typeof name !== 'string' || !name.trim() || name.length > 80 || /[\r\n]/.test(name) ||
      typeof email !== 'string' || email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
      typeof message !== 'string' || !message.trim() || message.length > 1000) return response(400, 'invalid');
  const now = Date.now();
  while (attempts.length && attempts[0] <= now - windowMs) attempts.shift();
  if (attempts.length >= 5) return response(429, 'limited');
  attempts.push(now);
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method:'POST', signal:AbortSignal.timeout(8000), redirect:'error',
      headers:{Authorization:`Bearer ${key}`, 'Content-Type':'application/json'},
      body:JSON.stringify({from, to:[profile.email], reply_to:email, subject:`Portfolio postcard from ${name.trim()}`, text:`${message.trim()}\n\n${name.trim()}\n${email}`}),
    });
    if (result.ok && (await result.json())?.id) return response(202, 'accepted');
    console.error('Resend rejected email:', result.status, await result.text());
  } catch (err) { console.error('Resend request failed:', err); /* A timeout does not prove that the provider rejected the email. */ }
  return response(502, 'unconfirmed');
}
