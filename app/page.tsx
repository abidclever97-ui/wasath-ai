"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AnswerCard from "@/components/AnswerCard";
import { corpus, searchCorpus } from "@/lib/retrieval";

const EXAMPLES = [
  "Apa saja rukun wudu?",
  "Apa yang membatalkan puasa?",
  "Apa saja rukun iman?",
  "Bagaimana cara bertaubat?",
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const [searched, setSearched] = useState(false);

  const results = useMemo(() => (searched ? searchCorpus(asked) : []), [asked, searched]);

  function ask(q: string) {
    const trimmed = q.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setAsked(trimmed);
    setSearched(true);
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-wasath-700">
          Jalan tengah, jawaban bersumber
        </p>
        <h1 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">
          Tanyakan soal belajar Islam, dijawab dari pustaka kurasi.
        </h1>
        <p className="mt-2 leading-relaxed text-stone-600">
          Wasath AI mencari jawaban di pustaka terkurasi — fiqih Syafi&rsquo;i,
          aqidah Asy&rsquo;ari, tasawwuf Ghazali — dan selalu menunjukkan
          sumbernya. Materi edukasi, bukan fatwa.
        </p>
      </section>

      <section aria-label="Tanya jawab">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(query);
          }}
          className="flex flex-col gap-2 sm:flex-row"
        >
          <label htmlFor="pertanyaan" className="sr-only">
            Pertanyaan Anda
          </label>
          <input
            id="pertanyaan"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Contoh: apa saja rukun wudu?"
            className="w-full flex-1 rounded-lg border border-stone-300 bg-white px-4 py-3 text-base outline-none focus:border-wasath-600 focus:ring-2 focus:ring-wasath-100"
          />
          <button
            type="submit"
            className="rounded-lg bg-wasath-700 px-5 py-3 font-semibold text-white hover:bg-wasath-800"
          >
            Tanya
          </button>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => ask(ex)}
              className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:border-wasath-600 hover:text-wasath-700"
            >
              {ex}
            </button>
          ))}
        </div>
      </section>

      {searched && (
        <section aria-live="polite" className="space-y-4">
          {results.length > 0 ? (
            <>
              <p className="text-sm text-stone-600">
                Menampilkan {results.length} jawaban yang paling cocok untuk &ldquo;
                {asked}&rdquo;.
              </p>
              {results.map((r) => (
                <AnswerCard key={r.entry.id} result={r} />
              ))}
              <p className="rounded-lg bg-stone-100 px-3 py-2 text-sm text-stone-600">
                Merasa jawaban kurang cocok?{" "}
                <a
                  href="mailto:halo@wasath.web.id?subject=Pertanyaan%20untuk%20Wasath%20AI"
                  className="font-medium text-wasath-700 underline"
                >
                  Tanyakan langsung ke manusia lewat email
                </a>
                .
              </p>
            </>
          ) : (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
              <h2 className="font-bold text-amber-900">
                Tidak ditemukan di pustaka kurasi
              </h2>
              <p className="mt-1 leading-relaxed text-amber-900">
                Kami tidak menemukan sumber yang cocok untuk &ldquo;{asked}&rdquo;
                di pustaka kurasi (12 topik). Wasath AI tidak mengarang jawaban —
                silakan rujuk kepada ulama, atau{" "}
                <a
                  href="mailto:halo@wasath.web.id?subject=Pertanyaan%20untuk%20Wasath%20AI"
                  className="font-medium underline"
                >
                  kirim pertanyaan Anda lewat email
                </a>{" "}
                agar dijawab manusia.
              </p>
            </div>
          )}
        </section>
      )}

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold">Pustaka kurasi</h2>
          <Link href="/pustaka" className="text-sm font-medium text-wasath-700 underline">
            Lihat semua
          </Link>
        </div>
        <p className="mt-1 text-sm text-stone-600">
          {corpus.length} topik dalam 5 kategori: Thaharah, Shalat, Puasa, Aqidah,
          Tasawwuf.
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {corpus.slice(0, 6).map((e) => (
            <li key={e.id} className="rounded-lg border border-stone-200 bg-white px-3 py-2.5">
              <span className="text-xs font-semibold text-wasath-700">{e.kategori}</span>
              <p className="text-sm font-medium text-stone-900">{e.topik}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl bg-wasath-800 p-4 text-white sm:p-5">
        <h2 className="text-lg font-bold">Uji pemahaman Anda</h2>
        <p className="mt-1 text-sm leading-relaxed text-wasath-50">
          10 soal pilihan ganda dari pustaka yang sama, lengkap dengan pembahasan
          per soal.
        </p>
        <Link
          href="/kuis"
          className="mt-3 inline-block rounded-lg bg-white px-4 py-2 text-sm font-semibold text-wasath-800"
        >
          Mulai kuis
        </Link>
      </section>
    </div>
  );
}
