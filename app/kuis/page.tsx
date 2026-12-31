"use client";

import { useState } from "react";
import Link from "next/link";
import { quizQuestions } from "@/lib/retrieval";

const LETTERS = ["A", "B", "C", "D"];

export default function KuisPage() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [finished, setFinished] = useState(false);

  const total = quizQuestions.length;
  const question = quizQuestions[index];
  const score = answers.filter((a, i) => a === quizQuestions[i].kunci).length;

  function start() {
    setStarted(true);
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  }

  function choose(i: number) {
    if (selected !== null) return;
    setSelected(i);
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = i;
      return next;
    });
  }

  function next() {
    if (index + 1 >= total) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  }

  if (!started) {
    return (
      <div className="space-y-5">
        <h1 className="text-2xl font-bold">Kuis Belajar</h1>
        <p className="leading-relaxed text-stone-600">
          {total} soal pilihan ganda dari pustaka kurasi — Thaharah, Shalat, Puasa,
          Aqidah, dan Tasawwuf. Setiap soal dilengkapi pembahasan. Nilai lulus: 7
          dari {total}.
        </p>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <p className="text-sm text-stone-700">
            <span className="font-semibold">Cara main:</span> pilih satu jawaban,
            baca pembahasannya, lalu lanjut ke soal berikutnya. Skor akhir
            ditampilkan di akhir kuis.
          </p>
        </div>
        <button
          type="button"
          onClick={start}
          className="rounded-lg bg-wasath-700 px-5 py-3 font-semibold text-white hover:bg-wasath-800"
        >
          Mulai kuis
        </button>
      </div>
    );
  }

  if (finished) {
    const passed = score >= 7;
    return (
      <div className="space-y-5">
        <h1 className="text-2xl font-bold">Hasil Kuis</h1>
        <div className="rounded-xl border border-stone-200 bg-white p-5 text-center">
          <p className="text-4xl font-bold text-wasath-800">
            {score} / {total}
          </p>
          <p className="mt-2 font-semibold text-stone-800">
            {passed
              ? "Lulus — pemahaman Anda sudah baik. Terus belajar!"
              : "Belum lulus — coba lagi setelah membaca pustaka."}
          </p>
        </div>
        <div className="space-y-3">
          {quizQuestions.map((q, i) => {
            const correct = answers[i] === q.kunci;
            return (
              <article
                key={q.id}
                className="rounded-xl border border-stone-200 bg-white p-4"
              >
                <p className="text-sm font-semibold">
                  Soal {i + 1} — {correct ? "Benar" : "Salah"}
                </p>
                <p className="mt-1 font-medium text-stone-900">{q.pertanyaan}</p>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  Jawaban benar: {LETTERS[q.kunci]}. {q.options[q.kunci]}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  {q.pembahasan}
                </p>
              </article>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={start}
            className="rounded-lg bg-wasath-700 px-5 py-3 font-semibold text-white hover:bg-wasath-800"
          >
            Ulangi kuis
          </button>
          <Link
            href="/pustaka"
            className="rounded-lg border border-stone-300 bg-white px-5 py-3 font-semibold text-stone-700 hover:border-wasath-600"
          >
            Baca pustaka
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Kuis Belajar</h1>
        <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold text-stone-700">
          Soal {index + 1} / {total}
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-stone-200"
        role="progressbar"
        aria-valuenow={index + 1}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-full bg-wasath-600"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>
      <h2 className="text-lg font-semibold leading-relaxed">{question.pertanyaan}</h2>
      <ul className="space-y-2">
        {question.options.map((opt, i) => {
          const isKey = i === question.kunci;
          const isSelected = i === selected;
          let cls =
            "w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-left text-stone-800 hover:border-wasath-600";
          if (selected !== null) {
            if (isKey) cls = "w-full rounded-lg border border-wasath-600 bg-wasath-50 px-4 py-3 text-left font-medium text-wasath-900";
            else if (isSelected) cls = "w-full rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-left text-red-900";
            else cls = "w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-left text-stone-500";
          }
          return (
            <li key={opt}>
              <button type="button" onClick={() => choose(i)} disabled={selected !== null} className={cls}>
                <span className="font-semibold">{LETTERS[i]}. </span>
                {opt}
              </button>
            </li>
          );
        })}
      </ul>
      {selected !== null && (
        <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4">
          <p className="font-semibold">
            {selected === question.kunci ? "Benar!" : "Belum tepat."}
          </p>
          <p className="text-sm leading-relaxed text-stone-700">{question.pembahasan}</p>
          <button
            type="button"
            onClick={next}
            className="rounded-lg bg-wasath-700 px-5 py-2.5 font-semibold text-white hover:bg-wasath-800"
          >
            {index + 1 >= total ? "Lihat hasil" : "Soal berikutnya"}
          </button>
        </div>
      )}
    </div>
  );
}
