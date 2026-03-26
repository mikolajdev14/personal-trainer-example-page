# CoachMate — strona trenera personalnego

Nowoczesna, responsywna strona marketingowa trenera personalnego zbudowana na:

- Next.js (App Router)
- TypeScript
- Tailwind CSS

Projekt jest gotowy do uruchomienia lokalnie i wdrożenia.

## ✨ Najważniejsze funkcje

- Sticky navbar z menu mobilnym i CTA
- Sekcje: Hero, O mnie, Usługi, Jak to działa, Opinie, Metamorfozy, Cennik, FAQ, Blog, Kontakt
- Formularz kontaktowy z walidacją po stronie klienta
- Mock API endpoint: `POST /api/contact`
- Dark mode z zapisem preferencji w `localStorage`
- SEO (`metadata`, Open Graph)
- Dostępność: semantyczny HTML, poprawna hierarchia nagłówków, `aria-*`, focus/keyboard friendly

## 🧱 Stack i wymagania

- Node.js 20+
- npm 10+

## 🚀 Uruchomienie lokalne

```bash
npm install
npm run dev
```

Następnie otwórz:

`http://localhost:3000`

## 📜 Dostępne skrypty

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## 📁 Struktura projektu

```text
trenerPersonalny/
├── app/
│   ├── api/contact/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Button.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── RatingStars.tsx
│   ├── SectionHeading.tsx
│   └── ThemeToggle.tsx
├── lib/
│   ├── content.ts
│   ├── types.ts
│   └── utils.ts
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## 🧪 Szybka weryfikacja przed pushem

```bash
npm run lint
npm run build
```

## ☁️ Jak wrzucić na GitHub

Jeśli repo jeszcze nie jest zainicjalizowane:

```bash
git init
git add .
git commit -m "feat: initial CoachMate website"
git branch -M main
git remote add origin <TWOJ_URL_REPO_GITHUB>
git push -u origin main
```

Jeśli repo już istnieje lokalnie:

```bash
git add .
git commit -m "chore: update README and add gitignore"
git push
```

## 📝 Uwagi

- W `app/layout.tsx` ustawiony jest przykładowy `metadataBase` (`https://coachmate.example.com`) — podmień na realną domenę przy wdrożeniu.
- Linki social to placeholdery (`#`) — podmień na właściwe profile.
