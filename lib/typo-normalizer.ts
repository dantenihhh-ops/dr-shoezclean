export interface NormalizationResult {
  original: string;
  normalized: string;
  corrections: Array<{ from: string; to: string }>;
  detectedTopics: string[];
}

// Kamus singkatan chat WA/IG Indonesia + istilah lokal Makassar/Gowa
const SLANG_DICTIONARY: Record<string, string> = {
  // Tanya & Harga
  brp: "berapa",
  brpa: "berapa",
  brph: "berapa",
  brpkh: "berapa",
  hrg: "harga",
  hrga: "harga",
  hrgnya: "harga",
  hargax: "harga",
  byr: "bayar",
  byrny: "bayarnya",
  tarifx: "tarif",
  pl: "pricelist",
  priclist: "pricelist",
  prislist: "pricelist",
  katalogx: "katalog",

  // Singkatan Layanan dr.shoezclean
  dc: "deep clean",
  fc: "fast clean",
  uy: "unyellowing",
  rp: "repaint",
  dpe: "deep",
  dep: "deep",
  dip: "deep",
  cln: "clean",
  clen: "clean",
  exp: "express",
  expes: "express",
  exps: "express",
  ekspres: "express",
  exspres: "express",
  kilat: "express",
  sehari: "1 hari",
  reg: "regular",
  reguler: "regular",
  rglr: "regular",
  reglu: "reglue",
  rglue: "reglue",

  // Lokasi & Waktu
  dmn: "dimana",
  dmna: "dimana",
  dimn: "dimana",
  almt: "alamat",
  almat: "alamat",
  lksi: "lokasi",
  lok: "lokasi",
  loksi: "lokasi",
  jln: "jalan",
  jl: "jalan",
  tmpt: "tempat",
  tmpat: "tempat",
  bka: "buka",
  bukaq: "buka",
  ttp: "tutup",
  tpt: "tutup",
  mlm: "malam",
  pgi: "pagi",
  bsk: "besok",
  bsok: "besok",
  skrg: "sekarang",
  skg: "sekarang",
  jm: "jam",
  lm: "lama",
  lma: "lama",
  est: "estimasi",
  estmasi: "estimasi",

  // Kondisi & Bahan Sepatu
  spt: "sepatu",
  sptu: "sepatu",
  spatu: "sepatu",
  septu: "sepatu",
  kng: "kuning",
  knig: "kuning",
  ksm: "kusam",
  kusamx: "kusam",
  pth: "putih",
  puth: "putih",
  ktr: "kotor",
  lmpr: "lumpur",
  jbol: "jebol",
  jebolx: "jebol",
  lpas: "lepas",
  lps: "lepas",
  jht: "jahit",
  sued: "suede",
  swede: "suede",
  klt: "kulit",
  cnvs: "canvas",
  kanvs: "canvas",
  msh: "masih", // context handled carefully; also mesh
  midsol: "midsole",
  cekerbod: "checkerboard",
  catur: "checkerboard",

  // Kata Hubung & Sapaan Makassar / Indonesia
  bs: "bisa",
  bsa: "bisa",
  bisaq: "bisa",
  yg: "yang",
  utk: "untuk",
  untk: "untuk",
  dgn: "dengan",
  dg: "dengan",
  krn: "karena",
  sy: "saya",
  syh: "saya",
  ak: "aku",
  km: "kamu",
  klo: "kalau",
  kl: "kalau",
  klu: "kalau",
  gk: "tidak",
  gak: "tidak",
  ga: "tidak",
  ngk: "tidak",
  tdk: "tidak",
  jg: "juga",
  jga: "juga",
  sdh: "sudah",
  udh: "sudah",
  blm: "belum",
  min: "admin",
  mimin: "admin",
  bg: "bang",
  ces: "kak",
  ki: "kak",
  ta: "kita",
  ji: "saja",
  mi: "",
  mo: "mau",
  mauq: "mau",
  wa: "whatsapp",
  ig: "instagram",
};

// Kosakata domain inti untuk fuzzy matching (Levenshtein)
const DOMAIN_LEXICON = [
  "pricelist",
  "deep",
  "fast",
  "clean",
  "express",
  "regular",
  "unyellowing",
  "repaint",
  "repair",
  "silver",
  "gold",
  "platinum",
  "white",
  "shoes",
  "midsole",
  "canvas",
  "mesh",
  "checkerboard",
  "suede",
  "leather",
  "reglue",
  "jahit",
  "sepatu",
  "harga",
  "berapa",
  "alamat",
  "lokasi",
  "dimana",
  "yusuf",
  "bauty",
  "gowa",
  "maps",
  "buka",
  "tutup",
  "operasional",
  "kuning",
  "kusam",
  "putih",
  "bersih",
  "kotor",
  "luntur",
  "pudar",
  "jebol",
  "rusak",
  "estimasi",
  "qris",
  "bayar",
  "whatsapp",
  "katalog",
];

function squashRepeats(token: string): string {
  // Kurangi huruf berulang ekstrem: "brpaaa" -> "brpa", "kuniiing" -> "kuning"
  return token.replace(/(.)\1{2,}/g, "$1");
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

function fuzzyMatchLexicon(token: string): string | null {
  if (token.length < 4 || /^\d+$/.test(token)) return null;
  if (DOMAIN_LEXICON.includes(token)) return token;

  // Batas jarak edit ketat agar tidak salah ubah kata Indonesia normal
  const maxDist = token.length <= 5 ? 1 : 2;
  let bestWord: string | null = null;
  let bestDist = maxDist + 1;

  for (const candidate of DOMAIN_LEXICON) {
    if (Math.abs(candidate.length - token.length) > maxDist) continue;
    // Utamakan kecocokan huruf pertama untuk kata pendek
    if (token.length <= 5 && candidate[0] !== token[0]) continue;
    const d = levenshtein(token, candidate);
    if (d < bestDist) {
      bestDist = d;
      bestWord = candidate;
    }
  }

  return bestDist <= maxDist ? bestWord : null;
}

export function normalizeCustomerQuery(rawInput: string): NormalizationResult {
  const rawTokens = rawInput
    .toLowerCase()
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

  const corrections: Array<{ from: string; to: string }> = [];
  const normalizedTokens: string[] = [];

  for (const rawTok of rawTokens) {
    const squashed = squashRepeats(rawTok);

    // 1. Cek kamus singkatan / slang lokal
    if (squashed in SLANG_DICTIONARY) {
      const mapped = SLANG_DICTIONARY[squashed];
      if (mapped) {
        if (mapped !== rawTok) {
          corrections.push({ from: rawTok, to: mapped });
        }
        normalizedTokens.push(mapped);
      }
      continue;
    }

    // 2. Cek fuzzy typo terhadap domain lexicon
    const fuzzy = fuzzyMatchLexicon(squashed);
    if (fuzzy && fuzzy !== rawTok) {
      corrections.push({ from: rawTok, to: fuzzy });
      normalizedTokens.push(fuzzy);
      continue;
    }

    normalizedTokens.push(squashed);
  }

  // Context fix: "msh" dekat kata "canvas" atau "repaint" berarti "mesh", selain itu "masih"
  const joinedRaw = normalizedTokens.join(" ");
  let normalized = joinedRaw;
  if (
    joinedRaw.includes("masih") &&
    (joinedRaw.includes("canvas") || joinedRaw.includes("repaint"))
  ) {
    normalized = joinedRaw.replace(/\bmasih\b/g, "mesh");
  }

  // Deteksi topik untuk membantu tool routing
  const detectedTopics: string[] = [];
  if (/(pricelist|harga|tarif|biaya|berapa|katalog)/.test(normalized)) {
    detectedTopics.push("pricing");
  }
  if (/(deep clean|fast clean|unyellowing|repaint|repair|express|silver|gold|platinum|white)/.test(normalized)) {
    detectedTopics.push("service_specific");
  }
  if (/(kuning|kusam|kotor|lumpur|pudar|luntur|jebol|lepas|jahit|suede|kulit|canvas|lem)/.test(normalized)) {
    detectedTopics.push("diagnosis");
  }
  if (/(dimana|lokasi|alamat|maps|rute|buka|tutup|jam|operasional|bayar|qris|whatsapp)/.test(normalized)) {
    detectedTopics.push("workshop_info");
  }

  return {
    original: rawInput,
    normalized,
    corrections,
    detectedTopics,
  };
}
