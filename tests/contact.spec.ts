import {test, expect} from 'playwright/test';
import {POST} from '../src/app/api/contact/route';
import {profile} from '../src/data/profile';

test('contact route: draft mode, validation, provider acceptance, errors and quota', async () => {
  const origin = 'http://localhost:3000';
  const message = {name:'Test visitor', email:'visitor@example.com', message:'Hello'};
  const submit = (body: unknown, source = origin) => POST(new Request(`${origin}/api/contact`, {
    method:'POST', headers:{origin: source, 'Content-Type':'application/json'}, body:JSON.stringify(body),
  }));
  // Isolated Playwright worker; never contact an external service.
  process.env.SITE_URL = origin;
  delete process.env.RESEND_API_KEY;
  process.env.CONTACT_FROM_EMAIL = 'portfolio@example.com';
  const originalFetch = globalThis.fetch;
  let providerStatus = 200;
  let calls = 0;
  globalThis.fetch = async (url, options) => {
    expect(url).toBe('https://api.resend.com/emails');
    const mail = JSON.parse(String(options?.body));
    expect(mail.to).toEqual([profile.email]);
    expect(mail.reply_to).toBe(message.email);
    calls++;
    return Response.json(providerStatus === 200 ? {id:'mock-postcard'} : {}, {status:providerStatus});
  };
  try {
    expect((await submit(message)).status).toBe(503);
    process.env.RESEND_API_KEY = 'mock-key';
    expect((await submit(message, 'https://other.example')).status).toBe(403);
    expect((await submit({...message, email:'invalid'})).status).toBe(400);
    expect((await submit({...message, message:' '})).status).toBe(400);
    expect((await submit({...message, message:'x'.repeat(9000)})).status).toBe(413);
    expect(calls).toBe(0);
    const accepted = await submit(message);
    expect(accepted.status).toBe(202);
    expect(await accepted.json()).toEqual({code:'accepted'});
    providerStatus = 503;
    for (let i=0; i<4; i++) expect((await submit(message)).status).toBe(502);
    expect((await submit(message)).status).toBe(429);
    expect(calls).toBe(5);
  } finally {globalThis.fetch = originalFetch;}
});
