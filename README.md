# IndoValidate API v2.0.0 — by KingsGuardGT

![tests](https://img.shields.io/badge/tests-19%2F19_passing-brightgreen) ![endpoints](https://img.shields.io/badge/endpoints-29-blue) ![storage](https://img.shields.io/badge/input_storage-none-success) ![runtime](https://img.shields.io/badge/Cloudflare_Workers-free_tier-orange)

**Live:** https://indovalidate.kingsguardgt.workers.dev · **Playground:** [/docs](https://indovalidate.kingsguardgt.workers.dev/docs) · **OpenAPI:** [/openapi.json](https://indovalidate.kingsguardgt.workers.dev/openapi.json)

Indonesian checkout, payment, address, invoice, shipping and subtitle validation in **one API**. Generic global validators don't know RT/RW, terbilang, e-wallets, NPWP, plate regions, SKB holidays, or "Rp1,5jt". This one does.

## Why this beats stitching competitors together
| Capability | IndoValidate | Typical phone validator | Typical address API | DIY regex |
|---|---|---|---|---|
| ID phone + operator + WhatsApp link | ✅ | partial, no WA template | ❌ | fragile |
| One-call checkout gate (phone+postal+address+bank+e-wallet) | ✅ | ❌ | ❌ | ❌ |
| Batch 100 mixed validations / call | ✅ | per-type only | ❌ | ❌ |
| 70+ ID bank codes + e-wallet format | ✅ | ❌ | ❌ | ❌ |
| NIK / NPWP / BPJS structure (no storage) | ✅ | ❌ | ❌ | risky |
| Address parse + normalize + completeness score | ✅ | ❌ | geocode only, priced per call | fragile |
| Terbilang + "Rp1,5jt" parse + PPN invoice | ✅ | ❌ | ❌ | ❌ |
| Plate region, SKB 2026 holidays, volumetric weight | ✅ | ❌ | ❌ | ❌ |
| SRT QA + auto-fix + slang register check | ✅ | ❌ | ❌ | ❌ |
| Input storage | **none** | varies | varies | n/a |

Honest limits: **format/completeness checks only** — no identity, account-existence, or owner-name verification. Operator = original prefix allocation (MNP can change it). Postal region is coarse. Holidays: 2026 SKB only, other years not guessed.

## 30-second start
```bash
curl "https://indovalidate.kingsguardgt.workers.dev/v1/phone?number=081234567890"
curl -X POST https://indovalidate.kingsguardgt.workers.dev/v1/checkout -H "content-type: application/json" \
  -d '{"phone":"081234567890","postal_code":"10110","address":"Jalan Merdeka 10 RT 003/RW 005 Kelurahan Gambir Kecamatan Gambir Kota Jakarta Pusat 10110"}'
```
JavaScript / Python / n8n snippets: [EXAMPLES.md](EXAMPLES.md) · Benchmarks: [BENCHMARK.md](BENCHMARK.md)

## Pricing (bargainable by design)
| Tier | Monthly | Annual (−30%) | Quota | $/1k req |
|---|---|---|---|---|
| Free | $0 | — | 500/mo | $0 |
| Starter | $4.99 | $41.92/yr ($3.49/mo) | 5,000/mo | $1.00 |
| Growth | $9 | $75.60/yr ($6.30/mo) | 25,000/mo | $0.36 |
| Scale | $29 | $243.60/yr ($20.30/mo) | 150,000/mo | $0.19 |
| Custom / PAYG | negotiate | negotiate | 150k+ or pay-as-you-go | price-match* |

PAYG/overage $0.0012/req where the marketplace supports it, otherwise hard cap (no surprise bills). **Batch counting, honestly:** one `/v1/batch` HTTP call carries up to 100 items; invalid items count toward the 100. Marketplaces meter HTTP requests, so batching is the cheapest way to validate in bulk — if a marketplace meters differently, its meter wins. **Bundle:** API Growth + 3 n8n workflow packs (Subtitle QA, Invoice Terbilang, Checkout Gate) — ask via marketplace message. *Price-match: show a comparable Indonesia-validation quote, we match $/1k on custom volume. Launch pricing above applies to subscriptions started before 2027-01-31; existing subscribers keep their rate while subscribed.

## Endpoints (29)
Checkout/batch: `POST /v1/checkout`, `POST /v1/batch` · Phone/WA: `/v1/phone`, `/v1/whatsapp` (templates) · Money: `/v1/bank`, `/v1/banks`, `/v1/ewallet(s)`, `/v1/terbilang`, `/v1/idr`, `/v1/currency-parse`, `POST /v1/invoice` · Identity format: `POST /v1/nik|npwp|bpjs`, `/v1/plate` · Address: `/v1/postal`, `/v1/address`, `/v1/address-normalize` · Ops: `/v1/business-days`, `/v1/holidays`, `POST /v1/shipping-weight`, `/v1/barcode`, `/v1/slug`, `/v1/automations` · Subtitles: `POST /v1/subtitle-qa|subtitle-fix|slang-check`

## Run / test / deploy
`npm test` (19 tests) · `npm start` (Node) · `npx wrangler deploy` (Cloudflare Workers free tier). Zero dependencies. Inputs processed in memory, never stored/logged.
