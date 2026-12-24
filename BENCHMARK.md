# IndoValidate benchmark — honest measured numbers only
Measured 2026-12-24 (UTC) from the build VM (not Indonesia; live numbers include long-haul network RTT, so they are a worst case, not edge latency).

## Live (Cloudflare Workers, v1 at measurement time), n=20 each, 20/20 HTTP 200
| Endpoint | p50 | p95 | min |
|---|---|---|---|
| GET /health | 797 ms | 1127 ms | 476 ms |
| GET /v1/phone | 776 ms | 1175 ms | 398 ms |

No uptime % is claimed: there is no independent uptime monitor yet. Cloudflare Workers free tier runs the origin (100k req/day platform limit); marketplace quotas are far below that.

## Compute time (in-process, v2 code, n=2000) — see repo test run output
| Operation | p50 compute | p95 compute |
|---|---|---|
| phone | 0.002 ms | 0.004 ms |
| checkout (5 checks) | 0.007 ms | 0.020 ms |
| batch 100 phones | 0.044 ms | 0.236 ms |
| invoice (Intl formatting) | 0.189 ms | 2.286 ms |

Pure-function validation, zero dependencies, no database, no external calls. Network + marketplace gateway dominate real latency.

## Cost comparison ($/1k requests, explicit)
| Option | $/1k | Notes |
|---|---|---|
| IndoValidate Free | $0 | 500/mo |
| IndoValidate Starter | $1.00 | $4.99 / 5k |
| IndoValidate Growth | $0.36 | $9 / 25k |
| IndoValidate Scale | $0.19 | $29 / 150k |
| IndoValidate batch | as low as $0.0019 | 100 items per HTTP call at Scale rate, if marketplace meters HTTP calls |
| Typical global phone-validation APIs | ~$1–$10 | phone only; no bank/e-wallet/address/terbilang/checkout bundle (market range, verify current quotes) |
| Stitching 3–4 single-purpose APIs | sum of each | plus integration + multiple keys/bills |
