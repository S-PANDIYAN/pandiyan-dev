# Paper Trail

Next.js App Router portfolio. Use Node 22.17 or newer. Run `npm ci` and `npm run dev`, then open http://localhost:3000. Use `npm run lint`, `npm run build` and `npm start` for production.

## Content

- Edit `src/data/profile.ts` for identity, availability, destination email, skills and milestones. Confirm availability and public contact details before launch. The postcard defaults to preparing a mailto draft.
- Edit `src/data/projects.ts` for verified case studies, GitHub URLs, and the three titles per resume filter. Keep the first four projects as the homepage stack. Illustrations are cover art, not application screenshots.
- Replace `public/portrait.webp` with a grayscale transparent torn-paper cutout (1680 x 1498). Keep room on the upper left for tape. `public/about.webp` is a 3:4 portrait. Keep originals outside public. The mountain image is adapted from https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600 (https://unsplash.com/license).
- `node --experimental-strip-types resume.mjs` regenerates `public/resume.pdf` from personal data using installed Google Chrome. Alternatively replace that file with a reviewed public PDF.

## Optional direct email

Verify a sending domain with Resend and create a sending-only API key. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (a sender on that domain) in `.env.local` for development or in your host's private environment settings for production. Never use `NEXT_PUBLIC_` for either value. Set `SITE_URL` to the exact public origin in production. Restart the dev server or rebuild and redeploy after configuration changes: the static page enables its send button at build time, and the route needs the variables at runtime.

The recipient is always `profile.email`, never a browser-supplied destination. Resend acceptance is not inbox delivery. If an attempt cannot be confirmed, the original text and draft option remain available. Make a single real test submission after configuring the service and check the destination inbox and Reply-To address. The route caps outbound attempts at five per ten minutes per server process. A restart clears that quota; for a public multi-instance deployment configure a shared host-level rate limit on `POST /api/contact`. Use a Next.js host with route-handler support, not static-only hosting, for direct email.

Run `npx playwright test tests/contact.spec.ts` for isolated provider-mocked tests; no credentials or real email are used.

## Checks and hosting

After building, run `npm run check` with Google Chrome installed and port 3198 free. This starts a temporary loopback server, checks navigation, placement and interactions, and saves ten poster screenshots in `screens/`.

Set `SITE_URL` to the final HTTPS origin before building for correct robots and sitemap URLs. Import the project directory in Vercel as Next.js or deploy on a Node host using the production commands above. No database, external email service or API keys are required.
