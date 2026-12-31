# Contributing to Wasath AI

Terima kasih sudah mau berkontribusi. Wasath AI adalah asisten pembelajaran
Islam berbahasa Indonesia yang menjawab hanya dari pustaka kurasi bersumber.

## Content rules (binding)

1. **Materi edukasi, bukan fatwa.** Every answer view carries that label, and
   personal cases are referred to scholars.
2. **Every answer is sourced.** Corpus entries must include `sumber`
   (kitab + bab). No matching source means an honest "not found" fallback —
   never invent an answer.
3. **Do not invent details.** No hadith numbers, page numbers, juz numbers,
   or Arabic quotations that are not verified. Cite sources generally, e.g.
   "Matan Abi Syuja', Bab Thaharah".
4. **Khilaf is presented as khilaf.** Where scholars differ, record it in the
   `khilaf` field; do not present one opinion as the only one.
5. **No feature claims that do not exist.** Describe retrieval and models as
   they actually run.

## Code

- Mobile-first, Bahasa Indonesia UI, no emoji as icons.
- The app must build and run without environment variables or API keys.
- Before opening a pull request:

```bash
npm run validate-corpus
npm run typecheck
npm run build
```

`validate-corpus` must pass after any change to `data/*.json`.
