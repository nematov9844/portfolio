# Lynx — portfolio

Ro‘zimuhammad Ne‘matov (Lynx) — frontend dasturchi, Toshkent. Shaxsiy portfolio sayti: ishlar, video montaj (asl kadr va tayyor video yonma-yon), rezyume, aloqa.

**Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion. Ikki til: uz / en.

## Ishga tushirish

```bash
pnpm install
pnpm dev          # http://localhost:3500
pnpm build && pnpm start
```

Barcha matnlar va ma’lumotlar `src/lib/content.ts` faylida (oddiy ma’lumot, kod emas).

## Deploy (Vercel)

`vercel.json` ichidagi `NEXT_PUBLIC_ONLINE=1` saytni internet rejimiga o‘tkazadi: mahalliy demo havolalari va SQLite asosidagi aloqa shakli / admin o‘chadi (aloqa email, Telegram va telefon orqali). Mahalliy rejimda (`.env.example` ga qarang) shakl va `/admin` ishlaydi.

Video: Mixkit (bepul litsenziya) kadrlari va musiqasi; montaj Python + ffmpeg bilan qilingan.
