# Wasath AI

**Jalan tengah, jawaban bersumber.** — *The middle path, sourced answers.*

Wasath AI is an Indonesian-language Islamic learning assistant. It answers
questions only from a curated library of classical sources (Shafi'i fiqh,
Ash'ari creed, Ghazali tasawwuf), always shows the book and chapter behind
each answer, presents scholarly disagreement (*khilaf*) as disagreement, and
honestly says "not found in the curated library — please ask a scholar" when
no source matches. It never invents an answer.

Wasath AI adalah asisten pembelajaran Islam berbahasa Indonesia: tanya-jawab
dari pustaka kurasi, kuis belajar, dan eskalasi ke manusia.

> **Materi edukasi, bukan fatwa.** Aplikasi ini hanya menjawab dari pustaka
> kurasi yang ada di `data/corpus.json`. Jika tidak ada sumber yang cocok, ia
> berkata jujur "tidak ditemukan" dan mengarahkan pengguna kepada ulama.
> Untuk kasus pribadi, rujuk kepada ulama — bukan kepada aplikasi.

## What it does

- **Tanya-jawab** (`/`) — ask in Indonesian; keyword retrieval over the local
  corpus returns an answer with its source (kitab + bab), a confidence level,
  and a khilaf note where scholars differ. No matching source means an honest
  fallback, never a fabricated answer.
- **Pustaka** (`/pustaka`) — browse the curated library: 12 topics across
  5 categories (Thaharah, Shalat, Puasa, Aqidah, Tasawwuf).
- **Kuis** (`/kuis`) — a 10-question study quiz built from the same corpus,
  with explanations and a 7/10 pass mark.
- **Eskalasi manusia** — email escalation to a human at
  `halo@wasath.web.id` from the home page, empty-result page, and footer.

Current MVP: Next.js 14 (App Router) + TypeScript + Tailwind CSS. No server,
no database, no login, no API key — retrieval is keyword matching over the
local corpus, and the whole app builds and runs without any environment
variables.

## Run locally

```bash
npm install
npm run dev
```

Verify before contributing:

```bash
npm run validate-corpus
npm run typecheck
npm run build
```

## Roadmap

- Expand the curated corpus with fully sourced entries.
- Retrieval-augmented generation over the curated library with open-weight
  models, keeping citations and the honest fallback.
- Photo-of-a-kitab-page questions (vision model) with sourced answers.
- A hosted service at [wasath.web.id](https://wasath.web.id) with the full
  curated corpus and premium features.

## Open core

The code in this repository is open source under the MIT license. The hosted
Wasath AI service, its full curated corpus, and premium features are separate
and may be offered as a paid service. The sample corpus in `data/` is
included so the app runs out of the box.

The name "Wasath AI", its logo, and the wasath.web.id domain are not covered
by the MIT license: forks and deployments must not present themselves as the
official Wasath AI service.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Content contributions must cite a
real source (kitab + bab); invented references are not accepted.

## License

[MIT](LICENSE)
