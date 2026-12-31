# AGENTS.md — Wasath AI

Instruksi kerja untuk agen yang mengerjakan repo ini. Baca sebelum mengubah apa pun.

## Produk

Wasath AI = asisten pembelajaran Islam berbahasa Indonesia. MVP ini: tanya-jawab
dari korpus lokal (`data/corpus.json`), pustaka yang bisa dijelajahi, kuis 10 soal,
dan eskalasi email ke manusia. Tanpa server, tanpa database, tanpa login, tanpa
API key. Stack: Next.js 14 App Router + TypeScript + Tailwind CSS.

## Pagar konten (mengikat, tidak boleh dilanggar)

1. **Materi edukasi, bukan fatwa.** Setiap tampilan jawaban harus membawa label
   itu, dan footer harus membawa disclaimer rujuk ke ulama.
2. **Setiap jawaban bersumber.** Entri korpus wajib punya `sumber` (kitab + bab).
   Tanpa sumber yang cocok, aplikasi menampilkan fallback jujur — jangan pernah
   mengarang jawaban.
3. **Jangan mengarang detail.** Dilarang menulis nomor hadits, nomor halaman,
   nomor juz, atau kutipan Arab yang tidak terverifikasi. Sumber ditulis umum,
   mis. "Matan Abi Syuja', Bab Thaharah".
4. **Khilaf disajikan sebagai khilaf.** Bila ada perbedaan pendapat, tulis di
   field `khilaf`, jangan menyajikan satu pendapat sebagai satu-satunya.
5. **Kasus pribadi dirujuk ke ulama.** Jangan menjawab kasus pribadi seolah fatwa.
6. **Proyek ini berdiri sendiri dan self-funded.** Jangan mengaitkannya dengan
   lembaga mana pun, dan jangan menambahkan klaim verifikasi/tashih yang tidak ada.
7. **Jangan klaim fitur yang tidak ada.** Retrieval MVP ini adalah pencocokan
   kata kunci atas korpus lokal. Jangan tulis "vector DB live" atau
   "AI generatif" sebagai fitur yang berjalan sebelum benar-benar berjalan.

## Aturan teknis

- Mobile-first, Bahasa Indonesia, tanpa emoji sebagai ikon.
- Semua halaman harus bisa dirender dan di-build tanpa env var, tanpa API key.
- `npm run build` harus lolos sebelum perubahan dianggap selesai.
- `npm run validate-corpus` harus lolos setelah mengubah `data/*.json`.
- Jangan menambah dependensi berbayar atau yang butuh API key.
- Jangan pernah commit kredensial, token, atau berkas `.env*`.
