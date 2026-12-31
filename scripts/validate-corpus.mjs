// Validasi korpus Wasath AI.
// Dipakai oleh hook .kiro/hooks/validate-corpus.json (PostFileSave pada data/*.json)
// dan oleh `npm run validate-corpus`.
// Aturan: JSON valid, 12 entri, id unik, kategori dikenal, setiap entri punya
// sumber (kitab + bab), dan tidak ada detail palsu (nomor hadits / halaman).
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CATEGORIES = new Set(["Thaharah", "Shalat", "Puasa", "Aqidah", "Tasawwuf"]);
const FORBIDDEN = [/\bHR\./i, /hadits\s+no\.?/i, /halaman\s+\d+/i, /\bhlm\.?\s*\d+/i, /juz\s+\d+/i];

const failures = [];
const fail = (msg) => failures.push(msg);

function loadJson(rel) {
  try {
    return JSON.parse(readFileSync(join(root, rel), "utf8"));
  } catch (err) {
    fail(`${rel}: JSON tidak valid (${err.message})`);
    return null;
  }
}

const corpus = loadJson("data/corpus.json");
const quiz = loadJson("data/quiz.json");

if (corpus) {
  if (!Array.isArray(corpus.entries)) fail("corpus.json: field entries harus array");
  else {
    if (corpus.entries.length !== 12) {
      fail(`corpus.json: harus 12 entri, ditemukan ${corpus.entries.length}`);
    }
    const ids = new Set();
    for (const e of corpus.entries) {
      if (!e.id) fail("corpus.json: entri tanpa id");
      if (ids.has(e.id)) fail(`corpus.json: id duplikat ${e.id}`);
      ids.add(e.id);
      if (!e.topik) fail(`corpus.json (${e.id}): topik kosong`);
      if (!CATEGORIES.has(e.kategori)) fail(`corpus.json (${e.id}): kategori tidak dikenal: ${e.kategori}`);
      if (!Array.isArray(e.keywords) || e.keywords.length === 0) fail(`corpus.json (${e.id}): keywords kosong`);
      if (!Array.isArray(e.pertanyaan) || e.pertanyaan.length === 0) fail(`corpus.json (${e.id}): pertanyaan kosong`);
      if (typeof e.jawaban !== "string" || e.jawaban.length < 80) fail(`corpus.json (${e.id}): jawaban terlalu pendek/kosong`);
      if (!Array.isArray(e.sumber) || e.sumber.length === 0) fail(`corpus.json (${e.id}): sumber kosong — setiap entri wajib punya sumber`);
      for (const s of e.sumber ?? []) {
        if (!s.kitab || !s.bab) fail(`corpus.json (${e.id}): sumber wajib berisi kitab dan bab`);
      }
      const text = JSON.stringify(e);
      for (const pattern of FORBIDDEN) {
        if (pattern.test(text)) fail(`corpus.json (${e.id}): mengandung detail yang tidak terverifikasi (${pattern})`);
      }
    }
  }
}

if (quiz) {
  if (!Array.isArray(quiz.questions)) fail("quiz.json: field questions harus array");
  else {
    if (quiz.questions.length !== 10) {
      fail(`quiz.json: harus 10 soal, ditemukan ${quiz.questions.length}`);
    }
    const corpusIds = new Set((corpus?.entries ?? []).map((e) => e.id));
    const keys = [];
    for (const q of quiz.questions) {
      if (!q.id) fail("quiz.json: soal tanpa id");
      if (!corpusIds.has(q.corpusId)) fail(`quiz.json (${q.id}): corpusId tidak ada di korpus: ${q.corpusId}`);
      if (!Array.isArray(q.options) || q.options.length !== 4) fail(`quiz.json (${q.id}): opsi harus tepat 4`);
      if (typeof q.kunci !== "number" || q.kunci < 0 || q.kunci > 3) fail(`quiz.json (${q.id}): kunci harus 0..3`);
      keys.push(q.kunci);
      if (typeof q.pembahasan !== "string" || q.pembahasan.length < 20) fail(`quiz.json (${q.id}): pembahasan terlalu pendek/kosong`);
      const text = JSON.stringify(q);
      for (const pattern of FORBIDDEN) {
        if (pattern.test(text)) fail(`quiz.json (${q.id}): mengandung detail yang tidak terverifikasi (${pattern})`);
      }
    }
    // Kunci jawaban harus bervariasi (tidak semua di satu huruf).
    const distinct = new Set(keys).size;
    if (distinct < 3) fail(`quiz.json: kunci jawaban hanya memakai ${distinct} posisi berbeda — variasikan A–D`);
  }
}

if (failures.length > 0) {
  console.error("Validasi korpus GAGAL:");
  for (const f of failures) console.error(` - ${f}`);
  process.exit(1);
}

console.log("Validasi korpus OK: 12 entri korpus + 10 soal kuis, semua bersumber, tanpa detail palsu.");
