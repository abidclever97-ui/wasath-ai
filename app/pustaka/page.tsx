"use client";

import { useState } from "react";
import { CATEGORIES, entriesByCategory } from "@/lib/retrieval";

const FILTERS = ["Semua", ...CATEGORIES] as const;

export default function PustakaPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Semua");
  const [openId, setOpenId] = useState<string | null>(null);
  const entries = entriesByCategory(filter);

  return (
    <div className="space-y-5">
      <section>
        <h1 className="text-2xl font-bold">Pustaka</h1>
        <p className="mt-1 leading-relaxed text-stone-600">
          Seluruh jawaban Wasath AI berasal dari {entries.length} topik di bawah
          ini. Setiap entri mencantumkan kitab dan babnya — tanpa nomor halaman
          atau kutipan yang tidak terverifikasi.
        </p>
      </section>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={
              filter === f
                ? "rounded-full bg-wasath-700 px-3 py-1.5 text-sm font-semibold text-white"
                : "rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:border-wasath-600"
            }
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {entries.map((e) => {
          const open = openId === e.id;
          return (
            <li key={e.id} className="rounded-xl border border-stone-200 bg-white">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : e.id)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span>
                  <span className="block text-xs font-semibold text-wasath-700">
                    {e.kategori}
                  </span>
                  <span className="block font-semibold text-stone-900">{e.topik}</span>
                </span>
                <span className="text-stone-400" aria-hidden="true">
                  {open ? "−" : "+"}
                </span>
              </button>
              {open && (
                <div className="border-t border-stone-100 px-4 py-3">
                  <p className="leading-relaxed text-stone-700">{e.jawaban}</p>
                  {e.khilaf && (
                    <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">
                      <span className="font-semibold">Catatan khilaf: </span>
                      {e.khilaf}
                    </p>
                  )}
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Sumber
                  </p>
                  <ul className="mt-1 space-y-1">
                    {e.sumber.map((s) => (
                      <li key={`${s.kitab}-${s.bab}`} className="text-sm text-stone-700">
                        {s.kitab} — {s.bab}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-stone-500">
                    Pertanyaan terkait: {e.pertanyaan.join(" · ")}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
