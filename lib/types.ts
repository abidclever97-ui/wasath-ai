export type Kategori = "Thaharah" | "Shalat" | "Puasa" | "Aqidah" | "Tasawwuf";

export interface Sumber {
  kitab: string;
  bab: string;
}

export interface CorpusEntry {
  id: string;
  topik: string;
  kategori: Kategori;
  keywords: string[];
  pertanyaan: string[];
  jawaban: string;
  sumber: Sumber[];
  khilaf: string | null;
}

export interface CorpusFile {
  version: number;
  disclaimer: string;
  entries: CorpusEntry[];
}

export interface QuizQuestion {
  id: string;
  corpusId: string;
  pertanyaan: string;
  options: string[];
  kunci: number;
  pembahasan: string;
}

export interface QuizFile {
  version: number;
  questions: QuizQuestion[];
}

export type Confidence = "tinggi" | "sedang" | "rendah";

export interface SearchResult {
  entry: CorpusEntry;
  score: number;
  confidence: Confidence;
  matchedKeywords: string[];
}
