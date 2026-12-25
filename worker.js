// IndoValidate API v2.0.0 by KingsGuardGT — single-file Cloudflare Worker bundle. Inputs never stored/logged.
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

const BANK_ALIASES = {};
for (const [code, [name]] of Object.entries(BANKS)) {
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const paren = name.match(/\(([^)]+)\)/)?.[1];
  for (const a of [name, name.replace(/\([^)]*\)/g, ""), paren,
                   name.replace(/^Bank\s+/i, ""), name.replace(/^Bank\s+/i, "").replace(/\([^)]*\)/g, "")]) {
    if (a) BANK_ALIASES[norm(a)] = code;
  }
}
Object.assign(BANK_ALIASES, { bca: "014", bri: "002", bni: "009", btn: "200", bsi: "451",
  jenius: "213", btpn: "213", seabank: "535", blu: "501", mandiri: "008", cimb: "022",
  danamon: "011", permata: "013", maybank: "016", panin: "019", ocbc: "028", hsbc: "041" });

function validateBankAccount(bankCode, account) {
  const raw = String(bankCode ?? "").trim();
  const alias = BANK_ALIASES[raw.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()];
  const code = alias ?? raw.padStart(3, "0");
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
    check: "format_and_region_prefix_only", note: "Format and region prefix only; a 5-digit code such as 99999 can pass format without being a real assigned postal code. Exact kelurahan mapping requires a licensed postal dataset." };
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
  const frac = Number.isInteger(n) ? 0 : 2; // keep sen decimals, e.g. Rp1.500.000,50
  const formatted = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: frac, maximumFractionDigits: frac }).format(n);
  const grouped = new Intl.NumberFormat("id-ID", { minimumFractionDigits: frac, maximumFractionDigits: frac }).format(n);
  return { valid: true, amount: n, formatted, grouped, terbilang: terbilang(Math.trunc(n)).rupiah ?? null };
}

// Bare city names commonly written without the "Kota" prefix.
const BARE_CITIES = ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Timur", "Jakarta Barat", "Jakarta Utara",
  "Kepulauan Seribu", "Tangerang Selatan", "Bandar Lampung", "Surabaya", "Bandung", "Medan", "Semarang",
  "Makassar", "Palembang", "Tangerang", "Bekasi", "Depok", "Bogor", "Yogyakarta", "Surakarta",
  "Denpasar", "Balikpapan", "Samarinda", "Pontianak", "Banjarmasin", "Manado", "Batam", "Pekanbaru",
  "Padang", "Jambi", "Bengkulu", "Malang", "Solo", "Jakarta"];
const CITY_ALT = BARE_CITIES.map(c => c.replace(/ /g, "\\s+")).join("|");

function parseAddress(input) {
  const s = String(input ?? "").trim();
  if (!s) return { valid: false, error: "empty_address" };
  const grab = (re) => { const m = s.match(re); return m ? (m[1] ?? m[0]).trim().replace(/[,]+$/, "") : null; };
  const postal = grab(/\b(\d{5})\b/);
  // RT/RW with slash ("RT 02/RW 05") or without ("RT 02 RW 05")
  const rtRw = s.match(/\bRT\.?\s*0*(\d{1,3})(?:\s*[/\\]\s*|\s+)RW\.?\s*0*(\d{1,3})/i);
  const kelurahan = grab(new RegExp(`\\b(?:Kelurahan|Kel\\.?|Desa)\\s+([^,]+?)(?=\\s+(?:Kecamatan|Kec\\.?|Kota|Kabupaten|Kab\\.?|Provinsi|Prov\\.?|${CITY_ALT})\\b|,|\\s+\\d{5}\\b|$)`, "i"));
  const kecamatan = grab(new RegExp(`\\b(?:Kecamatan|Kec\\.?)\\s+([^,]+?)(?=\\s+(?:Kota|Kabupaten|Kab\\.?|Provinsi|Prov\\.?|${CITY_ALT})\\b|,|\\s+\\d{5}\\b|$)`, "i"));
  const kota = grab(/(?:\b(?:Kota|Kabupaten|Kab\.)\s+[^,]+?)(?=\s+(?:Provinsi|Prov\.)\b|,|\s+\d{5}\b|$)/i)
    ?? grab(new RegExp(`\\b(${CITY_ALT})\\b`, "i"));
  return {
    valid: true,
    original: s,
    rt: rtRw ? rtRw[1].padStart(3, "0") : null,
    rw: rtRw ? rtRw[2].padStart(3, "0") : null,
    kelurahan_desa: kelurahan,
    kecamatan,
    kota_kabupaten: kota,
    provinsi: grab(/\b(?:Provinsi|Prov\.?)\s+([^,]+?)(?=,|\s+\d{5}\b|$)/i),
    postal_code: postal,
    postal: postal ? validatePostal(postal) : null,
    completeness: {
      has_rt_rw: !!rtRw, has_kelurahan: !!kelurahan,
      has_kecamatan: !!kecamatan, has_postal: !!postal,
    },
    note: "Regex extraction from free text; Kel/Kec abbreviations and bare city names (e.g. Jakarta Pusat) are recognized. Fields not present in the input return null.",
  };
}

function addBusinessDays(dateStr, days, holidays = [], opts = {}) {
  const d = new Date(dateStr + "T00:00:00Z");
  if (isNaN(d)) return { valid: false, error: "invalid_date_use_YYYY-MM-DD" };
  let remaining = Math.trunc(Number(days));
  if (!Number.isFinite(remaining)) return { valid: false, error: "invalid_days" };
  // Indonesian holiday data exists for 2026 only (SKB 3 Menteri). When the
  // caller asks to skip Indonesian holidays, refuse ranges that leave 2026
  // instead of silently counting e.g. 2027-01-01 as a working day.
  const indonesiaYear = opts.indonesiaHolidays ? 2026 : null;
  const outOfRange = () => indonesiaYear !== null && d.getUTCFullYear() !== indonesiaYear;
  const rangeError = () => ({ valid: false, error: "indonesia_holiday_data_only_2026_range_leaves_2026",
    available_years: [2026],
    note: "use_indonesia_holidays=1 uses the 2026 SKB holiday list; the requested range leaves 2026, and other years are not guessed. Omit use_indonesia_holidays for weekend-only math, or pass holidays=YYYY-MM-DD,... explicitly." });
  if (outOfRange()) return rangeError();
  const hol = new Set(holidays);
  const step = remaining >= 0 ? 1 : -1;
  remaining = Math.abs(remaining);
  while (remaining > 0) {
    d.setUTCDate(d.getUTCDate() + step);
    if (outOfRange()) return rangeError();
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

// ---------- v2.0 additions ----------
function whatsappLink(number, message, template, vars = {}) {
  const p = normalizePhone(number);
  if (!p.valid || p.type !== "mobile") return { valid: false, error: "mobile_number_required", phone: p };
  const T = {
    order_confirm: "Halo {name}, pesanan {order_id} senilai {total} sudah kami terima. Terima kasih!",
    payment_reminder: "Halo {name}, pengingat pembayaran {order_id} senilai {total}. Mohon konfirmasi setelah transfer ya.",
    shipping_update: "Halo {name}, pesanan {order_id} sudah dikirim. Nomor resi: {tracking}.",
    appointment: "Halo {name}, pengingat jadwal {date} pukul {time}. Sampai jumpa!",
    cod_confirm: "Halo {name}, konfirmasi pesanan COD {order_id} senilai {total} ke alamat {address}. Balas YA untuk lanjut.",
  };
  let text = message || null, used = null;
  if (!text && template) {
    if (!T[template]) return { valid: false, error: "unknown_template", templates: Object.keys(T) };
    used = template;
    text = T[template].replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
  }
  const base = `https://wa.me/${p.international}`;
  return { valid: true, phone: p, template: used, message: text,
    whatsapp_link: text ? `${base}?text=${encodeURIComponent(text)}` : base,
    tel_link: `tel:${p.e164}`, sms_link: `sms:${p.e164}${text ? `?body=${encodeURIComponent(text)}` : ""}`,
    templates_available: Object.keys(T) };
}

const EWALLETS = {
  dana: "DANA", ovo: "OVO", gopay: "GoPay", shopeepay: "ShopeePay",
  linkaja: "LinkAja", isaku: "i.saku", sakuku: "Sakuku", jenius: "Jenius (bank, code 213)",
};
function validateEwallet(provider, number) {
  const key = String(provider ?? "").toLowerCase().replace(/[\s_-]/g, "");
  if (!EWALLETS[key]) return { valid: false, error: "unknown_provider", providers: Object.keys(EWALLETS) };
  const p = normalizePhone(number);
  if (!p.valid || p.type !== "mobile")
    return { valid: false, error: "ewallet_requires_indonesian_mobile", provider: EWALLETS[key], phone: p };
  return { valid: true, provider: EWALLETS[key], provider_key: key,
    account_number: p.local, e164: p.e164, operator_by_prefix: p.operator_by_prefix,
    whatsapp_link: p.whatsapp_link,
    note: "Format check only: a mobile number alone cannot prove which e-wallet is registered; does not verify account existence or owner name." };
}
function listEwallets() { return Object.entries(EWALLETS).map(([key, name]) => ({ key, name })); }

function validateNpwp(input) {
  const d = String(input ?? "").replace(/\D/g, "");
  if (d.length === 15) {
    const formatted = `${d.slice(0,2)}.${d.slice(2,5)}.${d.slice(5,8)}.${d[8]}-${d.slice(9,12)}.${d.slice(12,15)}`;
    return { valid: true, format: "legacy_15_digit", npwp: d, formatted,
      note: "Structural format only; does not verify registration or owner. New NPWP uses 16-digit NIK-based format." };
  }
  if (d.length === 16) {
    const nik = validateNik(d);
    return { valid: nik.valid, format: "nik_based_16_digit", npwp: d,
      nik_structure: nik.valid ? { province_code: nik.province_code } : null,
      note: "16-digit NPWP follows NIK structure for individuals. Format only, no registry lookup, nothing stored." };
  }
  return { valid: false, error: "npwp_must_be_15_or_16_digits", digits: d.length };
}

function validateBpjs(input) {
  const d = String(input ?? "").replace(/\D/g, "");
  if (d.length !== 13) return { valid: false, error: "bpjs_card_number_must_be_13_digits", digits: d.length };
  return { valid: true, format: "13_digit", masked: d.slice(0,4) + "*****" + d.slice(-4),
    note: "Format check only. Does NOT verify BPJS membership, status, or owner. Input is not stored." };
}

const PLATES = { A:"Banten (Serang/Cilegon/Tangerang regency area)", B:"DKI Jakarta, Depok, Tangerang kota, Bekasi", D:"Bandung / Cimahi", E:"Cirebon / Indramayu / Majalengka / Kuningan", F:"Bogor / Sukabumi / Cianjur", G:"Pekalongan / Tegal / Brebes", H:"Semarang / Salatiga / Kendal / Demak", K:"Pati / Kudus / Jepara / Rembang / Blora", R:"Banyumas / Purwokerto / Cilacap / Purbalingga", T:"Karawang / Purwakarta / Subang", Z:"Garut / Tasikmalaya / Sumedang / Ciamis",
 AA:"Magelang / Purworejo / Kebumen / Wonosobo", AB:"DI Yogyakarta", AD:"Surakarta (Solo) / Klaten / Boyolali / Sukoharjo", AE:"Madiun / Ngawi / Ponorogo / Pacitan", AG:"Kediri / Blitar / Tulungagung / Trenggalek", L:"Surabaya", M:"Madura", N:"Malang / Pasuruan / Probolinggo / Lumajang", P:"Jember / Banyuwangi / Situbondo / Bondowoso", S:"Bojonegoro / Tuban / Lamongan / Mojokerto / Jombang", W:"Sidoarjo / Gresik",
 BA:"Sumatera Barat (Padang)", BB:"Tapanuli / Sibolga", BD:"Bengkulu", BE:"Lampung", BG:"Sumatera Selatan (Palembang)", BH:"Jambi", BK:"Sumatera Utara (Medan)", BL:"Aceh", BM:"Riau (Pekanbaru)", BN:"Bangka Belitung", BP:"Kepulauan Riau (Batam/Tanjungpinang)",
 DA:"Kalimantan Selatan (Banjarmasin)", KB:"Kalimantan Barat (Pontianak)", KH:"Kalimantan Tengah (Palangka Raya)", KT:"Kalimantan Timur (Samarinda/Balikpapan)", KU:"Kalimantan Utara",
 DB:"Sulawesi Utara (Manado)", DC:"Sulawesi Barat (Mamuju)", DD:"Sulawesi Selatan (Makassar)", DL:"Sangihe/Talaud", DM:"Gorontalo", DN:"Sulawesi Tengah (Palu)", DT:"Sulawesi Tenggara (Kendari)",
 DK:"Bali", DR:"Lombok (NTB)", EA:"Sumbawa (NTB)", DH:"Kupang / NTT barat", EB:"Flores (NTT)", ED:"Sumba (NTT)",
 DE:"Maluku (Ambon)", DG:"Maluku Utara (Ternate)", PA:"Papua (Jayapura)", PB:"Papua Barat (Manokwari/Sorong)" };
function validatePlate(input) {
  const raw = String(input ?? "").toUpperCase().replace(/[\s-]/g, "");
  const m = raw.match(/^([A-Z]{1,2})(\d{1,4})([A-Z]{0,3})$/);
  if (!m) return { valid: false, error: "plate_format_area_number_suffix", example: "B 1234 ABC" };
  const [, area, num, suffix] = m;
  return { valid: true, plate: `${area} ${num}${suffix ? " " + suffix : ""}`, compact: raw,
    area_code: area, region: PLATES[area] ?? "Unknown area code", region_known: !!PLATES[area],
    number: num, suffix: suffix || null,
    note: "Area code indicates registration region, not current location or owner. Format/region only." };
}

function parseCurrency(input) {
  let s = String(input ?? "").trim().toLowerCase().replace(/^rp\.?\s*/, "").replace(/\s+/g, "");
  if (!s) return { valid: false, error: "empty" };
  const mult = [["miliar",1e9],["milyar",1e9],["juta",1e6],["ribu",1e3],["jt",1e6],["rb",1e3],["k",1e3],["m",1e9]];
  let factor = 1, suffix = null;
  for (const [suf, f] of mult) if (s.endsWith(suf)) { factor = f; suffix = suf; s = s.slice(0, -suf.length); break; }
  // Indonesian: dot = thousands, comma = decimal
  let num;
  if (factor > 1) num = Number(s.replace(/\./g, "").replace(",", "."));
  else if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) num = Number(s.replace(/\./g, "").replace(",", "."));
  else num = Number(s.replace(",", "."));
  if (!Number.isFinite(num)) return { valid: false, error: "unparseable_amount", input };
  const amount = Math.round(num * factor * 100) / 100; // keep sen decimals: Rp1.500.000,50 -> 1500000.5
  return { valid: true, input, amount, suffix, ...formatIdr(amount) };
}

const HOLIDAYS_2026 = [
 ["2026-01-01","Tahun Baru Masehi","national"],["2026-01-16","Isra Mikraj Nabi Muhammad SAW","national"],
 ["2026-02-16","Cuti Bersama Tahun Baru Imlek","collective_leave"],["2026-02-17","Tahun Baru Imlek 2577 Kongzili","national"],
 ["2026-03-18","Cuti Bersama Hari Suci Nyepi","collective_leave"],["2026-03-19","Hari Suci Nyepi (Tahun Baru Saka 1948)","national"],
 ["2026-03-20","Cuti Bersama Idulfitri 1447 H","collective_leave"],["2026-03-21","Idulfitri 1447 H","national"],
 ["2026-03-22","Idulfitri 1447 H (hari kedua)","national"],["2026-03-23","Cuti Bersama Idulfitri","collective_leave"],
 ["2026-03-24","Cuti Bersama Idulfitri","collective_leave"],["2026-04-03","Wafat Yesus Kristus (Jumat Agung)","national"],
 ["2026-04-05","Kebangkitan Yesus Kristus (Paskah)","national"],["2026-05-01","Hari Buruh Internasional","national"],
 ["2026-05-14","Kenaikan Yesus Kristus","national"],["2026-05-15","Cuti Bersama Kenaikan Yesus Kristus","collective_leave"],
 ["2026-05-27","Iduladha 1447 H","national"],["2026-05-28","Cuti Bersama Iduladha","collective_leave"],
 ["2026-05-31","Hari Raya Waisak","national"],["2026-06-01","Hari Lahir Pancasila","national"],
 ["2026-06-16","1 Muharam Tahun Baru Islam 1448 H","national"],["2026-08-17","Proklamasi Kemerdekaan RI","national"],
 ["2026-08-25","Maulid Nabi Muhammad SAW","national"],["2026-12-24","Cuti Bersama Kelahiran Yesus Kristus","collective_leave"],
 ["2026-12-25","Kelahiran Yesus Kristus (Natal)","national"]];
function indonesiaHolidays(year) {
  const y = Number(year || 2026);
  if (y !== 2026) return { valid: false, error: "only_2026_available", available_years: [2026],
    note: "Movable/religious dates follow the yearly SKB 3 Menteri decree; other years are not guessed." };
  return { valid: true, year: 2026, source: "SKB 3 Menteri No. 1497/2025, No. 2/2025, No. 5/2025 (17 national + 8 collective leave)",
    count: HOLIDAYS_2026.length,
    holidays: HOLIDAYS_2026.map(([date, name, type]) => ({ date, name, type })),
    note: "Islamic dates subject to government isbat determination." };
}

function normalizeAddress(input) {
  const p = parseAddress(input);
  if (!p.valid) return p;
  let s = String(input).trim().replace(/\s+/g, " ");
  const expansions = [[/\bJl\.?(?=\s)/gi,"Jalan"],[/\bJln\.?(?=\s)/gi,"Jalan"],[/\bGg\.?(?=\s)/gi,"Gang"],
    [/\bKel\.?(?=\s)/gi,"Kelurahan"],[/\bKec\.?(?=\s)/gi,"Kecamatan"],[/\bKab\.?(?=\s)/gi,"Kabupaten"],
    [/\bProv\.?(?=\s)/gi,"Provinsi"],[/\bNo\.?(?=\s*\d)/gi,"Nomor"]];
  for (const [re, rep] of expansions) s = s.replace(re, rep);
  const fields = ["rt","rw","kelurahan_desa","kecamatan","kota_kabupaten","provinsi","postal_code"];
  const present = fields.filter(f => p[f]);
  const score = Math.round(present.length / fields.length * 100);
  const missing = fields.filter(f => !p[f]);
  return { ...p, normalized: s, completeness_score: score, missing_fields: missing,
    deliverability_hint: score >= 70 ? "good" : score >= 40 ? "risky_missing_fields" : "poor_likely_failed_delivery",
    region_approx: p.postal?.region_approx ?? null,
    note: "Normalization + completeness scoring only; no geocoding or existence check. Coarse region from postal prefix." };
}

function subtitleFix(srt, opts = {}) {
  const maxCps = Number(opts.max_cps || 20), maxLine = Number(opts.max_line_chars || 42);
  const qa = subtitleQa(srt);
  if (!qa.cue_count) return { valid: false, error: "no_cues_parsed" };
  const fmt = (t) => { const h = Math.floor(t/3600), m = Math.floor(t%3600/60), s = Math.floor(t%60), ms = Math.round((t%1)*1000);
    return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")},${String(ms).padStart(3,"0")}`; };
  const wrap = (text) => { const words = text.split(/\s+/), lines = []; let cur = "";
    for (const w of words) { if ((cur + " " + w).trim().length > maxLine && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
    if (cur) lines.push(cur); return lines.slice(0, 2).join("\n"); };
  const changes = [];
  const cues = qa.cues.map((c, i) => ({ ...c }));
  for (let i = 0; i < cues.length; i++) {
    const c = cues[i], nextStart = cues[i+1]?.start ?? Infinity;
    const needed = c.chars / maxCps;
    if (c.end - c.start < needed) {
      const newEnd = Math.min(c.start + needed, nextStart - 0.08);
      if (newEnd > c.end) { changes.push({ cue: c.index, fix: "extended_end", from: c.end, to: +newEnd.toFixed(3) }); c.end = newEnd; }
      if (c.end - c.start < needed) changes.push({ cue: c.index, fix: "still_fast_needs_text_cut", cps_after: +(c.chars/(c.end-c.start)).toFixed(1) });
    }
    if (c.end - c.start < 0.8 && nextStart - c.start > 0.88) { c.end = Math.min(c.start + 0.8, nextStart - 0.08); changes.push({ cue: c.index, fix: "min_duration_0.8s" }); }
  }
  const fixed = cues.map((c, i) => `${i+1}\n${fmt(c.start)} --> ${fmt(c.end)}\n${wrap(c.text)}`).join("\n\n") + "\n";
  const after = subtitleQa(fixed);
  return { valid: true, cue_count: cues.length, issues_before: qa.issue_count, issues_after: after.issue_count,
    changes, fixed_srt: fixed,
    can_fix: ["extend_end_into_gap", "min_duration_0.8s", "wrap_lines"], cannot_fix: ["reading_speed_when_no_gap", "overlap_without_moving_cues", "text_too_long_for_duration"], note: "Auto-fix only extends cue end times into available gaps (never moves starts, so overlaps and reading-speed issues with no gap remain), enforces 0.8s minimum where space allows, and wraps lines. Remaining flagged cues need text shortening or retiming by a human; check issues_after." };
}

function invoiceCalc(body = {}) {
  const items = Array.isArray(body.items) ? body.items : null;
  if (!items?.length) return { valid: false, error: "items_required", example: { items: [{ name: "Jasa", qty: 1, price: 1000000 }], ppn_rate: 0.11 } };
  if (items.some(it => !it || it.qty === undefined || it.qty === null || it.price === undefined || it.price === null))
    return { valid: false, error: "item_qty_and_price_required", hint: "Each item needs qty and price, e.g. {name:\"Kopi\", qty:2, price:75000}. quantity/unit_price are not accepted.",
      example: { items: [{ name: "Kopi", qty: 2, price: 75000 }], discount: 10000, ppn_rate: 0.11 } };
  const lines = items.map(it => { const qty = Number(it.qty), price = Number(it.price);
    return { name: String(it.name ?? "Item"), qty, price, amount: Math.round(qty * price) }; });
  if (lines.some(l => !Number.isFinite(l.amount) || !Number.isFinite(l.qty) || !Number.isFinite(l.price) || l.qty < 0 || l.price < 0)) return { valid: false, error: "invalid_item_numbers" };
  const subtotal = lines.reduce((a, l) => a + l.amount, 0);
  const discount = Math.round(Number(body.discount ?? 0));
  if (!Number.isFinite(discount) || discount < 0) return { valid: false, error: "invalid_discount" };
  const dpp = Math.max(0, subtotal - discount);
  let ppnRate = body.ppn_rate === undefined ? 0.11 : Number(body.ppn_rate);
  if (!Number.isFinite(ppnRate) || ppnRate < 0 || ppnRate > 100)
    return { valid: false, error: "invalid_ppn_rate", hint: "ppn_rate is a fraction (0.11 = 11%) or a percent up to 100 (11 = 11%)." };
  if (ppnRate > 1) ppnRate = ppnRate / 100; // 11 means 11 percent, never 1100%
  const ppn = Math.round(dpp * ppnRate);
  const total = dpp + ppn;
  return { valid: true, items: lines, subtotal, discount, dpp, ppn_rate: ppnRate, ppn, total,
    formatted: { subtotal: formatIdr(subtotal).formatted, ppn: formatIdr(ppn).formatted, total: formatIdr(total).formatted },
    terbilang: terbilang(total).rupiah,
    note: "ppn_rate is a fraction (0.11 = 11%); a value above 1 up to 100 is read as percent (11 = 11%). Default 11% effective; set 0.12 or 0 as your tax treatment requires. Calculation aid, not tax advice." };
}

function shippingWeight(body = {}) {
  const actual = Number(body.weight_kg), L = Number(body.length_cm), W = Number(body.width_cm), H = Number(body.height_cm);
  const divisor = Number(body.divisor || 6000);
  if (![actual, L, W, H].every(v => Number.isFinite(v) && v > 0))
    return { valid: false, error: "weight_kg_length_cm_width_cm_height_cm_required_positive" };
  const volumetric = L * W * H / divisor;
  const chargeableRaw = Math.max(actual, volumetric);
  return { valid: true, actual_kg: actual, volumetric_kg: +volumetric.toFixed(3), divisor,
    chargeable_kg: +chargeableRaw.toFixed(3),
    rounded_up_1kg: Math.ceil(chargeableRaw), rounded_up_0_5kg: Math.ceil(chargeableRaw * 2) / 2,
    billed_by: volumetric > actual ? "volumetric" : "actual",
    note: "Divisor 6000 is common for domestic couriers; confirm your courier's divisor and rounding rule." };
}

function validateBarcode(input) {
  const d = String(input ?? "").replace(/[\s-]/g, "");
  if (!/^\d+$/.test(d)) return { valid: false, error: "digits_only" };
  const checkDigit = (s) => { let sum = 0;
    for (let i = 0; i < s.length; i++) sum += Number(s[s.length-1-i]) * (i % 2 === 0 ? 3 : 1);
    return (10 - sum % 10) % 10; };
  const kinds = { 8: "EAN-8", 12: "UPC-A", 13: "EAN-13", 14: "GTIN-14" };
  if (kinds[d.length]) {
    const expected = checkDigit(d.slice(0, -1));
    return { valid: expected === Number(d.at(-1)), type: kinds[d.length], code: d,
      check_digit: Number(d.at(-1)), expected_check_digit: expected,
      indonesia_prefix_899: d.startsWith("899") };
  }
  if ([7, 11, 12].includes(d.length) && d.length !== 12) {}
  if (d.length === 12) {}
  return { valid: false, error: "unsupported_length_use_ean8_upca_ean13_gtin14", digits: d.length,
    hint: "Send 12 digits to get the EAN-13 check digit via /v1/barcode?code=<12digits>&generate=1" };
}
function barcodeGenerate(input) {
  const d = String(input ?? "").replace(/\D/g, "");
  if (![7, 11, 12, 13].includes(d.length)) return { valid: false, error: "send_7_11_12_or_13_digits_without_check_digit" };
  let sum = 0;
  for (let i = 0; i < d.length; i++) sum += Number(d[d.length-1-i]) * (i % 2 === 0 ? 3 : 1);
  const cd = (10 - sum % 10) % 10;
  return { valid: true, code: d + cd, check_digit: cd, type: {8:"EAN-8",12:"UPC-A",13:"EAN-13",14:"GTIN-14"}[d.length+1] };
}

function slugify(input) {
  const s = String(input ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (!s) return { valid: false, error: "empty_after_slugify" };
  return { valid: true, slug: s, sku_suggestion: s.toUpperCase().replace(/-/g, "_").slice(0, 32) };
}

function checkoutCheck(body = {}) {
  const checks = {}, issues = [];
  if (body.phone !== undefined) { checks.phone = normalizePhone(body.phone);
    if (!checks.phone.valid || checks.phone.type !== "mobile") issues.push("phone_not_valid_indonesian_mobile");
    else checks.whatsapp_link = checks.phone.whatsapp_link; }
  if (body.postal_code !== undefined) { checks.postal = validatePostal(body.postal_code);
    if (!checks.postal.valid) issues.push("postal_code_invalid"); }
  if (body.address !== undefined) { checks.address = normalizeAddress(body.address);
    if (checks.address.completeness_score < 40) issues.push("address_incomplete_" + checks.address.missing_fields.join("_"));
    if (body.postal_code && checks.address.postal_code && String(body.postal_code) !== checks.address.postal_code)
      issues.push("postal_code_mismatch_with_address"); }
  if (body.bank_code !== undefined || body.account !== undefined) {
    checks.bank = validateBankAccount(body.bank_code, body.account);
    if (!checks.bank.valid) issues.push("bank_account_format_invalid"); }
  if (body.ewallet_provider !== undefined) {
    checks.ewallet = validateEwallet(body.ewallet_provider, body.ewallet_number ?? body.phone);
    if (!checks.ewallet.valid) issues.push("ewallet_number_invalid"); }
  if (!Object.keys(checks).length)
    return { valid: false, error: "send_at_least_one_of_phone_postal_code_address_bank_ewallet",
      example: { phone: "081234567890", postal_code: "10110", address: "Jalan Merdeka 10 RT 003/RW 005 Kelurahan Gambir Kecamatan Gambir Kota Jakarta Pusat 10110" } };
  const total = Object.keys(checks).filter(k => k !== "whatsapp_link").length;
  const passed = total - new Set(issues.map(i => i.split("_")[0])).size;
  return { valid: true, ready: issues.length === 0, score: Math.max(0, Math.round(passed / total * 100)),
    issues, checks, note: "One-call checkout gate. Format/completeness only; no existence or ownership verification. Nothing stored." };
}

const BATCH_HANDLERS = {
  phone: i => normalizePhone(i.number ?? i.value),
  bank: i => validateBankAccount(i.code, i.account),
  postal: i => validatePostal(i.code ?? i.value),
  nik: i => validateNik(i.nik ?? i.value),
  npwp: i => validateNpwp(i.npwp ?? i.value),
  bpjs: i => validateBpjs(i.number ?? i.value),
  plate: i => validatePlate(i.plate ?? i.value),
  ewallet: i => validateEwallet(i.provider, i.number ?? i.value),
  terbilang: i => terbilang(i.n ?? i.value),
  idr: i => formatIdr(i.amount ?? i.value),
  currency: i => parseCurrency(i.q ?? i.value),
  address: i => normalizeAddress(i.q ?? i.value),
  barcode: i => validateBarcode(i.code ?? i.value),
};
function batchValidate(body = {}) {
  const items = Array.isArray(body.items) ? body.items : null;
  if (!items?.length) return { valid: false, error: "items_array_required", types: Object.keys(BATCH_HANDLERS),
    example: { items: [{ type: "phone", number: "081234567890" }, { type: "postal", code: "10110" }] } };
  if (items.length > 100) return { valid: false, error: "max_100_items_per_batch", count: items.length };
  const results = items.map((it, idx) => {
    const h = BATCH_HANDLERS[it?.type];
    return { index: idx, type: it?.type ?? null, id: it?.id ?? null,
      result: h ? h(it) : { valid: false, error: "unknown_type", types: Object.keys(BATCH_HANDLERS) } };
  });
  const okCount = results.filter(r => r.result.valid).length;
  return { valid: true, count: results.length, valid_count: okCount, invalid_count: results.length - okCount, results,
    note: "Up to 100 mixed validations in one call. Nothing stored." };
}

const SLANG = ["gue","gua","gw","lo","lu","gak","ga","nggak","ngga","enggak","kagak","bgt","udh","udah","nih","dong","sih","deh","kok","aja","doang","emang","kayak","gitu","gini","banget","bingit","ngapain","abis","capek bgt","anjir","anjay","wkwk","wkwkwk","mantap","gas","gaskeun","santuy","baper","mager","gabut","kepo","julid","receh","gaje","lebay","alay","bucin","gercep","satset","bestie","cuan","auto","fix","parah","ngakak","salty","cringe","vibes","healing","jujurly","literally","which is","prefer","better","effort","spill","fomo","ytta","cmiiw","imho","btw","fyi","josjis","hihu"];
function slangCheck(text) {
  const s = String(text ?? "").toLowerCase();
  if (!s.trim()) return { valid: false, error: "text_required" };
  const found = SLANG.filter(w => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`).test(s));
  const words = s.split(/\s+/).filter(Boolean).length;
  return { valid: true, slang_found: found, slang_count: found.length, word_count: words,
    register: found.length === 0 ? "formal_neutral" : found.length / words > 0.08 ? "very_casual_netizen" : "casual",
    subtitle_advice: found.length ? "Keep slang for TikTok/YouTube casual audiences; replace for formal/corporate subtitles." : "Safe for formal subtitles.",
    note: "Heuristic register check from a curated Indonesian netizen slang list; not a profanity filter." };
}
function automationRecipes() {
  return { valid: true, recipes: [
    { name: "Checkout gate (n8n/Make/Zapier)", trigger: "webhook order created", call: "POST /v1/checkout", action: "if ready=false, WhatsApp buyer the issues via whatsapp_link" },
    { name: "COD confirmation", trigger: "new COD order", call: "GET /v1/whatsapp?template=cod_confirm", action: "send confirmation link, reduce failed COD deliveries" },
    { name: "Invoice terbilang", trigger: "invoice created", call: "POST /v1/invoice", action: "paste formatted total + terbilang into kwitansi/PDF" },
    { name: "Subtitle QC gate", trigger: "SRT uploaded", call: "POST /v1/subtitle-fix", action: "auto-fix timing, flag remaining cues for human review" },
    { name: "Bulk lead cleanup", trigger: "CSV import", call: "POST /v1/batch (100/call)", action: "normalize phones to E.164 + WhatsApp links before CRM import" },
    { name: "Shipping chargeable weight", trigger: "parcel packed", call: "POST /v1/shipping-weight", action: "bill volumetric vs actual correctly" },
    { name: "Payment reminder", trigger: "invoice overdue", call: "GET /v1/whatsapp?template=payment_reminder", action: "one-tap WhatsApp reminder link" },
  ], note: "All recipes work with plain HTTP nodes; no SDK or auth needed on the origin (marketplaces meter keys)." };
}

const VERSION = "2.0.0";
const ENDPOINTS = [
  "POST /v1/checkout — one-call checkout gate (phone+postal+address+bank+ewallet)",
  "POST /v1/batch — up to 100 mixed validations",
  "GET /v1/phone?number=", "GET /v1/whatsapp?number=&template=order_confirm&name=&order_id=&total=",
  "GET /v1/bank?code=&account=", "GET /v1/banks",
  "GET /v1/ewallet?provider=dana&number=", "GET /v1/ewallets",
  "GET /v1/postal?code=", "GET /v1/address?q=", "GET /v1/address-normalize?q=",
  "POST /v1/nik {nik}", "POST /v1/npwp {npwp}", "POST /v1/bpjs {number}",
  "GET /v1/plate?plate=B1234ABC",
  "GET /v1/terbilang?n=", "GET /v1/idr?amount=", "GET /v1/currency-parse?q=Rp1,5jt",
  "POST /v1/invoice {items:[{name,qty,price}],ppn_rate}",
  "POST /v1/shipping-weight {weight_kg,length_cm,width_cm,height_cm}",
  "GET /v1/business-days?date=&days=", "GET /v1/holidays?year=2026",
  "POST /v1/subtitle-qa {srt}", "POST /v1/subtitle-fix {srt,max_cps}",
  "GET /v1/barcode?code=", "GET /v1/barcode?code=899123456789&generate=1",
  "GET /v1/slug?q=", "POST /v1/slang-check {text}", "GET /v1/automations", "GET /docs — playground", "GET /openapi.json",
];

// Shared router for Node server + Cloudflare Worker. No input logging/storage.
function route(method, path, q = {}, body = null) {
  const ok = (json) => ({ status: 200, json });
  const bad = (json) => ({ status: 400, json });
  const wrap = (r) => (r && r.valid === false ? bad(r) : ok(r));
  switch (`${method} ${path}`) {
    case "GET /": return ok({ name: "IndoValidate API", version: VERSION, by: "KingsGuardGT",
      docs: "/docs", openapi: "/openapi.json",
      tagline: "Indonesian checkout, payment, address, invoice and subtitle validation in one API. Format checks only; inputs never stored.",
      endpoints: ENDPOINTS });
    case "GET /health": return ok({ status: "ok", version: VERSION });
    case "GET /v1/phone": return wrap(normalizePhone(q.number));
    case "GET /v1/whatsapp": return wrap(whatsappLink(q.number, q.message, q.template, q));
    case "GET /v1/bank": return wrap(validateBankAccount(q.code ?? q.bank ?? q.bank_code, q.account));
    case "GET /v1/banks": return ok({ count: listBanks().length, banks: listBanks() });
    case "GET /v1/ewallet": return wrap(validateEwallet(q.provider, q.number));
    case "GET /v1/ewallets": return ok({ providers: listEwallets() });
    case "GET /v1/postal": return wrap(validatePostal(q.code));
    case "POST /v1/nik": return wrap(validateNik(body?.nik));
    case "POST /v1/npwp": return wrap(validateNpwp(body?.npwp ?? q.npwp));
    case "GET /v1/npwp": return wrap(validateNpwp(q.npwp));
    case "POST /v1/bpjs": return wrap(validateBpjs(body?.number ?? q.number));
    case "GET /v1/plate": return wrap(validatePlate(q.plate));
    case "GET /v1/terbilang": return wrap(terbilang(q.n));
    case "GET /v1/idr": return wrap(formatIdr(q.amount));
    case "GET /v1/currency-parse": return wrap(parseCurrency(q.q));
    case "GET /v1/address": return wrap(parseAddress(q.q));
    case "GET /v1/address-normalize": return wrap(normalizeAddress(q.q));
    case "GET /v1/business-days": {
      const useId = !q.holidays && q.use_indonesia_holidays === "1";
      const hol = q.holidays ? q.holidays.split(",")
        : useId ? indonesiaHolidays(2026).holidays.map(h => h.date) : [];
      return wrap(addBusinessDays(q.date, q.days, hol, { indonesiaHolidays: useId })); }
    case "GET /v1/holidays": return wrap(indonesiaHolidays(q.year));
    case "POST /v1/subtitle-qa": return wrap(subtitleQa(body?.srt));
    case "POST /v1/subtitle-fix": return wrap(subtitleFix(body?.srt, body || {}));
    case "POST /v1/invoice": return wrap(invoiceCalc(body || {}));
    case "POST /v1/shipping-weight": return wrap(shippingWeight(body || {}));
    case "GET /v1/shipping-weight": return wrap(shippingWeight(q));
    case "GET /v1/barcode": return wrap(q.generate === "1" ? barcodeGenerate(q.code) : validateBarcode(q.code));
    case "GET /v1/slug": return wrap(slugify(q.q));
    case "POST /v1/slang-check": return wrap(slangCheck(body?.text ?? q.text));
    case "GET /v1/slang-check": return wrap(slangCheck(q.text));
    case "GET /v1/automations": return ok(automationRecipes());
    case "POST /v1/checkout": return wrap(checkoutCheck(body || {}));
    case "POST /v1/batch": return wrap(batchValidate(body || {}));
    default: return { status: 404, json: { error: "not_found", path, hint: "See GET / for endpoints, GET /docs for playground" } };
  }
}

const PLAYGROUND_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>IndoValidate API — Playground</title>
<style>body{font-family:system-ui,sans-serif;max-width:860px;margin:24px auto;padding:0 16px;background:#0f1115;color:#e8eaed}
h1{font-size:26px}code{background:#1c1f26;padding:2px 6px;border-radius:4px}
.card{background:#171a21;border:1px solid #262b36;border-radius:12px;padding:16px;margin:14px 0}
input,textarea,select{width:100%;box-sizing:border-box;background:#0f1115;color:#e8eaed;border:1px solid #333a48;border-radius:8px;padding:9px;margin:6px 0}
button{background:#e11d48;color:#fff;border:0;border-radius:8px;padding:9px 18px;cursor:pointer;font-weight:600}
pre{background:#0a0c0f;border-radius:8px;padding:12px;overflow:auto;max-height:340px;font-size:13px}
small{color:#9aa3b2}a{color:#fb7185}</style></head><body>
<h1>IndoValidate API <small>v2.0.0 by KingsGuardGT</small></h1>
<p>Indonesian checkout, payment, address, invoice &amp; subtitle validation. Format checks only — inputs are never stored. <a href="/openapi.json">OpenAPI</a> · <a href="/">All endpoints</a></p>
<div class="card"><b>Try an endpoint</b>
<select id="ep">
<option value="GET /v1/phone?number=081234567890">Phone + operator + WhatsApp</option>
<option value="GET /v1/whatsapp?number=081234567890&template=order_confirm&name=Budi&order_id=INV-001&total=Rp150.000">WhatsApp order template</option>
<option value="GET /v1/ewallet?provider=dana&number=081234567890">E-wallet check (DANA)</option>
<option value="GET /v1/bank?code=014&account=1234567890">Bank account (BCA)</option>
<option value="GET /v1/plate?plate=B1234ABC">License plate region</option>
<option value="GET /v1/currency-parse?q=Rp1,5jt">Parse "Rp1,5jt"</option>
<option value="GET /v1/address-normalize?q=Jl. Merdeka No. 10, RT 003/RW 005, Kel. Gambir, Kec. Gambir, Kota Jakarta Pusat 10110">Address normalize + score</option>
<option value="GET /v1/holidays?year=2026">Indonesia holidays 2026</option>
<option value="POST /v1/checkout">One-call checkout gate</option>
<option value="POST /v1/invoice">Invoice + PPN + terbilang</option>
<option value="POST /v1/batch">Batch validate (100 max)</option>
</select>
<textarea id="body" rows="5"></textarea>
<button onclick="run()">Run</button> <small id="url"></small><pre id="out">Pick an endpoint and press Run.</pre></div>
<div class="card"><b>Quick start</b><pre>curl "https://indovalidate.kingsguardgt.workers.dev/v1/phone?number=081234567890"

curl -X POST https://indovalidate.kingsguardgt.workers.dev/v1/checkout \\
  -H "content-type: application/json" \\
  -d '{"phone":"081234567890","postal_code":"10110","address":"Jalan Merdeka 10 RT 003/RW 005 Kelurahan Gambir Kecamatan Gambir Kota Jakarta Pusat 10110"}'</pre></div>
<script>
const bodies={"POST /v1/checkout":JSON.stringify({phone:"081234567890",postal_code:"10110",address:"Jalan Merdeka 10 RT 003/RW 005 Kelurahan Gambir Kecamatan Gambir Kota Jakarta Pusat 10110",bank_code:"014",account:"1234567890"},null,1),
"POST /v1/invoice":JSON.stringify({items:[{name:"Jasa desain",qty:2,price:750000},{name:"Hosting",qty:1,price:300000}],ppn_rate:0.11},null,1),
"POST /v1/batch":JSON.stringify({items:[{type:"phone",number:"081234567890"},{type:"postal",code:"10110"},{type:"plate",plate:"D 4321 XY"}]},null,1)};
const ep=document.getElementById('ep'),bd=document.getElementById('body');
function sync(){bd.value=bodies[ep.value]||'';bd.style.display=ep.value.startsWith('POST')?'block':'none'}
ep.onchange=sync;sync();
async function run(){const [m,path]=ep.value.split(' ');document.getElementById('url').textContent=m+' '+path;
const r=await fetch(path,{method:m,headers:{'content-type':'application/json'},body:m==='POST'?bd.value:undefined});
document.getElementById('out').textContent=JSON.stringify(await r.json(),null,2)}
</script></body></html>`;

const LLMS_TXT = "# IndoValidate API v2.0.0 by KingsGuardGT\n> Indonesian checkout, payment, address, invoice, shipping and subtitle validation. Format checks only; inputs never stored.\nBase: https://indovalidate.kingsguardgt.workers.dev\nPlayground: /docs  OpenAPI: /openapi.json  Examples: EXAMPLES.md in repo\nKey endpoints: POST /v1/checkout (one-call gate), POST /v1/batch (100 mixed), GET /v1/phone, GET /v1/whatsapp?template=, GET /v1/bank, GET /v1/ewallet, GET /v1/address-normalize, POST /v1/nik|npwp|bpjs, GET /v1/plate, GET /v1/currency-parse, POST /v1/invoice, POST /v1/shipping-weight, GET /v1/holidays?year=2026, POST /v1/subtitle-qa|subtitle-fix|slang-check, GET /v1/automations\nPricing: plans and quotas are set by the marketplace listing you subscribed through; see that listing for current plans. No free tier is claimed here.\nBatch counting: 1 HTTP call = up to 100 items, invalid items count toward the 100; marketplace metering wins if different.\nHonesty: valid=true means plausible format, not existence/ownership. Operator by original prefix (MNP may differ).\n";

const OPENAPI = {
  "openapi": "3.1.0",
  "info": {
    "title": "IndoValidate API",
    "version": "2.0.0",
    "description": "Indonesian checkout, payment, address, invoice, shipping and subtitle validation in one API: one-call checkout gate, 100-item batch, WhatsApp templates, e-wallet/bank/NPWP/BPJS/plate format checks, IDR terbilang + currency parsing, PPN invoice calc, volumetric weight, 2026 SKB holidays, SRT QA + auto-fix, slang register check. Format checks only; no identity/account existence verification. Inputs processed in memory, never stored or logged.",
    "contact": {
      "name": "KingsGuardGT",
      "url": "https://github.com/KingsGuardGT/indovalidate"
    }
  },
  "servers": [
    {
      "url": "https://indovalidate.kingsguardgt.workers.dev",
      "description": "Production (Cloudflare Workers)"
    }
  ],
  "paths": {
    "/v1/checkout": {
      "post": {
        "summary": "One-call checkout gate: phone+postal+address+bank+e-wallet, ready/score/issues",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "phone": {
                    "type": "string"
                  },
                  "postal_code": {
                    "type": "string"
                  },
                  "address": {
                    "type": "string"
                  },
                  "bank_code": {
                    "type": "string"
                  },
                  "account": {
                    "type": "string"
                  },
                  "ewallet_provider": {
                    "type": "string"
                  }
                },
                "required": []
              },
              "example": {
                "phone": "081234567890",
                "postal_code": "10310",
                "address": "Jalan Sudirman Nomor 1 RT 002/RW 005 Kelurahan Menteng Kecamatan Menteng Kota Jakarta Pusat Provinsi DKI Jakarta 10310",
                "bank_code": "014",
                "account": "1234567890",
                "ewallet_provider": "dana",
                "ewallet_number": "081234567890"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "ready": true,
                  "score": 100,
                  "issues": [],
                  "checks": {
                    "phone": {
                      "valid": true,
                      "type": "mobile",
                      "local": "081234567890",
                      "e164": "+6281234567890",
                      "international": "6281234567890",
                      "whatsapp_link": "https://wa.me/6281234567890",
                      "operator_by_prefix": "Telkomsel",
                      "operator_note": "Prefix indicates original allocation; number portability (MNP) can change the current operator."
                    },
                    "whatsapp_link": "https://wa.me/6281234567890",
                    "postal": {
                      "valid": true,
                      "postal_code": "10310",
                      "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)",
                      "note": "Format + coarse region only; exact kelurahan mapping requires a licensed postal dataset."
                    },
                    "address": {
                      "valid": true,
                      "original": "Jalan Sudirman Nomor 1 RT 002/RW 005 Kelurahan Menteng Kecamatan Menteng Kota Jakarta Pusat Provinsi DKI Jakarta 10310",
                      "rt": "002",
                      "rw": "005",
                      "kelurahan_desa": "Menteng",
                      "kecamatan": "Menteng",
                      "kota_kabupaten": "Kota Jakarta Pusat",
                      "provinsi": "DKI Jakarta",
                      "postal_code": "10310",
                      "postal": {
                        "valid": true,
                        "postal_code": "10310",
                        "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)",
                        "note": "Format + coarse region only; exact kelurahan mapping requires a licensed postal dataset."
                      },
                      "completeness": {
                        "has_rt_rw": true,
                        "has_kelurahan": true,
                        "has_kecamatan": true,
                        "has_postal": true
                      },
                      "note": "Normalization + completeness scoring only; no geocoding or existence check. Coarse region from postal prefix.",
                      "normalized": "Jalan Sudirman Nomor 1 RT 002/RW 005 Kelurahan Menteng Kecamatan Menteng Kota Jakarta Pusat Provinsi DKI Jakarta 10310",
                      "completeness_score": 100,
                      "missing_fields": [],
                      "deliverability_hint": "good",
                      "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)"
                    },
                    "bank": {
                      "valid": true,
                      "bank_code": "014",
                      "bank": "Bank Central Asia (BCA)",
                      "account_length": 10,
                      "typical_lengths": [
                        10
                      ],
                      "warnings": []
                    },
                    "ewallet": {
                      "valid": true,
                      "provider": "DANA",
                      "provider_key": "dana",
                      "account_number": "081234567890",
                      "e164": "+6281234567890",
                      "operator_by_prefix": "Telkomsel",
                      "whatsapp_link": "https://wa.me/6281234567890",
                      "note": "Format check only: a mobile number alone cannot prove which e-wallet is registered; does not verify account existence or owner name."
                    }
                  },
                  "note": "One-call checkout gate. Format/completeness only; no existence or ownership verification. Nothing stored."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/batch": {
      "post": {
        "summary": "Batch validate up to 100 mixed items (phone/bank/postal/nik/npwp/bpjs/plate/ewallet/currency/address/barcode)",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "items": {
                    "type": "array"
                  }
                },
                "required": [
                  "items"
                ]
              },
              "example": {
                "items": [
                  {
                    "type": "phone",
                    "number": "081234567890"
                  },
                  {
                    "type": "postal",
                    "code": "10310"
                  },
                  {
                    "type": "plate",
                    "plate": "B 1234 ABC"
                  }
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "count": 3,
                  "valid_count": 3,
                  "invalid_count": 0,
                  "results": [
                    {
                      "index": 0,
                      "type": "phone",
                      "id": null,
                      "result": {
                        "valid": true,
                        "type": "mobile",
                        "local": "081234567890",
                        "e164": "+6281234567890",
                        "international": "6281234567890",
                        "whatsapp_link": "https://wa.me/6281234567890",
                        "operator_by_prefix": "Telkomsel",
                        "operator_note": "Prefix indicates original allocation; number portability (MNP) can change the current operator."
                      }
                    },
                    {
                      "index": 1,
                      "type": "postal",
                      "id": null,
                      "result": {
                        "valid": true,
                        "postal_code": "10310",
                        "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)",
                        "note": "Format + coarse region only; exact kelurahan mapping requires a licensed postal dataset."
                      }
                    },
                    {
                      "index": 2,
                      "type": "plate",
                      "id": null,
                      "result": {
                        "valid": true,
                        "plate": "B 1234 ABC",
                        "compact": "B1234ABC",
                        "area_code": "B",
                        "region": "DKI Jakarta, Depok, Tangerang kota, Bekasi",
                        "region_known": true,
                        "number": "1234",
                        "suffix": "ABC",
                        "note": "Area code indicates registration region, not current location or owner. Format/region only."
                      }
                    }
                  ],
                  "note": "Up to 100 mixed validations in one call. Nothing stored."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/phone": {
      "get": {
        "summary": "Normalize Indonesian phone, operator by prefix, WhatsApp link",
        "parameters": [
          {
            "name": "number",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "08xx/628xx/+628xx",
            "example": "081234567890"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "type": "mobile",
                  "local": "081234567890",
                  "e164": "+6281234567890",
                  "international": "6281234567890",
                  "whatsapp_link": "https://wa.me/6281234567890",
                  "operator_by_prefix": "Telkomsel",
                  "operator_note": "Prefix indicates original allocation; number portability (MNP) can change the current operator."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/whatsapp": {
      "get": {
        "summary": "WhatsApp deep link + message templates (order_confirm/payment_reminder/shipping_update/cod_confirm/appointment)",
        "parameters": [
          {
            "name": "number",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "mobile",
            "example": "081234567890"
          },
          {
            "name": "template",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "template name",
            "example": "order_confirm"
          },
          {
            "name": "message",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "custom message",
            "example": "Halo, pesanan Anda sudah kami terima."
          },
          {
            "name": "name",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "Budi"
          },
          {
            "name": "order_id",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "INV-001"
          },
          {
            "name": "total",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "Rp150.000"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "phone": {
                    "valid": true,
                    "type": "mobile",
                    "local": "081234567890",
                    "e164": "+6281234567890",
                    "international": "6281234567890",
                    "whatsapp_link": "https://wa.me/6281234567890",
                    "operator_by_prefix": "Telkomsel",
                    "operator_note": "Prefix indicates original allocation; number portability (MNP) can change the current operator."
                  },
                  "template": "order_confirm",
                  "message": "Halo Budi, pesanan INV-001 senilai Rp150.000 sudah kami terima. Terima kasih!",
                  "whatsapp_link": "https://wa.me/6281234567890?text=Halo%20Budi%2C%20pesanan%20INV-001%20senilai%20Rp150.000%20sudah%20kami%20terima.%20Terima%20kasih!",
                  "tel_link": "tel:+6281234567890",
                  "sms_link": "sms:+6281234567890?body=Halo%20Budi%2C%20pesanan%20INV-001%20senilai%20Rp150.000%20sudah%20kami%20terima.%20Terima%20kasih!",
                  "templates_available": [
                    "order_confirm",
                    "payment_reminder",
                    "shipping_update",
                    "appointment",
                    "cod_confirm"
                  ]
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/bank": {
      "get": {
        "summary": "Validate bank account format by numeric bank code (code=014) or bank name (code=BCA); bank=014 also accepted",
        "parameters": [
          {
            "name": "code",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Numeric 3-digit bank code (014=BCA) or bank name/abbreviation (BCA, BRI, Mandiri)",
            "example": "014"
          },
          {
            "name": "account",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "1234567890"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "bank_code": "014",
                  "bank": "Bank Central Asia (BCA)",
                  "account_length": 10,
                  "typical_lengths": [
                    10
                  ],
                  "warnings": []
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/banks": {
      "get": {
        "summary": "List Indonesian bank codes",
        "parameters": [],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "count": 98,
                  "banks": [
                    {
                      "code": "110",
                      "name": "Bank BJB",
                      "typical_lengths": [
                        13
                      ]
                    },
                    {
                      "code": "111",
                      "name": "Bank DKI",
                      "typical_lengths": [
                        13
                      ]
                    },
                    {
                      "code": "112",
                      "name": "Bank BPD DIY",
                      "typical_lengths": [
                        12
                      ]
                    },
                    {
                      "code": "113",
                      "name": "Bank Jateng",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "114",
                      "name": "Bank Jatim",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "115",
                      "name": "Bank Jambi",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "116",
                      "name": "Bank Aceh",
                      "typical_lengths": [
                        13
                      ]
                    },
                    {
                      "code": "117",
                      "name": "Bank Sumut",
                      "typical_lengths": [
                        13
                      ]
                    },
                    {
                      "code": "118",
                      "name": "Bank Nagari",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "119",
                      "name": "Bank Riau Kepri",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "120",
                      "name": "Bank Sumsel Babel",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "121",
                      "name": "Bank Lampung",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "122",
                      "name": "Bank Kalsel",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "123",
                      "name": "Bank Kalbar",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "124",
                      "name": "Bank Kaltimtara",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "125",
                      "name": "Bank Kalteng",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "126",
                      "name": "Bank Sulselbar",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "127",
                      "name": "Bank SulutGo",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "128",
                      "name": "Bank NTB Syariah",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "129",
                      "name": "Bank Bali",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "130",
                      "name": "Bank NTT",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "131",
                      "name": "Bank Maluku Malut",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "132",
                      "name": "Bank Papua",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "133",
                      "name": "Bank Bengkulu",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "134",
                      "name": "Bank Sulteng",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "135",
                      "name": "Bank Sultra",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "145",
                      "name": "Bank Nusantara Parahyangan",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "146",
                      "name": "Bank of India Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "147",
                      "name": "Bank Muamalat",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "151",
                      "name": "Bank Mestika Dharma",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "152",
                      "name": "Bank Shinhan Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "153",
                      "name": "Bank Sinarmas",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "157",
                      "name": "Bank Maspion",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "161",
                      "name": "Bank Ganesha",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "164",
                      "name": "Bank ICBC Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "167",
                      "name": "Bank QNB Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "200",
                      "name": "Bank Tabungan Negara (BTN)",
                      "typical_lengths": [
                        16
                      ]
                    },
                    {
                      "code": "212",
                      "name": "Bank Woori Saudara",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "213",
                      "name": "Bank BTPN / Jenius",
                      "typical_lengths": [
                        11,
                        12
                      ]
                    },
                    {
                      "code": "422",
                      "name": "Bank BRISyariah (BSI legacy)",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "425",
                      "name": "Bank Jabar Banten Syariah",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "426",
                      "name": "Bank Mega",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "441",
                      "name": "Bank Bukopin",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "451",
                      "name": "Bank Syariah Indonesia (BSI)",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "472",
                      "name": "Bank Jasa Jakarta",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "484",
                      "name": "Bank KEB Hana",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "485",
                      "name": "Bank MNC Internasional",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "490",
                      "name": "Bank Yudha Bhakti",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "494",
                      "name": "Bank BRI Agroniaga",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "498",
                      "name": "Bank SBI Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "501",
                      "name": "Bank Digital BCA (Blu)",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "503",
                      "name": "Bank Nationalnobu",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "506",
                      "name": "Bank Mega Syariah",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "513",
                      "name": "Bank Ina Perdana",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "517",
                      "name": "Bank Panin Dubai Syariah",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "521",
                      "name": "Bank Syariah Bukopin",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "523",
                      "name": "Bank Sahabat Sampoerna",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "535",
                      "name": "Bank Kesejahteraan Ekonomi (Seabank)",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "547",
                      "name": "Bank BTPN Syariah",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "553",
                      "name": "Bank Mayora",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "555",
                      "name": "Bank Index Selindo",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "558",
                      "name": "Bank Pundi Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "559",
                      "name": "Centratama Nasional Bank",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "564",
                      "name": "Bank Mantap",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "566",
                      "name": "Bank Victoria Internasional",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "567",
                      "name": "Bank Harda Internasional",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "688",
                      "name": "BPR KS",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "699",
                      "name": "Bank Raya Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "945",
                      "name": "Bank Agris",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "950",
                      "name": "Bank Commonwealth",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "002",
                      "name": "Bank Rakyat Indonesia (BRI)",
                      "typical_lengths": [
                        15
                      ]
                    },
                    {
                      "code": "008",
                      "name": "Bank Mandiri",
                      "typical_lengths": [
                        13
                      ]
                    },
                    {
                      "code": "009",
                      "name": "Bank Negara Indonesia (BNI)",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "011",
                      "name": "Bank Danamon",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "013",
                      "name": "Bank Permata",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "014",
                      "name": "Bank Central Asia (BCA)",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "016",
                      "name": "Bank Maybank Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "019",
                      "name": "Bank Panin",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "022",
                      "name": "Bank CIMB Niaga",
                      "typical_lengths": [
                        13
                      ]
                    },
                    {
                      "code": "023",
                      "name": "Bank UOB Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "028",
                      "name": "Bank OCBC NISP",
                      "typical_lengths": [
                        12
                      ]
                    },
                    {
                      "code": "031",
                      "name": "Citibank Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "036",
                      "name": "Bank CCB Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "037",
                      "name": "Bank Artha Graha",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "041",
                      "name": "HSBC Indonesia",
                      "typical_lengths": [
                        12
                      ]
                    },
                    {
                      "code": "042",
                      "name": "Bank of Tokyo-Mitsubishi UFJ",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "046",
                      "name": "Bank DBS Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "050",
                      "name": "Standard Chartered Bank",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "054",
                      "name": "Bank Capital Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "061",
                      "name": "ANZ Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "068",
                      "name": "Bank Woori Saudara",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "069",
                      "name": "Bank of China Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "076",
                      "name": "Bank Bumi Arta",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "087",
                      "name": "Bank Ekonomi Raharja",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "088",
                      "name": "Bank Antardaerah",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "089",
                      "name": "Bank Rabobank International",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "095",
                      "name": "Bank JTrust Indonesia",
                      "typical_lengths": [
                        10
                      ]
                    },
                    {
                      "code": "097",
                      "name": "Bank Mayapada",
                      "typical_lengths": [
                        10
                      ]
                    }
                  ]
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/ewallet": {
      "get": {
        "summary": "E-wallet number format check (DANA/OVO/GoPay/ShopeePay/LinkAja)",
        "parameters": [
          {
            "name": "provider",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "dana",
            "example": "dana"
          },
          {
            "name": "number",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "mobile",
            "example": "081234567890"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "provider": "DANA",
                  "provider_key": "dana",
                  "account_number": "081234567890",
                  "e164": "+6281234567890",
                  "operator_by_prefix": "Telkomsel",
                  "whatsapp_link": "https://wa.me/6281234567890",
                  "note": "Format check only: a mobile number alone cannot prove which e-wallet is registered; does not verify account existence or owner name."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/ewallets": {
      "get": {
        "summary": "List e-wallet providers",
        "parameters": [],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "providers": [
                    {
                      "key": "dana",
                      "name": "DANA"
                    },
                    {
                      "key": "ovo",
                      "name": "OVO"
                    },
                    {
                      "key": "gopay",
                      "name": "GoPay"
                    },
                    {
                      "key": "shopeepay",
                      "name": "ShopeePay"
                    },
                    {
                      "key": "linkaja",
                      "name": "LinkAja"
                    },
                    {
                      "key": "isaku",
                      "name": "i.saku"
                    },
                    {
                      "key": "sakuku",
                      "name": "Sakuku"
                    },
                    {
                      "key": "jenius",
                      "name": "Jenius (bank, code 213)"
                    }
                  ]
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/postal": {
      "get": {
        "summary": "Postal code format and region-prefix check only; not proof the code is assigned",
        "parameters": [
          {
            "name": "code",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "5 digits",
            "example": "10310"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "postal_code": "10310",
                  "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)",
                  "note": "Format + coarse region only; exact kelurahan mapping requires a licensed postal dataset."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/address": {
      "get": {
        "summary": "Parse address RT/RW/kelurahan/kecamatan/kota/provinsi/postal",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "free text",
            "example": "Jl Sudirman No 1 RT 02/RW 05 Kel Menteng Kec Menteng Jakarta Pusat 10310"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "original": "Jl Sudirman No 1 RT 02/RW 05 Kel Menteng Kec Menteng Jakarta Pusat 10310",
                  "rt": "002",
                  "rw": "005",
                  "kelurahan_desa": "Menteng",
                  "kecamatan": "Menteng",
                  "kota_kabupaten": "Jakarta Pusat",
                  "provinsi": null,
                  "postal_code": "10310",
                  "postal": {
                    "valid": true,
                    "postal_code": "10310",
                    "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)",
                    "note": "Format + coarse region only; exact kelurahan mapping requires a licensed postal dataset."
                  },
                  "completeness": {
                    "has_rt_rw": true,
                    "has_kelurahan": true,
                    "has_kecamatan": true,
                    "has_postal": true
                  },
                  "note": "Regex extraction from free text; Kel/Kec abbreviations and bare city names (e.g. Jakarta Pusat) are recognized. Fields not present in the input return null."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/address-normalize": {
      "get": {
        "summary": "Normalize address + completeness score + deliverability hint (Kel/Kec abbreviations, RT/RW with or without slash, bare city names)",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "free text",
            "example": "Jl Sudirman No 1 RT 02/RW 05 Kel Menteng Kec Menteng Jakarta Pusat 10310"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "original": "Jl Sudirman No 1 RT 02/RW 05 Kel Menteng Kec Menteng Jakarta Pusat 10310",
                  "rt": "002",
                  "rw": "005",
                  "kelurahan_desa": "Menteng",
                  "kecamatan": "Menteng",
                  "kota_kabupaten": "Jakarta Pusat",
                  "provinsi": null,
                  "postal_code": "10310",
                  "postal": {
                    "valid": true,
                    "postal_code": "10310",
                    "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)",
                    "note": "Format + coarse region only; exact kelurahan mapping requires a licensed postal dataset."
                  },
                  "completeness": {
                    "has_rt_rw": true,
                    "has_kelurahan": true,
                    "has_kecamatan": true,
                    "has_postal": true
                  },
                  "note": "Normalization + completeness scoring only; no geocoding or existence check. Coarse region from postal prefix.",
                  "normalized": "Jalan Sudirman Nomor 1 RT 02/RW 05 Kelurahan Menteng Kecamatan Menteng Jakarta Pusat 10310",
                  "completeness_score": 86,
                  "missing_fields": [
                    "provinsi"
                  ],
                  "deliverability_hint": "good",
                  "region_approx": "DKI Jakarta / Banten / Jawa Barat (approx.)"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/nik": {
      "post": {
        "summary": "NIK structural validation (format only, nothing stored)",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "nik": {
                    "type": "string"
                  }
                },
                "required": [
                  "nik"
                ]
              },
              "example": {
                "nik": "3171011708450001"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "province_code": "31",
                  "regency_code": "71",
                  "district_code": "01",
                  "birth_day": 17,
                  "birth_month": 8,
                  "birth_year_2digit": "45",
                  "gender_from_nik": "male",
                  "note": "Structural format check only. Does NOT verify identity, existence, or ownership. Do not store NIKs you do not need."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/npwp": {
      "post": {
        "summary": "NPWP format: legacy 15-digit or NIK-based 16-digit",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "npwp": {
                    "type": "string"
                  }
                },
                "required": [
                  "npwp"
                ]
              },
              "example": {
                "npwp": "01.234.567.8-901.000"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "format": "legacy_15_digit",
                  "npwp": "012345678901000",
                  "formatted": "01.234.567.8-901.000",
                  "note": "Structural format only; does not verify registration or owner. New NPWP uses 16-digit NIK-based format."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/bpjs": {
      "post": {
        "summary": "BPJS card number format (13 digits, masked echo, format only)",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "number": {
                    "type": "string"
                  }
                },
                "required": [
                  "number"
                ]
              },
              "example": {
                "number": "0001234567890"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "format": "13_digit",
                  "masked": "0001*****7890",
                  "note": "Format check only. Does NOT verify BPJS membership, status, or owner. Input is not stored."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/plate": {
      "get": {
        "summary": "License plate format + registration region",
        "parameters": [
          {
            "name": "plate",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "B 1234 ABC",
            "example": "B 1234 ABC"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "plate": "B 1234 ABC",
                  "compact": "B1234ABC",
                  "area_code": "B",
                  "region": "DKI Jakarta, Depok, Tangerang kota, Bekasi",
                  "region_known": true,
                  "number": "1234",
                  "suffix": "ABC",
                  "note": "Area code indicates registration region, not current location or owner. Format/region only."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/terbilang": {
      "get": {
        "summary": "Number to Indonesian words",
        "parameters": [
          {
            "name": "n",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "integer",
            "example": "1500000"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "number": 1500000,
                  "terbilang": "satu juta lima ratus ribu",
                  "rupiah": "satu juta lima ratus ribu rupiah"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/idr": {
      "get": {
        "summary": "Format IDR + terbilang",
        "parameters": [
          {
            "name": "amount",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "1500000"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "amount": 1500000,
                  "formatted": "Rp 1.500.000",
                  "grouped": "1.500.000",
                  "terbilang": "satu juta lima ratus ribu rupiah"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/currency-parse": {
      "get": {
        "summary": "Parse Indonesian money text: Rp1,5jt / 150rb / Rp 1.500.000,50 (sen decimals kept: amount 1500000.5)",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "Rp 1.500.000,50"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "input": "Rp 1.500.000,50",
                  "amount": 1500000.5,
                  "suffix": null,
                  "formatted": "Rp 1.500.000,50",
                  "grouped": "1.500.000,50",
                  "terbilang": "satu juta lima ratus ribu rupiah"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/invoice": {
      "post": {
        "summary": "Invoice calc: items, discount, PPN, total, terbilang",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "items"
                ],
                "properties": {
                  "items": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "required": [
                        "qty",
                        "price"
                      ],
                      "properties": {
                        "name": {
                          "type": "string"
                        },
                        "qty": {
                          "type": "number"
                        },
                        "price": {
                          "type": "number"
                        }
                      }
                    }
                  },
                  "discount": {
                    "type": "number"
                  },
                  "ppn_rate": {
                    "type": "number",
                    "description": "Fraction, 0.11 means 11 percent. A value above 1 up to 100 is read as percent (11 means 11 percent)."
                  }
                }
              },
              "example": {
                "items": [
                  {
                    "name": "Kopi",
                    "qty": 2,
                    "price": 75000
                  }
                ],
                "discount": 10000,
                "ppn_rate": 0.11
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "items": [
                    {
                      "name": "Jasa desain",
                      "qty": 2,
                      "price": 750000,
                      "amount": 1500000
                    },
                    {
                      "name": "Hosting",
                      "qty": 1,
                      "price": 300000,
                      "amount": 300000
                    }
                  ],
                  "subtotal": 1800000,
                  "discount": 0,
                  "dpp": 1800000,
                  "ppn_rate": 0.11,
                  "ppn": 198000,
                  "total": 1998000,
                  "formatted": {
                    "subtotal": "Rp 1.800.000",
                    "ppn": "Rp 198.000",
                    "total": "Rp 1.998.000"
                  },
                  "terbilang": "satu juta sembilan ratus sembilan puluh delapan ribu rupiah",
                  "note": "Default PPN 11% effective; set ppn_rate 0.12 or 0 as your tax treatment requires. Calculation aid, not tax advice."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/shipping-weight": {
      "post": {
        "summary": "Volumetric vs actual chargeable weight",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "weight_kg": {
                    "type": "number"
                  },
                  "length_cm": {
                    "type": "number"
                  },
                  "width_cm": {
                    "type": "number"
                  },
                  "height_cm": {
                    "type": "number"
                  },
                  "divisor": {
                    "type": "number"
                  }
                },
                "required": [
                  "weight_kg",
                  "length_cm",
                  "width_cm",
                  "height_cm"
                ]
              },
              "example": {
                "weight_kg": 1,
                "length_cm": 40,
                "width_cm": 30,
                "height_cm": 20
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "actual_kg": 1,
                  "volumetric_kg": 4,
                  "divisor": 6000,
                  "chargeable_kg": 4,
                  "rounded_up_1kg": 4,
                  "rounded_up_0_5kg": 4,
                  "billed_by": "volumetric",
                  "note": "Divisor 6000 is common for domestic couriers; confirm your courier's divisor and rounding rule."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/business-days": {
      "get": {
        "summary": "Add business days; use_indonesia_holidays=1 skips 2026 SKB holidays and returns 400 if the range leaves 2026 (no 2027 holiday data is guessed)",
        "parameters": [
          {
            "name": "date",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "YYYY-MM-DD",
            "example": "2026-12-24"
          },
          {
            "name": "days",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "1"
          },
          {
            "name": "use_indonesia_holidays",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "1",
            "example": "1"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "result": "2026-12-28",
                  "weekday": "Monday"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/holidays": {
      "get": {
        "summary": "Indonesia 2026 national holidays + collective leave (SKB 3 Menteri)",
        "parameters": [
          {
            "name": "year",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "2026",
            "example": "2026"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "year": 2026,
                  "source": "SKB 3 Menteri No. 1497/2025, No. 2/2025, No. 5/2025 (17 national + 8 collective leave)",
                  "count": 25,
                  "holidays": [
                    {
                      "date": "2026-01-01",
                      "name": "Tahun Baru Masehi",
                      "type": "national"
                    },
                    {
                      "date": "2026-01-16",
                      "name": "Isra Mikraj Nabi Muhammad SAW",
                      "type": "national"
                    },
                    {
                      "date": "2026-02-16",
                      "name": "Cuti Bersama Tahun Baru Imlek",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-02-17",
                      "name": "Tahun Baru Imlek 2577 Kongzili",
                      "type": "national"
                    },
                    {
                      "date": "2026-03-18",
                      "name": "Cuti Bersama Hari Suci Nyepi",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-03-19",
                      "name": "Hari Suci Nyepi (Tahun Baru Saka 1948)",
                      "type": "national"
                    },
                    {
                      "date": "2026-03-20",
                      "name": "Cuti Bersama Idulfitri 1447 H",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-03-21",
                      "name": "Idulfitri 1447 H",
                      "type": "national"
                    },
                    {
                      "date": "2026-03-22",
                      "name": "Idulfitri 1447 H (hari kedua)",
                      "type": "national"
                    },
                    {
                      "date": "2026-03-23",
                      "name": "Cuti Bersama Idulfitri",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-03-24",
                      "name": "Cuti Bersama Idulfitri",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-04-03",
                      "name": "Wafat Yesus Kristus (Jumat Agung)",
                      "type": "national"
                    },
                    {
                      "date": "2026-04-05",
                      "name": "Kebangkitan Yesus Kristus (Paskah)",
                      "type": "national"
                    },
                    {
                      "date": "2026-05-01",
                      "name": "Hari Buruh Internasional",
                      "type": "national"
                    },
                    {
                      "date": "2026-05-14",
                      "name": "Kenaikan Yesus Kristus",
                      "type": "national"
                    },
                    {
                      "date": "2026-05-15",
                      "name": "Cuti Bersama Kenaikan Yesus Kristus",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-05-27",
                      "name": "Iduladha 1447 H",
                      "type": "national"
                    },
                    {
                      "date": "2026-05-28",
                      "name": "Cuti Bersama Iduladha",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-05-31",
                      "name": "Hari Raya Waisak",
                      "type": "national"
                    },
                    {
                      "date": "2026-06-01",
                      "name": "Hari Lahir Pancasila",
                      "type": "national"
                    },
                    {
                      "date": "2026-06-16",
                      "name": "1 Muharam Tahun Baru Islam 1448 H",
                      "type": "national"
                    },
                    {
                      "date": "2026-08-17",
                      "name": "Proklamasi Kemerdekaan RI",
                      "type": "national"
                    },
                    {
                      "date": "2026-08-25",
                      "name": "Maulid Nabi Muhammad SAW",
                      "type": "national"
                    },
                    {
                      "date": "2026-12-24",
                      "name": "Cuti Bersama Kelahiran Yesus Kristus",
                      "type": "collective_leave"
                    },
                    {
                      "date": "2026-12-25",
                      "name": "Kelahiran Yesus Kristus (Natal)",
                      "type": "national"
                    }
                  ],
                  "note": "Islamic dates subject to government isbat determination."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/subtitle-qa": {
      "post": {
        "summary": "SRT QA: CPS, overlap, duration, length",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "srt": {
                    "type": "string"
                  }
                },
                "required": [
                  "srt"
                ]
              },
              "example": {
                "srt": "1\n00:00:01,000 --> 00:00:03,000\nHalo, selamat datang.\n\n2\n00:00:03,500 --> 00:00:05,500\nTerima kasih sudah menonton.\n"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "cue_count": 2,
                  "issue_count": 0,
                  "issues": [],
                  "cues": [
                    {
                      "index": 1,
                      "start": 1,
                      "end": 3,
                      "duration": 2,
                      "chars": 21,
                      "cps": 10.5,
                      "text": "Halo, selamat datang."
                    },
                    {
                      "index": 2,
                      "start": 3.5,
                      "end": 5.5,
                      "duration": 2,
                      "chars": 28,
                      "cps": 14,
                      "text": "Terima kasih sudah menonton."
                    }
                  ]
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/subtitle-fix": {
      "post": {
        "summary": "SRT auto-fix: extends ends into gaps, wraps lines; cannot fix overlap or reading speed with no gap - see issues_after",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "srt": {
                    "type": "string"
                  },
                  "max_cps": {
                    "type": "number"
                  }
                },
                "required": [
                  "srt"
                ]
              },
              "example": {
                "srt": "1\n00:00:01,000 --> 00:00:03,000\nHalo, selamat datang.\n\n2\n00:00:03,500 --> 00:00:05,500\nTerima kasih sudah menonton.\n",
                "max_cps": 20
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "cue_count": 2,
                  "issues_before": 0,
                  "issues_after": 0,
                  "changes": [],
                  "fixed_srt": "1\n00:00:01,000 --> 00:00:03,000\nHalo, selamat datang.\n\n2\n00:00:03,500 --> 00:00:05,500\nTerima kasih sudah menonton.\n",
                  "note": "Auto-fix extends timings into available gaps and wraps lines; cues still flagged need text shortening by a human."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/slang-check": {
      "post": {
        "summary": "Indonesian netizen slang/register check for subtitles & copy",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "text": {
                    "type": "string"
                  }
                },
                "required": [
                  "text"
                ]
              },
              "example": {
                "text": "gue gak bgt nih, udh capek"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "slang_found": [
                    "anjir",
                    "wkwk",
                    "mantap",
                    "bestie"
                  ],
                  "slang_count": 4,
                  "word_count": 5,
                  "register": "very_casual_netizen",
                  "subtitle_advice": "Keep slang for TikTok/YouTube casual audiences; replace for formal/corporate subtitles.",
                  "note": "Heuristic register check from a curated Indonesian netizen slang list; not a profanity filter."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/barcode": {
      "get": {
        "summary": "EAN-8/UPC-A/EAN-13/GTIN-14 check digit; generate=1 appends check digit",
        "parameters": [
          {
            "name": "code",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "899123456789"
          },
          {
            "name": "generate",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            },
            "description": "1",
            "example": "1"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "code": "8991234567891",
                  "check_digit": 1,
                  "type": "EAN-13"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/slug": {
      "get": {
        "summary": "Slugify + SKU suggestion",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "",
            "example": "Sepatu Lari Pria!"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "slug": "sepatu-lari-pria",
                  "sku_suggestion": "SEPATU_LARI_PRIA"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/v1/automations": {
      "get": {
        "summary": "Ready automation recipes (n8n/Make/Zapier)",
        "parameters": [],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "valid": true,
                  "recipes": [
                    {
                      "name": "Checkout gate (n8n/Make/Zapier)",
                      "trigger": "webhook order created",
                      "call": "POST /v1/checkout",
                      "action": "if ready=false, WhatsApp buyer the issues via whatsapp_link"
                    },
                    {
                      "name": "COD confirmation",
                      "trigger": "new COD order",
                      "call": "GET /v1/whatsapp?template=cod_confirm",
                      "action": "send confirmation link, reduce failed COD deliveries"
                    },
                    {
                      "name": "Invoice terbilang",
                      "trigger": "invoice created",
                      "call": "POST /v1/invoice",
                      "action": "paste formatted total + terbilang into kwitansi/PDF"
                    },
                    {
                      "name": "Subtitle QC gate",
                      "trigger": "SRT uploaded",
                      "call": "POST /v1/subtitle-fix",
                      "action": "auto-fix timing, flag remaining cues for human review"
                    },
                    {
                      "name": "Bulk lead cleanup",
                      "trigger": "CSV import",
                      "call": "POST /v1/batch (100/call)",
                      "action": "normalize phones to E.164 + WhatsApp links before CRM import"
                    },
                    {
                      "name": "Shipping chargeable weight",
                      "trigger": "parcel packed",
                      "call": "POST /v1/shipping-weight",
                      "action": "bill volumetric vs actual correctly"
                    },
                    {
                      "name": "Payment reminder",
                      "trigger": "invoice overdue",
                      "call": "GET /v1/whatsapp?template=payment_reminder",
                      "action": "one-tap WhatsApp reminder link"
                    }
                  ],
                  "note": "All recipes work with plain HTTP nodes; no SDK or auth needed on the origin (marketplaces meter keys)."
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    },
    "/health": {
      "get": {
        "summary": "Health + version",
        "parameters": [],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "example": {
                  "status": "ok",
                  "version": "2.0.0"
                }
              }
            }
          },
          "400": {
            "description": "Invalid input"
          }
        }
      }
    }
  }
};
const CORS = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"content-type,authorization,x-api-key,x-api-market-key"};
export default { async fetch(req) {
  const url = new URL(req.url);
  if (req.method === "OPTIONS") return new Response(null, {status:204, headers:CORS});
  if (url.pathname === "/openapi.json") return Response.json(OPENAPI, {headers:CORS});
  if (url.pathname === "/llms.txt") return new Response(LLMS_TXT, {headers:{...CORS,"content-type":"text/plain; charset=utf-8"}});
  if (url.pathname === "/docs" || url.pathname === "/playground") return new Response(PLAYGROUND_HTML, {headers:{...CORS,"content-type":"text/html; charset=utf-8"}});
  let body = null;
  if (req.method === "POST") { try { body = await req.json(); } catch { body = {}; } }
  const {status, json} = route(req.method, url.pathname, Object.fromEntries(url.searchParams), body);
  return Response.json(json, {status, headers:CORS});
}};
