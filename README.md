# openbvs.com

The source of [openbvs.com](https://openbvs.com), the home page of **openbvs**: small, useful programs from BVS.

It is a [Next.js](https://nextjs.org) site, exported as static files and served by Cloudflare Workers (static assets). No tracking, no third-party scripts.

## Layout

| Path | What it is |
|---|---|
| `app/` | The page (`page.tsx`), layout and components |
| `lib/veri.ts` | All page content: programs, store links, log. Edit this to add or change a program |
| `public/` | Icons, images and the legal pages, copied as they are |
| `ek/404.html` | The not-found page, copied into the build |
| `legal_uret.py` | Builds the pages under `public/legal/` and `public/sitemap.xml` |
| `wrangler.toml` | Cloudflare Workers configuration (serves `out/`) |

## Build and run

```bash
npm install
npm run dev      # local preview on http://localhost:8765
npm run build    # static site in out/
```

The legal pages in `public/legal/` were edited after they were generated, so running `legal_uret.py` today does not reproduce them exactly.

Deploying needs your own Cloudflare account: set `CLOUDFLARE_ACCOUNT_ID` and run `npm run deploy`.

## Licence

The code is under the [Apache License 2.0](LICENSE). The openbvs and BVS names, the seahorse mark, app icons and screenshots are not covered by it; see [NOTICE](NOTICE).

## Security

Please report security issues as described in [SECURITY.md](SECURITY.md).

---

from openbvs · BVS Doctors Ltd · London
