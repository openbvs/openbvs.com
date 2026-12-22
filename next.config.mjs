/** openbvs.com — Next.js statik çıktı (out/), Cloudflare Workers Assets ile sunulur. */
import { fileURLToPath } from 'node:url';
export default { output: 'export', images: { unoptimized: true }, trailingSlash: false, turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) } };
