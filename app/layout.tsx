import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  description:
    "Wasath AI — asisten pembelajaran Islam berbahasa Indonesia. Jawaban bersumber dari pustaka kurasi, materi edukasi bukan fatwa.",
  title: "Wasath AI — Jalan tengah, jawaban bersumber",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold text-wasath-800">
              Wasath AI
            </Link>
            <nav className="flex gap-4 text-sm font-medium">
              <Link href="/" className="text-stone-700 hover:text-wasath-700">
                Tanya
              </Link>
              <Link href="/pustaka" className="text-stone-700 hover:text-wasath-700">
                Pustaka
              </Link>
              <Link href="/kuis" className="text-stone-700 hover:text-wasath-700">
                Kuis
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto min-h-[70vh] max-w-3xl px-4 py-6">{children}</main>
        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto max-w-3xl px-4 py-6 text-sm text-stone-600">
            <p className="font-semibold text-stone-800">Materi edukasi, bukan fatwa.</p>
            <p className="mt-1">
              Wasath AI menjawab hanya dari pustaka kurasi yang ada di aplikasi ini.
              Untuk kasus pribadi, rujuk kepada ulama. Butuh jawaban manusia?{" "}
              <a
                href="mailto:halo@wasath.web.id?subject=Pertanyaan%20untuk%20Wasath%20AI"
                className="font-medium text-wasath-700 underline"
              >
                Tulis ke halo@wasath.web.id
              </a>
              .
            </p>
            <p className="mt-2 text-xs text-stone-500">
              Wasath AI adalah proyek open source (lisensi MIT). Retrieval berjalan
              sepenuhnya di sisi klien atas korpus lokal — tanpa server, tanpa
              database, tanpa API key.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
