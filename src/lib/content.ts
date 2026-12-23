export const locales = ["uz", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
type L = Record<Locale, string>;

/** EDIT THIS FILE to change anything on the site. Everything is plain data. */
export const person = {
  name: "Ro‘zimuhammad Ne‘matov",
  handle: "Lynx",
  email: "nematov9844@gmail.com",
  github: "https://github.com/nematov9844",
  phone: "+998 91 202 35 25",
  phoneHref: "tel:+998912023525",
  telegram: "https://t.me/NR_stylle",
  telegramHandle: "@NR_stylle",
  city: { uz: "Toshkent, Oʻzbekiston", en: "Tashkent, Uzbekistan" } as L,
};

export const t = {
  nav: { video: { uz: "Video montaj", en: "Video edits" }, cv: { uz: "Rezyume", en: "CV" }, work: { uz: "Ishlar", en: "Work" }, ai: { uz: "AI", en: "AI" }, about: { uz: "Men haqimda", en: "About" }, contact: { uz: "Aloqa", en: "Contact" } },
  hero: {
    eyebrow: { uz: "Frontend dasturchi · Toshkent", en: "Frontend developer · Tashkent" } as L,
    title: { uz: "Chiroyli va ishlaydigan interfeyslar quraman.", en: "I build interfaces that look sharp and actually work." } as L,
    sub: { uz: "Admin panellar, do‘kon va media saytlar, AI mahsulotlar uchun interfeys. Next.js, TypeScript va uch tilli (uz · ru · en) tajriba bilan.", en: "Admin panels, stores, media sites and AI product interfaces. Next.js, TypeScript and real multilingual (uz · ru · en) experience." } as L,
    open: { uz: "Yarim kunlik va freelance loyihalarga ochiqman", en: "Open to part-time & freelance work" } as L,
    cta: { uz: "Ishlarimni ko‘rish", en: "See my work" } as L, cta2: { uz: "Bog‘lanish", en: "Get in touch" } as L,
    stats: [{ n: "4", l: { uz: "to‘liq demo mahsulot", en: "full demo products" } }, { n: "3", l: { uz: "til: uz · ru · en", en: "languages: uz · ru · en" } }, { n: "1", l: { uz: "o‘zim yaratgan AI yordamchi (Eyzer)", en: "AI assistant built by me (Eyzer)" } }] as { n: string; l: L }[],
  },
  sections: {
    demos: { eyebrow: { uz: "Shaxsiy mahsulotlar", en: "Personal products" } as L, title: { uz: "To‘rt demo mahsulot, to‘liq admin panel bilan.", en: "Four demo products, each with a full admin panel." } as L, sub: { uz: "Hammasi noldan yozilgan: baza, admin, 3 til, mobil va desktop. Demo ma’lumotlar xayoliy.", en: "Everything built from scratch: database, admin, 3 languages, mobile and desktop. All demo data is fictional." } as L },
    work: { eyebrow: { uz: "Bismuth", en: "Bismuth" } as L, title: { uz: "Jamoa ichidagi ishlarim.", en: "Work with the team." } as L, sub: { uz: "2026-fevraldan Bismuth jamoasida: hujjat bo‘yicha frontend, amalda full-stack.", en: "At Bismuth since February 2026: frontend on paper, full-stack in practice." } as L },
    video: { eyebrow: { uz: "Video montaj", en: "Video editing" } as L, title: { uz: "Xom stokdan tayyor kinogacha.", en: "From raw stock to a finished film." } as L, sub: { uz: "Avval internetdan olingan asl kadrlar o‘z holicha, keyin ulardan yig‘ilgan tayyor video. Qaysi kadrning qaysi qismi olingani ham ko‘rsatilgan.", en: "First the original footage exactly as downloaded, then the finished video built from it. You can also see which part of each clip was used." } as L },
    ai: { eyebrow: { uz: "O‘zim uchun", en: "On my own time" } as L, title: { uz: "O‘zbek tili uchun AI.", en: "AI for the Uzbek language." } as L, sub: { uz: "Nutq, tarjima, video va shaxsiy yordamchi. Mavjud kutubxona yetmasa, uni qayta yozaman.", en: "Speech, translation, video and a personal assistant. When a library falls short, I rewrite it." } as L },
    stack: { eyebrow: { uz: "Stack", en: "Stack" } as L, title: { uz: "Kundalik asboblarim.", en: "Daily tools." } as L },
    about: { eyebrow: { uz: "Men haqimda", en: "About" } as L, title: { uz: "Qisqacha o‘zim haqimda.", en: "A short intro." } as L },
    contact: { eyebrow: { uz: "Aloqa", en: "Contact" } as L, title: { uz: "Birga biror narsa quraylikmi?", en: "Shall we build something?" } as L, sub: { uz: "Yozing, odatda bir kun ichida javob beraman.", en: "Write to me, I usually reply within a day." } as L },
  },
  labels: { live: { uz: "Jonli demo", en: "Live demo" } as L, admin: { uz: "Admin panel", en: "Admin panel" } as L, pass: { uz: "parol", en: "password" } as L, soon: { uz: "Tez orada", en: "Coming soon" } as L, private: { uz: "Ichki loyiha", en: "Private project" } as L },
  about: {
    p: [
      { uz: "Toshkentda yashayman. Veb-interfeyslar va ularning ortidagi tizimlarni loyihalayman va quraman: aniq vazifa, tartibli kod, barqaror natija.", en: "I live in Tashkent. I design and build web interfaces and the systems behind them: a clear brief, clean code, a stable result." },
      { uz: "2026-fevraldan Bismuth jamoasida ishlayman: tender sayti, admin panel va platformaning to‘rt moduli (Broker, Ombor, Tashuv, Bojxona kalkulyatori) ustida. Ishning ko‘p qismi full-stack: interfeysdan tortib ma’lumotlar oqimigacha. Undan oldin, 2025-yil iyunidan noyabrgacha (taxminan 6 oy), Maab Academy uchun CRM tizimini qurganman.", en: "Since February 2026 I work at Bismuth on a tender site, an admin panel and the platform’s four modules (Broker, Warehouse, Transport, Customs calculator). Much of it is full-stack, from the interface down to the data flow. Before that, from June to November 2025 (about 6 months), I built a CRM system for Maab Academy." },
      { uz: "Mustaqil ravishda o‘zbek tili uchun AI ustida ishlayman: nutq sintezi va tanish, manga va kitob tarjimasi, shaxsiy yordamchi Eyzer. Avval sinalgan yechimdan boshlayman; u yetarli bo‘lmasa, kerakli qismni o‘zim qayta yozaman.", en: "On my own I work on AI for the Uzbek language: speech synthesis and recognition, manga and book translation, and a personal assistant called Eyzer. I start from a proven solution and, if it falls short, rewrite the part that needs it." },
    ] as L[],
    facts: [
      { k: { uz: "Hozir", en: "Now" } as L, v: { uz: "Bismuth, 2026-fevraldan (frontend, amalda full-stack)", en: "Bismuth, since Feb 2026 (frontend, full-stack in practice)" } as L },
      { k: { uz: "Avval", en: "Before" } as L, v: { uz: "Maab Academy uchun CRM, 2025-iyun – noyabr", en: "CRM for Maab Academy, Jun – Nov 2025" } as L },
      { k: { uz: "Yo‘nalishlar", en: "Focus" } as L, v: { uz: "Frontend · Full-stack · Video montaj · AI (nutq va tarjima)", en: "Frontend · Full-stack · Video editing · AI (speech and translation)" } as L },
      { k: { uz: "Stack", en: "Stack" } as L, v: { uz: "React, Next.js, TypeScript va JavaScript, Tailwind, shadcn/ui, MUI", en: "React, Next.js, TypeScript and JavaScript, Tailwind, shadcn/ui, MUI" } as L },
      { k: { uz: "Ta’lim", en: "Education" } as L, v: { uz: "O‘rta ta’lim (maktab)", en: "Secondary school" } as L },
      { k: { uz: "Til", en: "Languages" } as L, v: { uz: "O‘zbek (ona tili) · Rus (boshlang‘ich)", en: "Uzbek (native) · Russian (basic)" } as L },
      { k: { uz: "Qidiryapman", en: "Looking for" } as L, v: { uz: "Yarim kunlik / freelance frontend", en: "Part-time / freelance frontend" } as L },
      { k: { uz: "Manzil", en: "Based in" } as L, v: person.city },
    ],
  },
  footer: { built: { uz: "Next.js bilan qurilgan. Demo ma’lumotlar xayoliy.", en: "Built with Next.js. All demo data is fictional." } as L },
};

/** Deployed (Vercel) build: no local demo servers, no SQLite. Set by vercel.json. */
export const online = process.env.NEXT_PUBLIC_ONLINE === "1";
const env = (v: string | undefined, d: string) => v ?? (online ? "" : d);
export const demos = [
  { slug: "noir", key: "noir", name: "NOIR", img: "/img/noir.webp", url: env(process.env.NEXT_PUBLIC_DEMO_NOIR, "http://localhost:3100"), tags: ["E-commerce", "Next.js", "TypeScript", "SQLite"],
    desc: { uz: "Kiyim do‘koni: rang × o‘lcham variantlari, savat, checkout, mock to‘lov, buyurtma kuzatuvi, kuponlar va sharhlar.", en: "Clothing store: colour × size variants, cart, checkout, mock payment, order tracking, coupons and reviews." } as L },
  { slug: "hikari", key: "hikari", name: "HIKARI", img: "/img/hikari.webp", url: env(process.env.NEXT_PUBLIC_DEMO_HIKARI, "http://localhost:3200"), tags: ["Streaming", "Custom player", "Next.js"],
    desc: { uz: "Anime, kino va serial platformasi: o‘zim yozgan pleyer (subtitr, introni o‘tkazish, davom ettirish), chiqish jadvali.", en: "Anime, movie and series platform: a hand-built player (subtitles, skip intro, resume) and a release schedule." } as L },
  { slug: "yomi", key: "yomi", name: "YOMI", img: "/img/yomi.webp", url: env(process.env.NEXT_PUBLIC_DEMO_YOMI, "http://localhost:3300"), tags: ["Manga reader", "Webtoon", "Ingest API"],
    desc: { uz: "O‘zbekcha manga va manxva o‘qish sayti: o‘ngdan-chapga sahifalar, webtoon lentasi, tarjima navbati va tashqi tizim uchun API.", en: "Uzbek manga and manhwa reader: right-to-left pages, webtoon strip, a translation queue and an ingest API for pipelines." } as L },
  { slug: "kitobxona", key: "kitobxona", name: "KITOBXONA", img: "/img/kitobxona.webp", url: env(process.env.NEXT_PUBLIC_DEMO_KITOBXONA, "http://localhost:3400"), tags: ["Books", "E-reader", "Audiobooks"],
    desc: { uz: "Qog‘oz, e-kitob va audiokitob do‘koni: 3D muqovalar, o‘qish rejimi, shaxsiy kutubxona, audio pleyer.", en: "Paper, e-book and audiobook store: 3D covers, a reading mode, a personal library and an audio player." } as L },
];
export const work = [
  { slug: "bismuth-core", name: "Bismuth Core", img: "/img/tender.webp", tags: ["Next.js", "3D", "RU · UZ · EN"], desc: { uz: "Jamoa tenderi uchun taqdimot sayti: 3D sahna, uch tilli interfeys.", en: "A showcase site for the team's tender: an interactive 3D scene and a three-language interface." } as L },
  { slug: "bismuth-admin", name: "Bismuth Admin", img: "/img/admin.webp", tags: ["React", "Dashboard", "CMS"], desc: { uz: "Kontent portali paneli: dashboard, trafik, materiallar, media, SEO, reklama, foydalanuvchilar.", en: "Content portal admin: dashboard, traffic, materials, media, SEO, ads and users." } as L },
  { slug: "bismuth-platform", name: "Bismuth Platform", img: "/img/transport.webp", tags: ["Next.js", "4 modul", "API"], desc: { uz: "Raqamli platformaning to‘rt moduli: Broker, Ombor, Tashuv (transport) va Bojxona kalkulyatori (AI).", en: "Four modules of the digital platform: Broker, Warehouse, Transport and the Customs calculator (AI)." } as L },
];
export const ai = [
  { slug: "eyzer", name: "Eyzer", img: "/img/eyzer.webp", tags: ["Voice", "HUD", "Assistant"], desc: { uz: "Shaxsiy AI yordamchi: ovozli boshqaruv, HUD interfeys, musiqa, kino, kitob va tarjima qobiliyatlari.", en: "A personal AI assistant: voice control, a HUD interface, and skills for music, cinema, books and translation." } as L },
  { slug: "uzbek-speech", name: "Uzbek Speech", tags: ["TTS", "STT", "F5-TTS"], hue: 265, desc: { uz: "O‘zbek tili uchun nutq sintezi va tanish: ovozli datasetlar, fine-tuning, sifatni quloq bilan tekshirish.", en: "Speech synthesis and recognition for Uzbek: voice datasets, fine-tuning and quality checks by ear." } as L },
  { slug: "manga-book-translator", name: "Manga & Book Translator", tags: ["uz ⇄ ru ⇄ en", "Extension"], hue: 15, sample: true, desc: { uz: "Manga sahifalarini o‘zbekchalashtiradigan brauzer kengaytmasi va kitoblar uchun tarjima konveyeri.", en: "A browser extension that localises manga pages into Uzbek, plus a translation pipeline for books." } as L },
  { slug: "lynx-klip", name: "LYNX Klip", tags: ["Video", "Vertical 9:16"], hue: 200, private: true, desc: { uz: "Uzun videoni 9:16 klipga aylantiruvchi studiya: transkript, avto-tanlov, subtitr va tahrir.", en: "A studio that turns long videos into 9:16 clips: transcript, auto-picking, subtitles and editing." } as L },
];
export const videos = [
  { slug: "shahar-uxlamaydi", after: "/video/shahar-after.mp4", afterImg: "/video/shahar-after.jpg",
    clips: [
      { id: "42342", file: "S1_42342", w: 1920, h: 1080, dur: 14.6, from: 2.0, to: 5.5, scene: 1 },
      { id: "42343", file: "S1_42343", w: 1280, h: 720, dur: 27.0, from: 4.0, to: 7.0, scene: 1 },
      { id: "47442", file: "S2_47442", w: 1280, h: 720, dur: 23.4, from: 5.0, to: 7.6, scene: 2 },
      { id: "4330", file: "S2_4330", w: 1280, h: 720, dur: 34.3, from: 10.0, to: 12.4, scene: 2 },
      { id: "4449", file: "S3_4449", w: 1280, h: 720, dur: 7.6, from: 0.0, to: 3.3, scene: 3 },
      { id: "48004", file: "S3_48004", w: 1280, h: 720, dur: 28.9, from: 3.0, to: 4.8, scene: 3 },
      { id: "43385", file: "S3_43385", w: 1280, h: 720, dur: 9.0, from: 1.0, to: 2.9, scene: 3 },
      { id: "4390", file: "S3_4390", w: 1920, h: 1080, dur: 5.0, from: 0.2, to: 3.3, scene: 3 },
      { id: "4832", file: "S4_4832", w: 1920, h: 1080, dur: 10.4, from: 1.0, to: 6.7, scene: 4 },
      { id: "30", file: "S5_30", w: 1920, h: 1080, dur: 15.3, from: 2.0, to: 3.8, scene: 5 },
      { id: "11", file: "S5_11", w: 1920, h: 1080, dur: 12.5, from: 1.0, to: 1.9, scene: 5 },
      { id: "6754", file: "S5_6754", w: 1280, h: 720, dur: 25.4, from: 2.0, to: 4.4, scene: 5 },
      { id: "4308", file: "S1_4308", w: 1280, h: 720, dur: 12.3, from: 0.5, to: 4.9, scene: 1 },
      { id: "231", file: "S7_231", w: 1280, h: 720, dur: 20.6, from: 2.0, to: 11.1, scene: 7 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "Shahar uxlamaydi", en: "The City Never Sleeps" } as L,
    kind: { uz: "Kinematografik qisqa video · 9:16 · 48 soniya", en: "Cinematic short · 9:16 · 48 seconds" } as L,
    desc: { uz: "Shahar, vaqt va yolg‘izlik haqida falsafiy qisqa video. Tayyor o‘zbekcha narrator ovozi asosida: har bir kadr, matn va tovush qatlami ovoz vaqtiga qarab joylashtirilgan.", en: "A philosophical short about the city, time and loneliness. Built around a finished Uzbek narration: every shot, line of text and sound layer is placed by the voice timing." } as L,
    did: [
      { k: { uz: "Kadrlar", en: "Footage" } as L, v: { uz: "7 sahna uchun 14 ta bepul stok klip tanlandi, butunligi tekshirildi va ovoz vaqtiga qarab kesildi.", en: "14 free stock clips chosen for 7 scenes, integrity-checked and cut to the narration timing." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "Ovozdagi so‘z vaqtlari asosida kesishlar, sekin kattalashish va yumshoq o‘tishlar (dissolve).", en: "Cuts from word-level timestamps of the voice, slow push-ins and soft dissolves." } as L },
      { k: { uz: "Rang", en: "Colour" } as L, v: { uz: "Kadrma-kadr iliq va sovuq tonlar, to‘yinganlikni kamaytirish, vinyetka, plyonka donasi, matn uchun pastki qoraytirish.", en: "Per-shot warm and cold tones, reduced saturation, vignette, film grain and a bottom darkening for text." } as L },
      { k: { uz: "Matn", en: "Typography" } as L, v: { uz: "Montserrat Light, ovoz bilan sinxron. Blur-to-focus, kasr pikselli silliq siljish va fon murakkabligiga qarab moslashadigan qoraytirish.", en: "Montserrat Light synced to the voice: blur-to-focus, sub-pixel smooth drift and a backdrop that adapts to how busy the shot is." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Narrator oldingi planda, orqada sokin piano musiqasi va atmosfera qatlamlari (yomg‘ir, metro, shahar). Musiqa ovoz tagida pasayadi, yakuniy balandlik −14 LUFS.", en: "Narration up front, calm piano and atmosphere layers behind (rain, metro, city). Music ducks under the voice, final loudness −14 LUFS." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy", "Whisper STT", "ElevenLabs"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa va atmosfera tovushlari: Mixkit. Narrator ovozi: ElevenLabs.", en: "Footage: Mixkit (free licence). Music and ambience: Mixkit. Narration voice: ElevenLabs." } as L },
  { slug: "machi-no-kioku", after: "/video/machi-after.mp4", afterImg: "/video/machi-after.jpg",
    clips: [
      { id: "4331", file: "N4331", w: 1920, h: 1080, dur: 14.9, from: 7.0, to: 10.6, scene: 1 },
      { id: "4231", file: "N4231", w: 1920, h: 1080, dur: 19.0, from: 8.0, to: 12.9, scene: 2 },
      { id: "4449", file: "S3_4449", w: 1280, h: 720, dur: 7.6, from: 0.4, to: 4.7, scene: 3 },
      { id: "28096", file: "S2_28096", w: 1280, h: 720, dur: 20.0, from: 9.0, to: 14.0, scene: 4 },
      { id: "39825", file: "N39825", w: 1920, h: 1080, dur: 11.7, from: 2.0, to: 6.2, scene: 5 },
      { id: "4390", file: "S3_4390", w: 1920, h: 1080, dur: 5.0, from: 0.2, to: 4.8, scene: 5 },
      { id: "4308", file: "S1_4308", w: 1280, h: 720, dur: 12.3, from: 5.0, to: 8.7, scene: 6 },
      { id: "26923", file: "T26923", w: 1280, h: 720, dur: 7.8, from: 0.3, to: 6.0, scene: 7 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "街の記憶 — Shahar xotiralari", en: "街の記憶 — Memories of the City" } as L,
    kind: { uz: "Yapon vizual she’riyati · 9:16 · 34 soniya", en: "Japanese visual poetry · 9:16 · 34 seconds" } as L,
    desc: { uz: "Mono no aware, ma va wabi-sabi estetikasiga asoslangan qisqa video: o‘tkinchilik, bo‘shliq va xotira haqida. O‘zbekcha narrator ovozi, yaponcha vertikal tipografika va sahnaga moslab joylashtirilgan matnlar bilan.", en: "A short film built on the aesthetics of mono no aware, ma and wabi-sabi: impermanence, emptiness and memory. Uzbek narration, vertical Japanese typography and text placed to fit each scene." } as L,
    did: [
      { k: { uz: "Kadrlar", en: "Footage" } as L, v: { uz: "7 sahna uchun 8 ta bepul stok klip: nam asfalt, Tokyo yomg‘iri, metro, shisha ustidagi tomchilar, piyodalar sanagichi, panorama, tom ustidagi odam.", en: "8 free stock clips for 7 scenes: wet asphalt, Tokyo rain, the metro, raindrops on glass, a pedestrian countdown, a skyline, a man on a rooftop." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "Sahnalar narrator so‘zlariga bog‘langan. Yumshoq dissolve, juda sekin kamera harakati, oxirida qora karta va 2–3 soniya sukut.", en: "Scenes are tied to the narrator’s words. Soft dissolves, very slow camera drift, a black end card and 2–3 seconds of silence." } as L },
      { k: { uz: "Rang", en: "Colour" } as L, v: { uz: "To‘yinganligi kamaytirilgan palitra: qora tush, ko‘k-kulrang, iliq ivori va bitta qizil urg‘u. Plyonka donasi va yumshoq vinyetka.", en: "A desaturated palette: ink black, blue-grey, warm ivory and a single red accent. Film grain and a soft vignette." } as L },
      { k: { uz: "Tipografika", en: "Typography" } as L, v: { uz: "Noto Serif JP vertikal kanji (街の記憶, 日常, 人生, 静寂, 別れ), Cormorant Garamond o‘zbekcha matn. 時 va 記憶 sahnaning o‘zida paydo bo‘ladi, deraza sahnasida matn tomchilar orqasida turadi.", en: "Vertical Noto Serif JP kanji (街の記憶, 日常, 人生, 静寂, 別れ) and Cormorant Garamond for Uzbek. 時 and 記憶 appear inside the scene; on the window shot the text sits behind the raindrops." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Narrator oldingi planda, orqada sokin piano va yomg‘ir, metro, qadam, shamol atmosferasi. “Shahar qoladi” oldidan musiqa pasayadi, yakuniy balandlik −14 LUFS.", en: "Narration up front, calm piano behind it with rain, metro, footsteps and wind. Music drops before “the city stays”; final loudness −14 LUFS." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy", "Whisper STT", "ElevenLabs"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa va atmosfera tovushlari: Mixkit. Narrator ovozi: ElevenLabs.", en: "Footage: Mixkit (free licence). Music and ambience: Mixkit. Narration voice: ElevenLabs." } as L },
  { slug: "yol", after: "/video/yol-after.mp4", afterImg: "/video/yol-after.jpg",
    clips: [
      { id: "19243", file: "Y19243", w: 1280, h: 720, dur: 21.0, from: 1.0, to: 3.6, scene: 1 },
      { id: "4633", file: "Y4633", w: 1920, h: 1080, dur: 22.1, from: 4.0, to: 6.0, scene: 1 },
      { id: "41582", file: "Y41582", w: 1920, h: 1080, dur: 10.1, from: 1.0, to: 3.0, scene: 2 },
      { id: "14745", file: "Y14745", w: 1280, h: 720, dur: 26.5, from: 3.0, to: 5.0, scene: 2 },
      { id: "4132", file: "Y4132", w: 1920, h: 1080, dur: 15.8, from: 3.0, to: 5.2, scene: 3 },
      { id: "4396", file: "Y4396", w: 1920, h: 1080, dur: 16.0, from: 3.0, to: 4.8, scene: 3 },
      { id: "15919", file: "Y15919", w: 1280, h: 720, dur: 13.9, from: 3.0, to: 5.0, scene: 4 },
      { id: "1218", file: "Y1218", w: 1920, h: 1080, dur: 20.0, from: 4.0, to: 5.8, scene: 4 },
      { id: "114", file: "Y114", w: 1920, h: 1080, dur: 19.2, from: 3.0, to: 4.3, scene: 5 },
      { id: "43148", file: "Y43148", w: 1920, h: 1080, dur: 7.3, from: 0.5, to: 1.8, scene: 5 },
      { id: "40030", file: "Y40030", w: 1920, h: 1080, dur: 11.0, from: 2.0, to: 3.4, scene: 5 },
      { id: "36996", file: "Y36996", w: 1280, h: 720, dur: 18.2, from: 2.0, to: 4.2, scene: 6 },
      { id: "3394", file: "Y3394", w: 1920, h: 1080, dur: 15.2, from: 3.0, to: 4.8, scene: 6 },
      { id: "16118", file: "Y16118", w: 1280, h: 720, dur: 15.2, from: 2.0, to: 4.0, scene: 7 },
      { id: "12987", file: "Y12987", w: 1280, h: 720, dur: 9.0, from: 1.0, to: 3.0, scene: 7 },
      { id: "2385", file: "Y2385", w: 1920, h: 1080, dur: 23.9, from: 7.0, to: 11.3, scene: 8 },
      { id: "1086", file: "Y1086", w: 1920, h: 1080, dur: 16.3, from: 4.0, to: 9.3, scene: 9 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "YO‘L — sayohat va tabiat", en: "YO‘L — Travel and Nature" } as L,
    kind: { uz: "Tipografik sayohat videosi · 9:16 · 36 soniya · ovozsiz", en: "Typographic travel film · 9:16 · 36 seconds · no narration" } as L,
    desc: { uz: "Yo‘l va manzil haqida ovozsiz qisqa film: qalin tipografika, issiq tabiiy ranglar va 17 ta kadr. Matn sahnaning o‘zida turadi, musiqa va tabiat tovushlari bilan.", en: "A short film about the road and the destination with no narration: bold typography, warm natural colour and 17 shots. Text lives inside the scene, with music and nature ambience." } as L,
    did: [
      { k: { uz: "Kadrlar", en: "Footage" } as L, v: { uz: "9 sahna uchun 17 ta bepul stok klip: tong, tog‘ yo‘li, mashina, piyoda, qorli cho‘qqilar, daryo vodiysi, ko‘l, qoyadagi sayohatchi, botayotgan quyosh.", en: "17 free stock clips for 9 scenes: dawn, a mountain road, a car, a hiker, snowy peaks, a river valley, a lake, a traveller on a ridge, a setting sun." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "Ritm sekin boshlanadi, o‘rtada tez kesishlarga o‘tadi va oxirida yana sekinlashadi. Har kadrda yumshoq zoom, 9:16 ga kesishda odam doim kadrda ushlab turiladi.", en: "The rhythm starts slow, speeds up into fast cuts in the middle and slows again at the end. Soft zoom on every shot; the 9:16 crop always keeps the person in frame." } as L },
      { k: { uz: "Rang", en: "Colour" } as L, v: { uz: "Iliq tabiiy palitra, yumshoq kontrast, yengil vinyetka va plyonka donasi. Quyosh kadrlari qorong‘iroq qilinib, matn o‘qilishi ta’minlangan.", en: "A warm natural palette, soft contrast, a light vignette and film grain. The sun shots are darkened a little so the text stays readable." } as L },
      { k: { uz: "Tipografika", en: "Typography" } as L, v: { uz: "Anton va Oswald shriftlari, bosh harflar. Matn so‘zlar paydo bo‘lishidan oldin ravon kirib keladi; tez qismda so‘zlar bittadan almashadi. Har bir matnning kontrasti o‘lchab tekshirilgan.", en: "Anton and Oswald in capitals. Text eases in just before it is read; in the fast section the words switch one at a time. The contrast of every text element was measured." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Musiqa ostida daryo, shamol, o‘rmon va qushlar atmosferasi. Whoosh va impact kabi o‘tish effektlari ataylab ishlatilmagan. Yakuniy balandlik −14 LUFS.", en: "Music with river, wind, forest and bird ambience beneath it. Transition effects such as whooshes and impacts are deliberately not used. Final loudness −14 LUFS." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa “The Journey” va atmosfera tovushlari: Mixkit.", en: "Footage: Mixkit (free licence). Music “The Journey” and ambience: Mixkit." } as L },
  { slug: "biznes-texno", after: "/video/biz-after.mp4", afterImg: "/video/biz-after.jpg",
    clips: [
      { id: "46635", file: "B46635", w: 1280, h: 720, dur: 11.3, from: 2.0, to: 5.5, scene: 1 },
      { id: "1728", file: "B1728", w: 1920, h: 1080, dur: 18.3, from: 4.0, to: 6.0, scene: 2 },
      { id: "42133", file: "B42133", w: 1080, h: 1920, dur: 10.6, from: 1.5, to: 3.5, scene: 3 },
      { id: "4809", file: "B4809", w: 1920, h: 1080, dur: 37.4, from: 13.0, to: 15.0, scene: 4 },
      { id: "47005", file: "B47005", w: 1280, h: 720, dur: 10.1, from: 1.0, to: 3.0, scene: 5 },
      { id: "23215", file: "B23215", w: 1280, h: 720, dur: 11.9, from: 1.5, to: 4.5, scene: 6 },
      { id: "12748", file: "B12748", w: 1280, h: 720, dur: 15.0, from: 2.0, to: 5.0, scene: 7 },
      { id: "42648", file: "B42648", w: 1920, h: 1080, dur: 6.3, from: 0.4, to: 3.4, scene: 8 },
      { id: "47258", file: "B47258", w: 1280, h: 720, dur: 33.9, from: 4.0, to: 7.0, scene: 9 },
      { id: "46755", file: "B46755", w: 1280, h: 720, dur: 7.6, from: 1.6, to: 4.1, scene: 10 },
      { id: "41541", file: "B41541", w: 1920, h: 1080, dur: 23.8, from: 3.0, to: 6.5, scene: 11 },
      { id: "47051", file: "B47051", w: 1280, h: 720, dur: 10.3, from: 1.0, to: 5.0, scene: 12 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "BIZNES × TEXNO — tizim uslubi", en: "BUSINESS × TECH — the system look" } as L,
    kind: { uz: "Ma’lumot (HUD) uslubidagi tipografik video · 9:16 · 33 soniya · ovozsiz", en: "HUD-style typographic film · 9:16 · 33 seconds · no narration" } as L,
    desc: { uz: "Biznes va texnologiya haqida ritmik qisqa film: terminal yozuvlari, vaqt hisoblagichi, burchak belgilari va qalin sarlavhalar. Hamma kesish musiqa urg‘usiga (120 BPM) to‘g‘ri keladi.", en: "A rhythmic short about business and technology: terminal-style typing, a timecode counter, corner marks and bold headlines. Every cut lands on the music’s beat (120 BPM)." } as L,
    did: [
      { k: { uz: "Kadrlar", en: "Footage" } as L, v: { uz: "12 sahna uchun bepul stok klip: ko‘z va kod aksi, kod ekrani, planshet, jamoa, pul, server xonasi, raqamli xarita, tahlil, robot, qo‘l siqish, shahar.", en: "12 free stock clips for 12 scenes: an eye with code reflections, code on screen, a tablet, a team, cash, a server room, a digital map, analytics, a robot, a handshake, a city." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "Qattiq kesishlar musiqa urg‘usiga qo‘yilgan: o‘rtada tez to‘rt so‘zli ketma-ketlik (KOD, SAVDO, JAMOA, PUL), so‘ng sekinroq sahnalar. Har kadrda yengil zoom, odam doim kadrda.", en: "Hard cuts are placed on the beat: a fast four-word run in the middle (CODE, SALES, TEAM, MONEY), then slower scenes. Soft zoom on every shot, the subject always kept in frame." } as L },
      { k: { uz: "Rang", en: "Colour" } as L, v: { uz: "Salqin, yengil moviy soyalar, bitta to‘q sariq urg‘u rangi. Turli manbalar bir xil ko‘rinishga keltirilgan, yengil vinyetka va don.", en: "Cool blue shadows with a single orange accent. Clips from different sources are matched to one look, with a light vignette and grain." } as L },
      { k: { uz: "Tipografika", en: "Typography" } as L, v: { uz: "Inter ExtraBold sarlavhalari chapdan ochiladi; JetBrains Mono’da terminal yozuvi harfma-harf teriladi. Yuqorida vaqt hisoblagichi, pastda progress chizig‘i, so‘z sahnalarida burchak belgilari. Matn kontrasti har sahnada o‘lchab tekshirilgan.", en: "Inter ExtraBold headlines wipe in from the left; terminal lines are typed letter by letter in JetBrains Mono. A timecode on top, a progress line below and corner marks on the word scenes. Text contrast was measured on every scene." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Faqat musiqa (120 BPM, urg‘u aniqlab hizalangan). O‘tish effektlari ishlatilmagan. Yakuniy balandlik −14 LUFS.", en: "Music only (120 BPM, beat grid detected and aligned). No transition effects. Final loudness −14 LUFS." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa “Our Ups and Downs”: Mixkit.", en: "Footage: Mixkit (free licence). Music “Our Ups and Downs”: Mixkit." } as L },
  { slug: "odamlar", after: "/video/od-after.mp4", afterImg: "/video/od-after.jpg",
    clips: [
      { id: "46448", file: "O46448", w: 1280, h: 720, dur: 13.3, from: 1.0, to: 4.9, scene: 1 },
      { id: "25577", file: "O25577", w: 1920, h: 1080, dur: 20.0, from: 2.0, to: 5.9, scene: 2 },
      { id: "25575", file: "O25575", w: 1920, h: 1080, dur: 15.0, from: 5.0, to: 8.9, scene: 3 },
      { id: "42734", file: "O42734", w: 1080, h: 1920, dur: 31.2, from: 8.0, to: 11.9, scene: 4 },
      { id: "42741", file: "O42741", w: 1920, h: 1080, dur: 12.2, from: 1.0, to: 4.9, scene: 5 },
      { id: "4549", file: "O4549", w: 1920, h: 1080, dur: 11.0, from: 0.5, to: 4.4, scene: 6 },
      { id: "4542", file: "O4542", w: 1920, h: 1080, dur: 8.8, from: 2.0, to: 5.9, scene: 7 },
      { id: "4651", file: "O4651", w: 1920, h: 1080, dur: 18.1, from: 8.0, to: 11.9, scene: 8 },
      { id: "4640", file: "O4640", w: 1920, h: 1080, dur: 27.2, from: 5.5, to: 9.4, scene: 9 },
      { id: "37008", file: "O37008", w: 1280, h: 720, dur: 18.7, from: 1.0, to: 4.9, scene: 10 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "ODAMLAR — sekin, hissiy film", en: "PEOPLE — a slow, emotional film" } as L,
    kind: { uz: "Hissiy portret filmi · 9:16 · 34 soniya · ovozli", en: "Emotional portrait film · 9:16 · 34 seconds · with narration" } as L,
    desc: { uz: "Yolg‘izlikdan birgalikka: o‘nta yuz, to‘qqizta she’riy qator. Sekin yumshoq o‘tishlar, iliq rang va faqat pianino-torli musiqa.", en: "From loneliness to togetherness: ten faces, a handful of poetic lines. Slow soft dissolves, warm colour and a piano-and-strings score and a narrator voice." } as L,
    did: [
      { k: { uz: "Dramaturgiya", en: "Story arc" } as L, v: { uz: "Kadrlar hissiy yoy bo‘yicha tizilgan: yolg‘izlik, og‘irlik, umid, yaqinlik, quvonch. Har kadr bitta tuyg‘u, bitta qator.", en: "Shots follow an emotional arc: solitude, weight, hope, closeness, joy. One feeling and one line per shot." } as L },
      { k: { uz: "Kadr tanlash", en: "Selection" } as L, v: { uz: "Keng 16:9 kadrlardan 9:16 kesish har safar yuz atrofida qo‘lda sozlangan, yuz hech qachon chetga chiqmaydi. Mazmunga zid kadr (kulgi o‘rniga yig‘i) almashtirildi.", en: "Each 9:16 crop from wide 16:9 footage is placed by hand around the face. A shot that contradicted its line (crying instead of laughing) was replaced." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "0,6 soniyali yumshoq dissolve, har kadrda sekin yaqinlashish. Qattiq kesish va effektlar yo‘q.", en: "0.6 s soft dissolves and a slow push-in on every shot. No hard cuts or effects." } as L },
      { k: { uz: "Rang va matn", en: "Colour and type" } as L, v: { uz: "Iliq, biroz to‘yinmagan rang, yengil don. DM Serif Display qatorlari so‘zma-so‘z paydo bo‘ladi, ostida qorong‘i gradient.", en: "Warm, slightly desaturated colour with light grain. DM Serif Display lines appear word by word over a dark gradient." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Har qator o‘z kadriga tushadigan qilib diktor ovozi (ElevenLabs) joylashtirildi, musiqa ovoz ostida avtomatik pasayadi. Yakuniy balandlik −14 LUFS, o‘tish effektlari yo‘q.", en: "A narrator voice (ElevenLabs) is placed so every line lands on its own shot, and the music ducks automatically under it. Final loudness −14 LUFS, no transition effects." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa “Discover”: Mixkit. Ovoz: ElevenLabs.", en: "Footage: Mixkit (free licence). Music “Discover”: Mixkit. Voice: ElevenLabs." } as L },
  { slug: "pitsa", after: "/video/pz-after.mp4", afterImg: "/video/pz-after.jpg",
    clips: [
      { id: "44006", file: "M44006", w: 1920, h: 1080, dur: 7.9, from: 1.0, to: 3.5, scene: 1 },
      { id: "42467", file: "M42467", w: 1920, h: 1080, dur: 12.1, from: 5.5, to: 9.0, scene: 2 },
      { id: "42469", file: "M42469", w: 1920, h: 1080, dur: 9.0, from: 0.5, to: 3.0, scene: 3 },
      { id: "42471", file: "M42471", w: 1920, h: 1080, dur: 4.4, from: 0.3, to: 2.3, scene: 4 },
      { id: "42473", file: "M42473", w: 1920, h: 1080, dur: 4.0, from: 0.3, to: 3.3, scene: 5 },
      { id: "42475", file: "M42475", w: 1920, h: 1080, dur: 8.3, from: 2.5, to: 5.5, scene: 6 },
      { id: "42477", file: "M42477", w: 1920, h: 1080, dur: 7.0, from: 1.5, to: 5.0, scene: 7 },
      { id: "42481", file: "M42481", w: 1920, h: 1080, dur: 7.0, from: 0.5, to: 3.5, scene: 8 },
      { id: "32415", file: "M32415", w: 1280, h: 720, dur: 10.3, from: 1.0, to: 3.0, scene: 9 },
      { id: "42487", file: "M42487", w: 1920, h: 1080, dur: 5.2, from: 0.2, to: 3.7, scene: 10 },
      { id: "44007", file: "M44007", w: 1920, h: 1080, dur: 5.7, from: 0.5, to: 3.5, scene: 11 },
      { id: "44001", file: "M44001", w: 1920, h: 1080, dur: 9.5, from: 1.0, to: 3.5, scene: 12 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "PITSA — 6 qadam", en: "PIZZA — in 6 steps" } as L,
    kind: { uz: "Mahsulot / ovqat reeli · 9:16 · 34 soniya · qisqa ovoz bilan", en: "Product / food reel · 9:16 · 34 seconds · with a short voice-over" } as L,
    desc: { uz: "Xamirdan pechgacha: pitsa tayyorlashning olti qadami, har biri bitta yorliq va bitta kadr. Kesishlar 120 BPM urg‘uga to‘g‘ri keladi.", en: "From dough to oven: six steps of making a pizza, one label and one shot each. Every cut lands on the 120 BPM beat." } as L,
    did: [
      { k: { uz: "Tuzilma", en: "Structure" } as L, v: { uz: "Hook (tayyor pitsa), olti nomerlangan qadam, natija, birga yeyish va yakun. Qadamlar tartibi haqiqiy tayyorlash ketma-ketligiga mos.", en: "A hook (the finished pizza), six numbered steps, the result, sharing and an end card. The order follows the real preparation sequence." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "Qattiq kesishlar musiqa urg‘usida; yorqin, to‘yingan rang, har kadrda yengil yaqinlashish.", en: "Hard cuts on the beat; bright, saturated colour and a light push-in on every shot." } as L },
      { k: { uz: "Grafika", en: "Graphics" } as L, v: { uz: "Krem rangli yumaloq yorliq-kartochkalar (Anton), har qadamda sakrab chiqadi. Tepada 6 bo‘lakli progress chizig‘i qadam almashganda to‘ladi.", en: "Cream rounded label cards (Anton) that pop in on every step, plus a six-segment progress bar that fills as the steps advance." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Musiqa (120 BPM) va qisqa diktor ovozi (ElevenLabs): har qadam nomi o‘z yorlig‘i bilan bir vaqtda aytiladi, musiqa ovoz ostida pasayadi. O‘tish effektlari yo‘q. −14 LUFS.", en: "Music (120 BPM) and a short narrator voice (ElevenLabs): each step name is spoken together with its label, and the music ducks under the voice. No transition effects. −14 LUFS." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa “Happy Times”: Mixkit. Ovoz: ElevenLabs.", en: "Footage: Mixkit (free licence). Music “Happy Times”: Mixkit. Voice: ElevenLabs." } as L },
  { slug: "takror", after: "/video/sp-after.mp4", afterImg: "/video/sp-after.jpg",
    clips: [
      { id: "52084", file: "S52084", w: 1920, h: 1080, dur: 21.3, from: 9.0, to: 11.8, scene: 1 },
      { id: "52088", file: "S52088", w: 1920, h: 1080, dur: 12.5, from: 1.0, to: 3.3, scene: 2 },
      { id: "52089", file: "S52089", w: 1920, h: 1080, dur: 12.6, from: 0.5, to: 2.8, scene: 3 },
      { id: "52091", file: "S52091", w: 1920, h: 1080, dur: 10.8, from: 1.0, to: 3.8, scene: 4 },
      { id: "52097", file: "S52097", w: 1920, h: 1080, dur: 10.6, from: 2.0, to: 4.3, scene: 5 },
      { id: "52106", file: "S52106", w: 1920, h: 1080, dur: 12.3, from: 2.0, to: 4.8, scene: 6 },
      { id: "52108", file: "S52108", w: 1920, h: 1080, dur: 21.1, from: 5.5, to: 8.3, scene: 7 },
      { id: "52111", file: "S52111", w: 1920, h: 1080, dur: 15.7, from: 3.0, to: 5.3, scene: 8 },
      { id: "52104", file: "S52104", w: 1920, h: 1080, dur: 15.6, from: 3.0, to: 5.8, scene: 9 },
      { id: "52099", file: "S52099", w: 1920, h: 1080, dur: 20.6, from: 5.0, to: 7.3, scene: 10 },
      { id: "52080", file: "S52080", w: 1080, h: 1920, dur: 16.7, from: 3.0, to: 5.3, scene: 11 },
      { id: "52102", file: "S52102", w: 1920, h: 1080, dur: 14.5, from: 3.0, to: 6.7, scene: 12 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "TAKROR — sport reeli", en: "REPS — a sport reel" } as L,
    kind: { uz: "Sport / harakat reeli · 9:16 · 31 soniya · ovozsiz", en: "Sport / motion reel · 9:16 · 31 seconds · no narration" } as L,
    desc: { uz: "Bitta zal, o‘n takror, o‘n mashq. Har kesishda takror hisoblagichi bittaga oshadi, kesishlar 130 BPM rok urg‘usiga to‘g‘ri keladi.", en: "One gym, ten reps, ten exercises. The rep counter climbs by one on every cut, and every cut lands on the 130 BPM rock beat." } as L,
    did: [
      { k: { uz: "G‘oya", en: "Concept" } as L, v: { uz: "Video o‘zi takrorga qurilgan: kadr almashadi, hisoblagich 01 dan 10 gacha o‘sadi. Oxirida «Hali tugamadi.»", en: "The edit is built on repetition: the shot changes and the counter climbs from 01 to 10. It ends on “Not done yet.”" } as L },
      { k: { uz: "Kadr tanlash", en: "Selection" } as L, v: { uz: "Bir xil qorong‘i zalda olingan seriyadan o‘n xil mashq. Boshi kesilgan yoki ko‘zi yumuq kadrlar almashtirildi; yorliq mashqqa mos tekshirildi.", en: "Ten different exercises from one series shot in the same dark gym. Shots with a cropped head or closed eyes were replaced, and each label was checked against the exercise." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "Qattiq kesishlar 130 BPM urg‘uda, kesish paytida ikki kadrlik yorug‘lik urilishi. Sovuq, kontrastli rang, don.", en: "Hard cuts on the 130 BPM beat with a two-frame light punch on each cut. Cold, high-contrast grade with grain." } as L },
      { k: { uz: "Grafika", en: "Graphics" } as L, v: { uz: "Anton shriftida katta sariq hisoblagich pastdan chiqib keladi, eski raqam yuqoriga ketadi. Yoniga mashq nomi.", en: "A large yellow Anton counter rolls in from below as the old number leaves upward, with the exercise name beside it." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Faqat musiqa («Sports Rock», urg‘u aniqlab hizalangan), −14 LUFS, o‘tish effektlarisiz.", en: "Music only (“Sports Rock”, beat grid detected and aligned), −14 LUFS, no transition effects." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa “Sports Rock”: Mixkit.", en: "Footage: Mixkit (free licence). Music “Sports Rock”: Mixkit." } as L },
  { slug: "rang", after: "/video/rg-after.mp4", afterImg: "/video/rg-after.jpg",
    clips: [
      { id: "35755", file: "R35755", w: 1280, h: 720, dur: 3.4, from: 0.0, to: 2.9, scene: 1 },
      { id: "34317", file: "R34317", w: 1280, h: 720, dur: 3.3, from: 0.0, to: 2.9, scene: 2 },
      { id: "35327", file: "R35327", w: 1280, h: 720, dur: 6.7, from: 0.0, to: 2.9, scene: 3 },
      { id: "26803", file: "R26803", w: 1280, h: 720, dur: 15.0, from: 0.0, to: 2.9, scene: 4 },
      { id: "35338", file: "R35338", w: 1280, h: 720, dur: 3.3, from: 0.0, to: 2.9, scene: 5 },
      { id: "26804", file: "R26804", w: 1280, h: 720, dur: 15.0, from: 0.0, to: 2.9, scene: 6 },
      { id: "35644", file: "R35644", w: 1280, h: 720, dur: 3.3, from: 0.0, to: 2.9, scene: 7 },
      { id: "35303", file: "R35303", w: 1280, h: 720, dur: 3.3, from: 0.0, to: 2.9, scene: 8 },
      { id: "32961", file: "R32961", w: 1280, h: 720, dur: 15.0, from: 0.0, to: 2.9, scene: 9 },
      { id: "32915", file: "R32915", w: 1280, h: 720, dur: 15.0, from: 0.0, to: 2.9, scene: 10 },
      { id: "34328", file: "R34328", w: 1280, h: 720, dur: 3.3, from: 0.0, to: 2.9, scene: 11 },
      { id: "31562", file: "R31562", w: 1280, h: 720, dur: 15.0, from: 2.0, to: 5.8, scene: 12 }
    ] as { id: string; file: string; w: number; h: number; dur: number; from: number; to: number; scene: number }[],
    title: { uz: "RANG = KAYFIYAT — abstrakt harakat", en: "COLOUR = MOOD — abstract motion" } as L,
    kind: { uz: "Abstrakt motion · 9:16 · 32 soniya · ovozsiz", en: "Abstract motion · 9:16 · 32 seconds · no narration" } as L,
    desc: { uz: "Rang spektri bo‘ylab sayohat: ko‘kdan yashilgacha o‘n bir rang, har biriga bitta kayfiyat. Kesishlar 138 BPM trans urg‘usida, o‘tishlar siljish va doira shaklida.", en: "A trip through the colour spectrum: eleven colours from blue to green, one mood each. Cuts land on the 138 BPM trance beat, transitions are slides and circle wipes." } as L,
    did: [
      { k: { uz: "G‘oya", en: "Concept" } as L, v: { uz: "Abstrakt tasvirni ma’noga bog‘ladim: har rang bitta kayfiyat (ko‘k = tinchlik, qizil = jahl, oltin = shon). Syujet bo‘lmagani uchun ritm va rang tartibi hikoya vazifasini bajaradi.", en: "I tied abstract imagery to meaning: each colour is one mood (blue = calm, red = anger, gold = glory). With no plot, rhythm and the order of colours carry the story." } as L },
      { k: { uz: "Montaj", en: "Edit" } as L, v: { uz: "Har sahna 6 urg‘u, o‘tish 0,3 soniya va har safar boshqa shaklda (siljish, doira, radial, eshik). Barcha kadrlar markazdan 9:16 ga kesilgan, shakllar simmetrik bo‘lgani uchun yo‘qolmaydi.", en: "Each scene is 6 beats with a 0.3 s transition in a different shape every time (slide, circle, radial, door). All shots are centre-cropped to 9:16; the symmetric shapes survive the crop." } as L },
      { k: { uz: "Tipografika", en: "Typography" } as L, v: { uz: "Montserrat Light, keng harf oralig‘i, yengil nur. Matn orqasida yumshoq qora oval, shuning uchun yorqin neon ustida ham o‘qiladi: har sahnada kontrast o‘lchangan (eng kami 6,4:1).", en: "Montserrat Light with wide tracking and a soft glow, on a soft dark oval so it reads over bright neon. Contrast was measured on every scene (lowest 6.4:1)." } as L },
      { k: { uz: "Tovush", en: "Sound" } as L, v: { uz: "Faqat musiqa («Goa Trance Mantra», 138 BPM, urg‘u aniqlab hizalangan), −14 LUFS.", en: "Music only (“Goa Trance Mantra”, 138 BPM, beat grid detected and aligned), −14 LUFS." } as L },
    ] as { k: L; v: L }[],
    tools: ["Python", "ffmpeg", "NumPy", "Pillow", "SciPy"],
    credit: { uz: "Video: Mixkit (bepul litsenziya). Musiqa “Goa Trance Mantra”: Mixkit.", en: "Footage: Mixkit (free licence). Music “Goa Trance Mantra”: Mixkit." } as L },
];
export const stack = ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "MUI", "Bootstrap", "Framer Motion", "Node.js", "SQLite", "Python (AI/audio)"];

/* ---------- Added: UI strings, case studies, stats, CV ---------- */
export const ui = {
  skip: { uz: "Asosiy mazmunga o‘tish", en: "Skip to content" } as L,
  menu: { uz: "Menyu", en: "Menu" } as L,
  theme: { uz: "Mavzuni almashtirish", en: "Toggle theme" } as L,
  lang: { uz: "Til", en: "Language" } as L,
  stats: { eyebrow: { uz: "Raqamlarda", en: "In numbers" } as L, items: [
    { n: String(demos.length), l: { uz: "to‘liq demo mahsulot", en: "full demo products" } },
    { n: String(work.length), l: { uz: "Bismuth loyihasi", en: "Bismuth projects" } },
    { n: String(ai.length), l: { uz: "AI loyiha", en: "AI projects" } },
    { n: "3", l: { uz: "til: uz · ru · en", en: "languages: uz · ru · en" } },
    { n: String(stack.length), l: { uz: "kundalik asbob", en: "daily tools" } },
  ] as { n: string; l: L }[] },
  video: { originals: { uz: "Oldin: asl stok kadrlar", en: "Before: the original stock clips" } as L, originalsSub: { uz: "Internetdan olingan, kesilmagan, o‘z o‘lchamida va to‘la uzunlikda. Faqat ko‘k chiziq bilan belgilangan qismi montajga kirgan.", en: "As downloaded: uncropped, native size and full length. Only the blue-marked part made it into the edit." } as L,
    after: { uz: "Keyin: tayyor montaj", en: "After: the finished edit" } as L, scene: { uz: "Sahna", en: "Scene" } as L, used: { uz: "Montajda", en: "In the edit" } as L, full: { uz: "To‘liq", en: "Full" } as L, unused: { uz: "Qolgan qismi ishlatilmagan", en: "The rest is unused" } as L,
    did: { uz: "Nima qilindi", en: "What was done" } as L, tools: { uz: "Asboblar", en: "Tools" } as L, source: { uz: "Manba", en: "Source" } as L },
  case: {
    back: { uz: "Barcha ishlar", en: "All work" } as L, problem: { uz: "Muammo", en: "Problem" } as L, solution: { uz: "Yechim", en: "Solution" } as L, result: { uz: "Natija", en: "Result" } as L,
    tech: { uz: "Texnologiyalar", en: "Tech" } as L, visit: { uz: "Jonli demoni ochish", en: "Open live demo" } as L, more: { uz: "Batafsil", en: "Case study" } as L, next: { uz: "Keyingi ish", en: "Next project" } as L,
    privateNote: { uz: "Ichki loyiha: havola va kod yopiq.", en: "Private project: link and code are not public." } as L,
    demoNote: { uz: "Demo ma’lumotlar xayoliy.", en: "All demo data is fictional." } as L,
    kind: { demo: { uz: "Shaxsiy mahsulot", en: "Personal product" }, bismuth: { uz: "Bismuth jamoasi", en: "Bismuth team" }, ai: { uz: "AI loyiha", en: "AI project" } } as Record<string, L>,
  },
  form: {
    title: { uz: "Xabar qoldiring", en: "Leave a message" } as L,
    name: { uz: "Ismingiz", en: "Your name" } as L, email: { uz: "Email", en: "Email" } as L, message: { uz: "Xabar", en: "Message" } as L,
    send: { uz: "Yuborish", en: "Send" } as L, sending: { uz: "Yuborilmoqda…", en: "Sending…" } as L,
    ok: { uz: "Rahmat! Xabaringiz yetib keldi, tez orada javob yozaman.", en: "Thank you! Your message arrived, I will reply soon." } as L,
    errors: {
      invalid: { uz: "Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring (xabar kamida 10 belgi).", en: "Please fill in all fields correctly (message: at least 10 characters)." },
      email: { uz: "Email manzili noto‘g‘ri ko‘rinadi.", en: "That email address looks invalid." },
      rate: { uz: "Juda ko‘p urinish. Birozdan keyin qayta urinib ko‘ring.", en: "Too many attempts. Please try again in a little while." },
      server: { uz: "Xatolik yuz berdi. Keyinroq urinib ko‘ring yoki email orqali yozing.", en: "Something went wrong. Try again later or email me directly." },
    } as Record<string, L>,
  },
  cv: {
    title: { uz: "Rezyume", en: "Résumé" } as L, print: { uz: "PDF sifatida saqlash", en: "Save as PDF" } as L, back: { uz: "Bosh sahifa", en: "Home" } as L,
    summary: { uz: "Qisqacha", en: "Summary" } as L, experience: { uz: "Tajriba", en: "Experience" } as L, projects: { uz: "Loyihalar", en: "Projects" } as L, skills: { uz: "Ko‘nikmalar", en: "Skills" } as L, info: { uz: "Ma’lumot", en: "Details" } as L,
    role: { uz: "Frontend dasturchi (amalda full-stack)", en: "Frontend developer (full-stack in practice)" } as L,
    period: { uz: "2026-fevraldan hozirgacha", en: "February 2026 to present" } as L,
    exp: [
      { uz: "Tender sayti: interaktiv 3D sahna, uch tilli (RU · UZ · EN) interfeys.", en: "Tender site: an interactive 3D scene and a three-language (RU · UZ · EN) interface." },
      { uz: "Admin panel: dashboard, trafik, materiallar, media, SEO, reklama, foydalanuvchilar.", en: "Admin panel: dashboard, traffic, materials, media, SEO, ads and users." },
      { uz: "Platformaning to‘rt moduli: Broker, Ombor, Tashuv (bosqichli ariza va buyurtma formalari) va Bojxona kalkulyatori.", en: "Four platform modules: Broker, Warehouse, Transport (stepped request and order forms) and the Customs calculator." },
    ] as L[],
    maab: { name: "Maab Academy", period: { uz: "2025-iyundan noyabrgacha (~6 oy)", en: "June to November 2025 (~6 months)" } as L,
      exp: [{ uz: "Maab Academy uchun CRM tizimini noldan qurdim.", en: "Built a CRM system for Maab Academy from scratch." }] as L[] },
  },
  adminNav: { uz: "Admin", en: "Admin" } as L,
};





export const imgSize: Record<string, [number, number]> = {
  "/img/admin.webp": [1400, 875], "/img/eyzer.webp": [758, 780], "/img/hikari.webp": [1400, 666], "/img/kitobxona.webp": [1400, 612], "/img/lynx.webp": [1448, 1086],
  "/img/noir.webp": [1400, 612], "/img/tender.webp": [1400, 875], "/img/transport.webp": [1400, 875], "/img/yomi.webp": [1400, 666],
};

type Case = { problem: L; solution: L[]; result: L[]; tech: string[] };
const l = (uz: string, en: string): L => ({ uz, en });
/** Case studies: problem -> solution -> result. Built only from facts already on the site and in the repo README. */
export const cases: Record<string, Case> = {
  noir: {
    problem: l("Kiyim onlayn do‘koni ko‘p qismdan iborat: variantlar, savat, to‘lov va buyurtma holati birgalikda, bir necha tilda ishlashi kerak.", "A clothing store has many moving parts: variants, cart, payment and order status must work together, in several languages."),
    solution: [l("Rang × o‘lcham variantlari, savat va checkout.", "Colour × size variants, cart and checkout."), l("Mock to‘lov shlyuzi bitta oqim ortida: keyin Click yoki Payme ulash mumkin.", "A mock payment gateway behind one flow, so Click or Payme can be plugged in later."), l("Buyurtma kuzatuvi, kuponlar va sharhlar.", "Order tracking, coupons and reviews."), l("To‘liq admin panel; ma’lumotlar SQLite’da (node:sqlite), birinchi ishga tushishda yaratiladi.", "A full admin panel; data lives in SQLite (node:sqlite), created on first run.")],
    result: [l("Bitta buyruq bilan ishga tushadigan to‘liq do‘kon: uz · ru · en, yorug‘ va qorong‘i mavzu, mobil va desktop.", "A complete store that starts with one command: uz · ru · en, light and dark theme, mobile and desktop."), l("Docker orqali joylashtirishga tayyor.", "Ready to deploy with Docker.")],
    tech: ["Next.js 16", "TypeScript", "Tailwind 4", "SQLite"],
  },
  hikari: {
    problem: l("Anime va serial tomosha qilish uchun pleyer qaysi joyda to‘xtaganingizni eslab qolishi, subtitr ko‘rsatishi va introni o‘tkazib yuborishi kerak.", "Watching anime and series needs a player that remembers where you stopped, shows subtitles and skips the intro."),
    solution: [l("O‘zim yozgan pleyer: subtitr, introni o‘tkazish, davom ettirish.", "A hand-built player: subtitles, skip intro, resume."), l("Chiqish jadvali va “Mening ro‘yxatim”.", "A release schedule and a personal list."), l("Har qism uchun video havola (mp4/HLS) va admin panel.", "A video URL (mp4/HLS) per episode and an admin panel.")],
    result: [l("Anime, kino va serial uchun to‘liq platforma demosi, uch tilda.", "A full demo platform for anime, movies and series, in three languages."), l("Haqiqiy video manbasini faqat sozlama orqali ulash mumkin.", "A real video source can be connected through configuration only.")],
    tech: ["Next.js 16", "TypeScript", "Custom player", "SQLite"],
  },
  yomi: {
    problem: l("Tarjima qilingan manga va manxvani o‘zbek tilida qulay o‘qish, hamda tayyor boblarni tashqi tizimdan avtomatik qabul qilish kerak edi.", "Translated manga and manhwa needed a comfortable Uzbek reader, and a way to receive finished chapters from external pipelines automatically."),
    solution: [l("O‘ngdan-chapga sahifalar va webtoon lentasi.", "Right-to-left pages and a webtoon strip."), l("Tarjima navbati va admin panel.", "A translation queue and an admin panel."), l("POST /api/ingest: tayyor bob kalit (x-api-key) bilan har qanday konveyerdan, jumladan Eyzer’dan, qabul qilinadi.", "POST /api/ingest: a finished chapter arrives from any pipeline, Eyzer included, protected by an x-api-key.")],
    result: [l("Tarjima konveyeri va o‘qish sayti bir-biriga ulangan.", "The translation pipeline and the reader are connected."), l("Faqat huquqi bor kontentni joylashtirish kerak; demo ma’lumotlar xayoliy.", "Only content you have the rights to should be hosted; demo data is fictional.")],
    tech: ["Next.js 16", "TypeScript", "Ingest API", "SQLite"],
  },
  kitobxona: {
    problem: l("Qog‘oz, elektron va audiokitob uchun alohida narx va formatlar bitta do‘konda qulay ishlashi kerak edi.", "Paper, e-book and audiobook formats, each with its own price, had to live comfortably in one store."),
    solution: [l("Har bir kitob uchun formatlar va narxlar.", "Per-book formats and prices."), l("3D muqovalar, o‘qish rejimi (e-reader) va audio pleyer.", "3D covers, a reading mode (e-reader) and an audio player."), l("Shaxsiy kutubxona va admin panel.", "A personal library and an admin panel.")],
    result: [l("Kitob do‘koni va o‘qish tajribasini birlashtirgan to‘liq demo, uch tilda.", "A full demo combining a book store and a reading experience, in three languages.")],
    tech: ["Next.js 16", "TypeScript", "E-reader", "SQLite"],
  },
  "bismuth-core": {
    problem: l("Jamoaga tender uchun o‘zini ko‘rsatadigan taqdimot sayti kerak edi.", "The team needed a showcase site to present itself for a tender."),
    solution: [l("Interaktiv 3D sahna.", "An interactive 3D scene."), l("Uch tilli (RU · UZ · EN) interfeys.", "A three-language (RU · UZ · EN) interface.")],
    result: [l("Jamoa tenderi uchun tayyor taqdimot sayti.", "A finished showcase site for the team's tender.")],
    tech: ["Next.js", "3D", "RU · UZ · EN"],
  },
  "bismuth-admin": {
    problem: l("Kontent portalini boshqarish uchun bitta panel kerak edi.", "A content portal needed a single panel to manage it."),
    solution: [l("Dashboard va trafik ko‘rsatkichlari.", "A dashboard and traffic overview."), l("Materiallar, media va SEO boshqaruvi.", "Materials, media and SEO management."), l("Reklama va foydalanuvchilar bo‘limlari.", "Ads and users sections.")],
    result: [l("Portalning kundalik boshqaruvi bitta admin panelda jamlangan.", "Day-to-day portal management gathered in one admin panel.")],
    tech: ["React", "Dashboard", "CMS"],
  },
  "bismuth-platform": {
    problem: l("Platformada bir nechta alohida yo‘nalish bor: broker, ombor, transport va bojxona hisobi. Har biri o‘z rollari, ma’lumotlari va oqimiga ega, foydalanuvchiga esa bitta tizimdek ko‘rinishi kerak edi.", "The platform has several separate directions: broker, warehouse, transport and customs calculation. Each has its own roles, data and flow, yet it had to feel like one system to the user."),
    solution: [l("Broker moduli.", "The Broker module."), l("Ombor moduli: bosqichli ariza (shartlar, yuk pasporti, tasdiq).", "The Warehouse module: a stepped request (terms, cargo passport, confirmation)."), l("Tashuv (Transport) moduli: bosqichli buyurtma formasi va takliflar.", "The Transport module: a stepped order form and offers."), l("Bojxona kalkulyatori va AI klassifikatsiyasi.", "The Customs calculator and AI classification.")],
    result: [l("Platformaning to‘rt moduli bitta interfeysda ishlaydi.", "All four platform modules work in one interface.")],
    tech: ["Next.js", "React", "TypeScript", "API"],
  },
  eyzer: {
    problem: l("Kundalik ishlar (musiqa, kino, kitob, tarjima) uchun bitta ovozli yordamchi kerak edi.", "I wanted one voice assistant for daily tasks: music, cinema, books and translation."),
    solution: [l("Ovozli boshqaruv va HUD interfeys.", "Voice control and a HUD interface."), l("Musiqa, kino, kitob va tarjima ko‘nikmalari.", "Skills for music, cinema, books and translation.")],
    result: [l("Ovoz bilan boshqariladigan shaxsiy AI yordamchi.", "A personal AI assistant controlled by voice.")],
    tech: ["Voice", "HUD", "Assistant"],
  },
  "uzbek-speech": {
    problem: l("O‘zbek tili uchun sifatli nutq sintezi va tanish tizimlari kam.", "High-quality speech synthesis and recognition for Uzbek are scarce."),
    solution: [l("Ovozli datasetlar tayyorlash.", "Preparing voice datasets."), l("Modellarni fine-tuning qilish (F5-TTS).", "Fine-tuning models (F5-TTS)."), l("Sifatni quloq bilan tekshirish.", "Quality checks by ear.")],
    result: [l("TTS va STT bo‘yicha davom etayotgan ish.", "Ongoing work on TTS and STT.")],
    tech: ["TTS", "STT", "F5-TTS", "Python"],
  },
  "manga-book-translator": {
    problem: l("Manga va kitoblarni o‘zbek tilida o‘qish uchun tarjima qo‘lda juda sekin.", "Translating manga and books into Uzbek by hand is slow."),
    solution: [l("Manga sahifalarini o‘zbekchalashtiradigan brauzer kengaytmasi.", "A browser extension that localises manga pages into Uzbek."), l("Kitoblar uchun tarjima konveyeri (uz ⇄ ru ⇄ en).", "A translation pipeline for books (uz ⇄ ru ⇄ en).")],
    result: [l("Tarjima jarayoni yengillashgan; tayyor boblar YOMI o‘qish saytiga yuboriladi.", "A lighter translation workflow; finished chapters can flow into the YOMI reader.")],
    tech: ["uz ⇄ ru ⇄ en", "Browser extension", "Python"],
  },
};

export type CaseItem = { slug: string; kind: "demo" | "bismuth" | "ai"; name: string; img?: string; tags: string[]; url?: string; hue?: number; desc: L } & Case;
export function allCases(): CaseItem[] {
  const out: CaseItem[] = [];
  for (const d of demos) out.push({ slug: d.slug, kind: "demo", name: d.name, img: d.img, tags: d.tags, url: d.url, desc: d.desc, ...cases[d.slug] });
  for (const w of work) out.push({ slug: w.slug, kind: "bismuth", name: w.name, img: w.img, tags: w.tags, desc: w.desc, ...cases[w.slug] });
  for (const a of ai) if (cases[a.slug]) out.push({ slug: a.slug, kind: "ai", name: a.name, img: "img" in a ? (a.img as string) : undefined, tags: a.tags, hue: "hue" in a ? (a.hue as number) : undefined, desc: a.desc, ...cases[a.slug] });
  return out;
}
export const caseSlugs = () => allCases().map((c) => c.slug);
