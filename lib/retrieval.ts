import corpusFile from "@/data/corpus.json";
import quizFile from "@/data/quiz.json";
import type { Confidence, CorpusEntry, QuizQuestion, SearchResult } from "./types";

export const corpus: CorpusEntry[] = corpusFile.entries as CorpusEntry[];
export const corpusDisclaimer: string = corpusFile.disclaimer;
export const quizQuestions: QuizQuestion[] = quizFile.questions as QuizQuestion[];

export const CATEGORIES = ["Thaharah", "Shalat", "Puasa", "Aqidah", "Tasawwuf"] as const;

const STOPWORDS = new Set([
  "apa",
  "apakah",
  "bagaimana",
  "mengapa",
  "kenapa",
  "yang",
  "di",
  "ke",
  "dari",
  "dan",
  "atau",
  "adalah",
  "itu",
  "ini",
  "saya",
  "aku",
  "kamu",
  "anda",
  "tolong",
  "mohon",
  "saja",
  "jika",
  "kalau",
  "dalam",
  "dengan",
  "untuk",
  "pada",
  "tentang",
  "apakah",
  "berapa",
  "siapa",
  "kapan",
  "dimana",
  "mana",
  "boleh",
  "bisa",
  "tidak",
  "kah",
  "nya",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

function confidenceFor(score: number): Confidence {
  if (score >= 10) return "tinggi";
  if (score >= 7) return "sedang";
  return "rendah";
}

/**
 * Pencocokan kata kunci atas korpus lokal (bukan model AI / vector DB).
 * Skor per token: keyword cocok persis +3; keyword terkandung dalam token
 * (mis. "bertaubat" mengandung "taubat") +3; token hanya sebagian dari
 * keyword multi-kata (mis. "hari" dari "hari akhir") +1 (lemah, bukan
 * bukti kecocokan); cocok di topik/pertanyaan +2; cocok di jawaban +1.
 * Entri hanya lolos bila skor >= 7 DAN ada minimal satu kecocokan keyword
 * yang kuat — ini yang membuat fallback jujur bekerja: pertanyaan di luar
 * pustaka (mis. "makan daging buaya" yang hanya cocok kata "makan") tidak
 * dijawab, melainkan menampilkan "tidak ditemukan di pustaka kurasi".
 */
export function searchCorpus(query: string): SearchResult[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const results: SearchResult[] = [];

  for (const entry of corpus) {
    let score = 0;
    let hasKeywordMatch = false;
    const matched: string[] = [];
    const topikLower = entry.topik.toLowerCase();
    const jawabanLower = entry.jawaban.toLowerCase();
    const pertanyaanLower = entry.pertanyaan.join(" ").toLowerCase();

    for (const token of tokens) {
      let tokenScore = 0;
      for (const k of entry.keywords) {
        const kl = k.toLowerCase();
        if (token === kl || token.includes(kl)) {
          tokenScore = Math.max(tokenScore, 3);
          hasKeywordMatch = true;
          matched.push(token);
        } else if (kl.includes(token)) {
          tokenScore = Math.max(tokenScore, 1);
        }
      }
      if (topikLower.includes(token)) tokenScore += 2;
      if (pertanyaanLower.includes(token)) tokenScore += 2;
      if (jawabanLower.includes(token)) tokenScore += 1;
      score += tokenScore;
    }

    if (score >= 7 && hasKeywordMatch) {
      results.push({
        entry,
        score,
        confidence: confidenceFor(score),
        matchedKeywords: [...new Set(matched)],
      });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 3);
}

export function entriesByCategory(kategori: string): CorpusEntry[] {
  if (kategori === "Semua") return corpus;
  return corpus.filter((e) => e.kategori === kategori);
}
