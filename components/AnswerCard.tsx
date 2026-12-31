import type { SearchResult } from "@/lib/types";

const CONFIDENCE_LABEL: Record<SearchResult["confidence"], string> = {
  tinggi: "Keyakinan tinggi",
  sedang: "Keyakinan sedang",
  rendah: "Keyakinan rendah",
};

export default function AnswerCard({ result }: { result: SearchResult }) {
  const { entry, confidence } = result;
  return (
    <article className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-wasath-100 px-2.5 py-0.5 text-xs font-semibold text-wasath-800">
          {entry.kategori}
        </span>
        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
          {CONFIDENCE_LABEL[confidence]}
        </span>
      </div>
      <h2 className="mt-3 text-lg font-bold text-stone-900">{entry.topik}</h2>
      <p className="mt-2 leading-relaxed text-stone-700">{entry.jawaban}</p>
      {entry.khilaf && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">
          <span className="font-semibold">Catatan khilaf: </span>
          {entry.khilaf}
        </p>
      )}
      <div className="mt-3 border-t border-stone-100 pt-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
          Sumber
        </p>
        <ul className="mt-1 space-y-1">
          {entry.sumber.map((s) => (
            <li key={`${s.kitab}-${s.bab}`} className="text-sm text-stone-700">
              {s.kitab} — {s.bab}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
