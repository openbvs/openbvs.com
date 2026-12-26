#!/bin/sh
# Publishes out/ to Cloudflare. If a local key file exists it is loaded first, so wrangler does not ask for a browser login.
K="${BVS_KEYS:-$HOME/.config/bvs/api-keys.env}"
if [ -f "$K" ]; then set -a; . "$K"; set +a; fi
if [ -z "$CLOUDFLARE_API_TOKEN" ]; then echo "CLOUDFLARE_API_TOKEN is not set; nothing was published." >&2; exit 1; fi
exec wrangler deploy "$@"
