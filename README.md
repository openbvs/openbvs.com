# openbvs.com

The source of [openbvs.com](https://openbvs.com), the home page of **openbvs**: small, useful programs from BVS.

It is a static site served by Cloudflare Workers (static assets). No build tools, no tracking, no third-party scripts.

## Layout

| Path | What it is |
|---|---|
| `public/` | The site as it is served |
| `sablon.html` | Page template |
| `uret.py` | Builds `public/index.html` from the template and the program list |
| `legal_uret.py` | Builds the pages under `public/legal/` and `public/sitemap.xml` |
| `wrangler.toml` | Cloudflare Workers configuration |

## Build and run

```bash
python3 uret.py          # home page
python3 legal_uret.py    # legal pages and sitemap
npx wrangler dev         # local preview
```

`public/` is what is served and is the reference. The legal pages in `public/` were edited after they were generated, so running `legal_uret.py` today does not reproduce them exactly.

Deploying needs your own Cloudflare account: set `CLOUDFLARE_ACCOUNT_ID` and run `npx wrangler deploy`.

## Licence

The code is under the [Apache License 2.0](LICENSE). The openbvs and BVS names, the seahorse mark, app icons and screenshots are not covered by it; see [NOTICE](NOTICE).

## Security

Please report security issues as described in [SECURITY.md](SECURITY.md).

---

from openbvs · BVS Doctors Ltd · London
