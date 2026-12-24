// IndoValidate core — pure functions, zero dependencies, no storage, no logging of inputs.

const OPERATORS = [
  ["Telkomsel", ["0811","0812","0813","0821","0822","0823","0851","0852","0853"]],
  ["Indosat Ooredoo Hutchison", ["0814","0815","0816","0855","0856","0857","0858"]],
  ["XL Axiata", ["0817","0818","0819","0859","0877","0878"]],
  ["AXIS", ["0831","0832","0833","0838"]],
  ["Tri (3)", ["0895","0896","0897","0898","0899"]],
  ["Smartfren", ["0881","0882","0883","0884","0885","0886","0887","0888","0889"]],
];

function normalizePhone(input) {
  const raw = String(input ?? "").replace(/[\s\-().]/g, "");
  let local = null;
  if (/^\+62\d+$/.test(raw)) local = "0" + raw.slice(3);
  else if (/^62\d+$/.test(raw)) local = "0" + raw.slice(2);
  else if (/^0\d+$/.test(raw)) local = raw;
  if (!local) return { valid: false, error: "unrecognized_format", hint: "Use 08xx, 628xx, or +628xx" };
  const isMobile = /^08\d{8,11}$/.test(local); // 10-13 digits total
  const isLandline = /^0[2-9]\d{7,11}$/.test(local) && !local.startsWith("08");
  if (!isMobile && !isLandline)
    return { valid: false, error: "invalid_length_or_prefix", local };
  const prefix = local.slice(0, 4);
  const operator = isMobile
    ? (OPERATORS.find(([, p]) => p.includes(prefix))?.[0] ?? "Unknown")
    : null;
  return {
    valid: true,
    type: isMobile ? "mobile" : "landline",
    local,
    e164: "+62" + local.slice(1),
    international: "62" + local.slice(1),
    whatsapp_link: isMobile ? `https://wa.me/62${local.slice(1)}` : null,
    operator_by_prefix: operator,
    operator_note: "Prefix indicates original allocation; number portability (MNP) can change the current operator.",
  };
}

const BANKS = {
  "002": ["Bank Rakyat Indonesia (BRI)", [15]],
  "008": ["Bank Mandiri", [13]],
  "009": ["Bank Negara Indonesia (BNI)", [10]],
  "011": ["Bank Danamon", [10]],
  "013": ["Bank Permata", [10]],
  "014": ["Bank Central Asia (BCA)", [10]],
  "016": ["Bank Maybank Indonesia", [10]],
  "019": ["Bank Panin", [10]],
  "022": ["Bank CIMB Niaga", [13]],
  "023": ["Bank UOB Indonesia", [10]],
  "028": ["Bank OCBC NISP", [12]],
  "031": ["Citibank Indonesia", [10]],
  "036": ["Bank CCB Indonesia", [10]],
  "037": ["Bank Artha Graha", [10]],
  "041": ["HSBC Indonesia", [12]],
  "042": ["Bank of Tokyo-Mitsubishi UFJ", [10]],
  "046": ["Bank DBS Indonesia", [10]],
  "050": ["Standard Chartered Bank", [10]],
  "054": ["Bank Capital Indonesia", [10]],
  "061": ["ANZ Indonesia", [10]],
  "068": ["Bank Woori Saudara", [10]],
  "069": ["Bank of China Indonesia", [10]],
  "076": ["Bank Bumi Arta", [10]],
  "087": ["Bank Ekonomi Raharja", [10]],
  "088": ["Bank Antardaerah", [10]],
  "089": ["Bank Rabobank International", [10]],
  "095": ["Bank JTrust Indonesia", [10]],
  "097": ["Bank Mayapada", [10]],
  "110": ["Bank BJB", [13]],
  "111": ["Bank DKI", [13]],
  "112": ["Bank BPD DIY", [12]],
  "113": ["Bank Jateng", [10]],
  "114": ["Bank Jatim", [10]],
  "115": ["Bank Jambi", [10]],
  "116": ["Bank Aceh", [13]],
  "117": ["Bank Sumut", [13]],
  "118": ["Bank Nagari", [10]],
  "119": ["Bank Riau Kepri", [10]],
  "120": ["Bank Sumsel Babel", [10]],
  "121": ["Bank Lampung", [10]],
  "122": ["Bank Kalsel", [10]],
  "123": ["Bank Kalbar", [10]],
  "124": ["Bank Kaltimtara", [10]],
  "125": ["Bank Kalteng", [10]],
  "126": ["Bank Sulselbar", [10]],
  "127": ["Bank SulutGo", [10]],
  "128": ["Bank NTB Syariah", [10]],
  "129": ["Bank Bali", [10]],
  "130": ["Bank NTT", [10]],
  "131": ["Bank Maluku Malut", [10]],
  "132": ["Bank Papua", [10]],
  "133": ["Bank Bengkulu", [10]],
  "134": ["Bank Sulteng", [10]],
  "135": ["Bank Sultra", [10]],
  "145": ["Bank Nusantara Parahyangan", [10]],
  "146": ["Bank of India Indonesia", [10]],
  "147": ["Bank Muamalat", [10]],
  "151": ["Bank Mestika Dharma", [10]],
  "152": ["Bank Shinhan Indonesia", [10]],
  "153": ["Bank Sinarmas", [10]],
  "157": ["Bank Maspion", [10]],
  "161": ["Bank Ganesha", [10]],
  "164": ["Bank ICBC Indonesia", [10]],
  "167": ["Bank QNB Indonesia", [10]],
  "200": ["Bank Tabungan Negara (BTN)", [16]],
  "212": ["Bank Woori Saudara", [10]],
  "213": ["Bank BTPN / Jenius", [11, 12]],
  "422": ["Bank BRISyariah (BSI legacy)", [10]],
  "425": ["Bank Jabar Banten Syariah", [10]],
  "426": ["Bank Mega", [10]],
  "441": ["Bank Bukopin", [10]],
  "451": ["Bank Syariah Indonesia (BSI)", [10]],
  "472": ["Bank Jasa Jakarta", [10]],
  "484": ["Bank KEB Hana", [10]],
  "485": ["Bank MNC Internasional", [10]],
  "490": ["Bank Yudha Bhakti", [10]],
  "494": ["Bank BRI Agroniaga", [10]],
  "498": ["Bank SBI Indonesia", [10]],
  "501": ["Bank Digital BCA (Blu)", [10]],
  "503": ["Bank Nationalnobu", [10]],
  "506": ["Bank Mega Syariah", [10]],
  "513": ["Bank Ina Perdana", [10]],
  "517": ["Bank Panin Dubai Syariah", [10]],
  "521": ["Bank Syariah Bukopin", [10]],
  "523": ["Bank Sahabat Sampoerna", [10]],
  "535": ["Bank Kesejahteraan Ekonomi (Seabank)", [10]],
  "547": ["Bank BTPN Syariah", [10]],
  "553": ["Bank Mayora", [10]],
  "555": ["Bank Index Selindo", [10]],
  "558": ["Bank Pundi Indonesia", [10]],
  "559": ["Centratama Nasional Bank", [10]],
  "564": ["Bank Mantap", [10]],
  "566": ["Bank Victoria Internasional", [10]],
  "567": ["Bank Harda Internasional", [10]],
  "688": ["BPR KS", [10]],
  "699": ["Bank Raya Indonesia", [10]],
  "945": ["Bank Agris", [10]],
  "950": ["Bank Commonwealth", [10]],
};

function validateBankAccount(bankCode, account) {
  const code = String(bankCode ?? "").padStart(3, "0");
  const acct = String(account ?? "").replace(/[\s-]/g, "");
  const bank = BANKS[code];
  if (!bank) return { valid: false, error: "unknown_bank_code", bank_code: code };
  if (!/^\d+$/.test(acct)) return { valid: false, error: "account_not_numeric", bank: bank[0] };
  const lengthOk = bank[1].includes(acct.length);
  return {
    valid: lengthOk,
    bank_code: code,
    bank: bank[0],
    account_length: acct.length,
    typical_lengths: bank[1],
    warnings: lengthOk ? [] : ["Length differs from typical for this bank; some account types vary. Format check only — does not verify the account exists or its owner."],
  };
}

function listBanks() {
  return Object.entries(BANKS).map(([code, [name, lengths]]) => ({ code, name, typical_lengths: lengths }));
}

const POSTAL_REGIONS = {
  "1": "DKI Jakarta / Banten / Jawa Barat (approx.)",
  "2": "Sumatera bagian utara-tengah (approx.)",
  "3": "Sumatera bagian selatan (approx.)",
  "4": "Jawa Barat / Banten (approx.)",
  "5": "Jawa Tengah / DI Yogyakarta (approx.)",
  "6": "Jawa Timur (approx.)",
  "7": "Kalimantan (approx.)",
  "8": "Bali / Nusa Tenggara / Sulawesi (approx.)",
  "9": "Sulawesi / Maluku / Papua (approx.)",
};

function validatePostal(code) {
  const c = String(code ?? "").trim();
  if (!/^\d{5}$/.test(c)) return { valid: false, error: "postal_code_must_be_5_digits" };
  if (c === "00000") return { valid: false, error: "invalid_postal_code" };
  return { valid: true, postal_code: c, region_approx: POSTAL_REGIONS[c[0]] ?? "Unknown",
    note: "Format + coarse region only; exact kelurahan mapping requires a licensed postal dataset." };
}

const PROVINCE_CODES = new Set(["11","12","13","14","15","16","17","18","19","21","31","32","33","34","35","36","51","52","53","61","62","63","64","65","71","72","73","74","75","76","81","82","91","92","93","94","95","96"]);

function validateNik(nik) {
  const n = String(nik ?? "").replace(/\s/g, "");
  if (!/^\d{16}$/.test(n)) return { valid: false, error: "nik_must_be_16_digits" };
  const province = n.slice(0, 2);
  if (!PROVINCE_CODES.has(province)) return { valid: false, error: "unknown_province_code", province_code: province };
  let day = Number(n.slice(6, 8));
  const month = Number(n.slice(8, 10));
  const year2 = n.slice(10, 12);
  const gender = day > 40 ? "female" : "male";
  if (day > 40) day -= 40;
  if (day < 1 || day > 31 || month < 1 || month > 12)
    return { valid: false, error: "invalid_birthdate_segment" };
  return {
    valid: true,
    province_code: province,
    regency_code: n.slice(2, 4),
    district_code: n.slice(4, 6),
    birth_day: day, birth_month: month, birth_year_2digit: year2,
    gender_from_nik: gender,
    note: "Structural format check only. Does NOT verify identity, existence, or ownership. Do not store NIKs you do not need.",
  };
}

const UNITS = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"];
function under1000(n) {
  const parts = [];
  const h = Math.floor(n / 100), rest = n % 100;
  if (h === 1) parts.push("seratus");
  else if (h > 1) parts.push(UNITS[h] + " ratus");
  if (rest >= 20) {
    parts.push(UNITS[Math.floor(rest / 10)] + " puluh");
    if (rest % 10) parts.push(UNITS[rest % 10]);
  } else if (rest === 10) parts.push("sepuluh");
  else if (rest === 11) parts.push("sebelas");
  else if (rest > 11) parts.push(UNITS[rest - 10] + " belas");
  else if (rest > 0) parts.push(UNITS[rest]);
  return parts.join(" ");
}
function terbilang(input) {
  let n = Math.trunc(Number(input));
  if (!Number.isFinite(n)) return { valid: false, error: "not_a_number" };
  if (n === 0) return { valid: true, number: 0, terbilang: "nol", rupiah: "nol rupiah" };
  const neg = n < 0; n = Math.abs(n);
  if (n > 999_999_999_999_999) return { valid: false, error: "too_large_max_999_triliun" };
  const scales = [[1e12, "triliun"], [1e9, "miliar"], [1e6, "juta"], [1e3, "ribu"]];
  const parts = [];
  for (const [v, name] of scales) {
    const q = Math.floor(n / v);
    if (q) {
      parts.push(v === 1e3 && q === 1 ? "seribu" : under1000(q) + " " + name);
      n %= v;
    }
  }
  if (n) parts.push(under1000(n));
  const words = (neg ? "minus " : "") + parts.join(" ");
  return { valid: true, number: Number(input), terbilang: words, rupiah: words + " rupiah" };
}

function formatIdr(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return { valid: false, error: "not_a_number" };
  const formatted = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
  const grouped = new Intl.NumberFormat("id-ID").format(Math.trunc(n));
  return { valid: true, amount: n, formatted, grouped, terbilang: terbilang(Math.trunc(n)).rupiah ?? null };
}

function parseAddress(input) {
  const s = String(input ?? "").trim();
  if (!s) return { valid: false, error: "empty_address" };
  const grab = (re) => { const m = s.match(re); return m ? (m[1] ?? m[0]).trim().replace(/[,]+$/, "") : null; };
  const postal = grab(/\b(\d{5})\b/);
  const rtRw = s.match(/RT\.?\s*0*(\d{1,3})\s*[/\\]\s*RW\.?\s*0*(\d{1,3})/i);
  return {
    valid: true,
    original: s,
    rt: rtRw ? rtRw[1].padStart(3, "0") : null,
    rw: rtRw ? rtRw[2].padStart(3, "0") : null,
    kelurahan_desa: grab(/(?:Kelurahan|Kel\.|Desa)\s+([^,]+)/i),
    kecamatan: grab(/(?:Kecamatan|Kec\.)\s+([^,]+)/i),
    kota_kabupaten: grab(/((?:Kota|Kabupaten|Kab\.)\s+[^,]+)/i),
    provinsi: grab(/(?:Provinsi|Prov\.)\s+([^,]+)/i),
    postal_code: postal,
    postal: postal ? validatePostal(postal) : null,
    completeness: {
      has_rt_rw: !!rtRw, has_kelurahan: !!grab(/(?:Kelurahan|Kel\.|Desa)\s+/i),
      has_kecamatan: !!grab(/(?:Kecamatan|Kec\.)\s+/i), has_postal: !!postal,
    },
    note: "Regex extraction from free text; fields not present in the input return null.",
  };
}

function addBusinessDays(dateStr, days, holidays = []) {
  const d = new Date(dateStr + "T00:00:00Z");
  if (isNaN(d)) return { valid: false, error: "invalid_date_use_YYYY-MM-DD" };
  let remaining = Math.trunc(Number(days));
  if (!Number.isFinite(remaining)) return { valid: false, error: "invalid_days" };
  const hol = new Set(holidays);
  const step = remaining >= 0 ? 1 : -1;
  remaining = Math.abs(remaining);
  while (remaining > 0) {
    d.setUTCDate(d.getUTCDate() + step);
    const iso = d.toISOString().slice(0, 10);
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6 && !hol.has(iso)) remaining--;
  }
  return { valid: true, result: d.toISOString().slice(0, 10), weekday: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d.getUTCDay()] };
}

function subtitleQa(srt) {
  const blocks = String(srt ?? "").trim().split(/\n\s*\n/);
  const cues = [];
  const issues = [];
  for (const b of blocks) {
    const lines = b.split("\n").filter(Boolean);
    const tIdx = lines.findIndex((l) => l.includes("-->"));
    if (tIdx < 0) continue;
    const m = lines[tIdx].match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/);
    if (!m) continue;
    const toS = (h, mi, s, ms) => +h * 3600 + +mi * 60 + +s + +ms / 1000;
    const start = toS(m[1], m[2], m[3], m[4]), end = toS(m[5], m[6], m[7], m[8]);
    const text = lines.slice(tIdx + 1).join(" ").replace(/<[^>]+>/g, "");
    const dur = end - start;
    const cps = dur > 0 ? text.length / dur : Infinity;
    const idx = cues.length + 1;
    cues.push({ index: idx, start, end, duration: +dur.toFixed(3), chars: text.length, cps: +cps.toFixed(1), text });
    if (cps > 20) issues.push({ cue: idx, type: "reading_speed", cps: +cps.toFixed(1), limit: 20 });
    if (dur < 0.8) issues.push({ cue: idx, type: "too_short", duration: +dur.toFixed(3) });
    if (text.length > 84) issues.push({ cue: idx, type: "too_long", chars: text.length, limit: 84 });
    if (cues.length > 1 && start < cues[cues.length - 2].end)
      issues.push({ cue: idx, type: "overlap", previous_end: cues[cues.length - 2].end, start });
  }
  return { valid: cues.length > 0, cue_count: cues.length, issue_count: issues.length, issues, cues };
}



// Shared router for Node server + Cloudflare Worker. No input logging/storage.
function route(method, path, q = {}, body = null) {
  const ok = (json) => ({ status: 200, json });
  const bad = (json) => ({ status: 400, json });
  const wrap = (r) => (r && r.valid === false ? bad(r) : ok(r));
  switch (`${method} ${path}`) {
    case "GET /": return ok({ name: "IndoValidate API", version: "1.0.0", docs: "/openapi.json",
      endpoints: ["/v1/phone?number=","/v1/bank?code=&account=","/v1/banks","/v1/postal?code=",
        "POST /v1/nik {nik}","/v1/terbilang?n=","/v1/idr?amount=","/v1/address?q=",
        "/v1/business-days?date=&days=","POST /v1/subtitle-qa {srt}"] });
    case "GET /health": return ok({ status: "ok" });
    case "GET /v1/phone": return wrap(normalizePhone(q.number));
    case "GET /v1/bank": return wrap(validateBankAccount(q.code, q.account));
    case "GET /v1/banks": return ok({ banks: listBanks() });
    case "GET /v1/postal": return wrap(validatePostal(q.code));
    case "POST /v1/nik": return wrap(validateNik(body?.nik));
    case "GET /v1/terbilang": return wrap(terbilang(q.n));
    case "GET /v1/idr": return wrap(formatIdr(q.amount));
    case "GET /v1/address": return wrap(parseAddress(q.q));
    case "GET /v1/business-days":
      return wrap(addBusinessDays(q.date, q.days, q.holidays ? q.holidays.split(",") : []));
    case "POST /v1/subtitle-qa": return wrap(subtitleQa(body?.srt));
    default: return { status: 404, json: { error: "not_found", path } };
  }
}

export default {async fetch(req){const url=new URL(req.url);let body=null;if(req.method==="POST"){try{body=await req.json()}catch{body={}}}const {status,json}=route(req.method,url.pathname,Object.fromEntries(url.searchParams),body);return Response.json(json,{status,headers:{"Access-Control-Allow-Origin":"*"}});}};
