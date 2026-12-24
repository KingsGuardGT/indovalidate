# IndoValidate — SDK snippets (no SDK needed, plain HTTP)
Base: `https://indovalidate.kingsguardgt.workers.dev` (marketplace keys go in the header your marketplace specifies)

## JavaScript (fetch)
```js
const BASE = "https://indovalidate.kingsguardgt.workers.dev";
const phone = await (await fetch(`${BASE}/v1/phone?number=081234567890`)).json();
// {valid:true, e164:"+6281234567890", operator_by_prefix:"Telkomsel", whatsapp_link:"https://wa.me/6281234567890"}

const gate = await (await fetch(`${BASE}/v1/checkout`, { method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ phone: "081234567890", postal_code: "10110",
    address: "Jalan Merdeka 10 RT 003/RW 005 Kelurahan Gambir Kecamatan Gambir Kota Jakarta Pusat 10110" }) })).json();
if (!gate.ready) console.log("Fix before shipping:", gate.issues);
```

## Python (requests)
```python
import requests
BASE = "https://indovalidate.kingsguardgt.workers.dev"
print(requests.get(f"{BASE}/v1/currency-parse", params={"q": "Rp1,5jt"}).json()["amount"])  # 1500000
inv = requests.post(f"{BASE}/v1/invoice", json={
  "items": [{"name": "Jasa desain", "qty": 2, "price": 750000}], "ppn_rate": 0.11}).json()
print(inv["formatted"]["total"], inv["terbilang"])
batch = requests.post(f"{BASE}/v1/batch", json={"items": [
  {"type": "phone", "number": "081234567890"}, {"type": "plate", "plate": "D 4321 XY"}]}).json()
print(batch["valid_count"], "/", batch["count"])
```

## curl
```bash
curl "https://indovalidate.kingsguardgt.workers.dev/v1/whatsapp?number=081234567890&template=cod_confirm&name=Budi&order_id=INV-1&total=Rp150.000"
curl "https://indovalidate.kingsguardgt.workers.dev/v1/business-days?date=2026-12-24&days=1&use_indonesia_holidays=1"
```

## n8n / Make / Zapier
HTTP Request node → POST `/v1/checkout` with the order JSON → IF `ready == false` → send buyer the `issues` via the returned `whatsapp_link`. More recipes: `GET /v1/automations`.

## Invalid-input samples (honest errors, HTTP 400)
```bash
curl "https://indovalidate.kingsguardgt.workers.dev/v1/phone?number=12345"
# {"valid":false,"error":"unrecognized_format","hint":"Use 08xx, 628xx, or +628xx"}
curl "https://indovalidate.kingsguardgt.workers.dev/v1/bank?code=999&account=123"
# {"valid":false,"error":"unknown_bank_code","bank_code":"999"}
curl -X POST https://indovalidate.kingsguardgt.workers.dev/v1/checkout -H "content-type: application/json" -d '{"phone":"123","postal_code":"999"}'
# {"valid":true,"ready":false,"score":0,"issues":["phone_not_valid_indonesian_mobile","postal_code_invalid"],...}
```
Format checks only: a `valid:true` bank/NIK/NPWP/BPJS/e-wallet result means the format is plausible, **not** that the account/identity exists or belongs to anyone.
