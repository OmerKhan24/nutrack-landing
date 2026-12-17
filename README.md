# NuTrack Horizon (redesign preview)

A brand-new design of the NuTrack site. It does **not** touch `nutrack-landing/`, `nutrack-api/` or any existing file.

    npm install
    npm run dev        # http://localhost:5180  (mock mode: forms work without the backend)
    npm run build      # outputs dist/

## Pages
- `/` home: 3D hero (three.js), marquee, plans, scroll-scrubbed "box opens" story, bento, calculator, reviews, FAQ, CTA
- `/signup` redesigned form: same 17 fields and same `/leads` payload, per-field validation, 4 steps, draft saved in sessionStorage
- `/contact`, `/login` (posts to `/auth/login`)
- **Placeholders to overwrite later:** `/cart`, `/account`, `/blogs`, `/privacy`, `/terms`, `/refund`

## Change the brand / look
- Name, contacts, cities, plan copy: `src/lib/config.ts` (one place)
- Colours, type, spacing: the `:root` block at the top of `src/styles/global.css`
- Logo mark: `src/components/Brand.tsx` (SVG, swap for the real logo any time)

## Wiring to the backend later
- `src/lib/api.ts` keeps the live `/api` contract (`/cities`, `/settings/pricing`, `/leads`, `/auth/login`).
- Delete `.env.development` (or set `VITE_USE_MOCK=false`) to hit the real API through the Vite proxy.
- Port the full pixel helper into `src/lib/pixel.ts`.
- To ship: build here, then copy `dist/` into `nutrack-api/public` the way `build-deploy.ps1` does for the old landing.
