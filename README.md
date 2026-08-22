# CoachMate — strona trenera personalnego

Nowoczesna, responsywna strona marketingowa trenera personalnego zbudowana na:

- Next.js (App Router)
- TypeScript
- Tailwind CSS

Projekt jest gotowy do uruchomienia lokalnie i wdrożenia.

## ✨ Najważniejsze funkcje

- Sticky navbar (jedna linia na desktopie, pełnoekranowe menu na mobile) ze wskaźnikiem postępu czytania
- Sekcje: Hero, O mnie, Usługi, Jak to działa, Metamorfozy, Opinie, Cennik, FAQ, Blog, Kontakt
- Hero pełnoekranowe ze zdjęciem, maskowanym wejściem nagłówka i paralaksą przy scrollu
- Metamorfozy: suwak przed/po obsługiwany myszą, dotykiem i klawiaturą
- Jak to działa: sekcja typu sticky stack (karty przypinają się i cofają przy scrollu)
- Blog: indeks edytorski z podglądem zdjęcia podążającym za kursorem (desktop)
- Formularz kontaktowy z walidacją po stronie klienta
- Mock API endpoint: `POST /api/contact`
- Tryb jasny i ciemny z zapisem preferencji w `localStorage`, bez mignięcia przy starcie
- Pełne wsparcie `prefers-reduced-motion`
- SEO (`metadata`, Open Graph)
- Dostępność: semantyczny HTML, poprawna hierarchia nagłówków, `aria-*`, widoczny focus, kontrast WCAG AA w obu trybach

## 🎨 Design

- **Typografia:** Anton (display, wersaliki) + Geist (tekst) + Geist Mono (etykiety, liczby)
- **Kolory:** near-black / bone jako tło, jeden akcent (volt) w obu trybach
- **Kształt:** brak zaokrągleń, konsekwentnie w całym projekcie
- **Animacja:** Motion (`motion/react`), wartości ruchu poza cyklem renderowania Reacta
- **Ikony:** Phosphor Icons, bez ręcznie rysowanych SVG

### Uwaga o polskich znakach w Anton

Anton umieszcza akcenty powyżej wysokości wersalików, a przeglądarka przycina
ink overflow sąsiednią linią. Przy `line-height` poniżej ok. 1.14 znika kreska
w Ó, a ogonki Ą i Ę nachodzą na kolejny wiersz aż do ok. 1.28. Dlatego
`.display-lg` i `.display-md` mają `leading-[1.28]`. Hero (`.display-xl`) może
zostać ciasne, bo każdy wiersz jest osobnym blokiem z zapasem na akcenty.
Zmieniając skalę display, sprawdź nagłówek zawierający Ó oraz Ą lub Ę.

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
│   ├── globals.css          tokeny kolorów, skala display, spacing
│   ├── layout.tsx           fonty, metadata, bootstrap motywu
│   └── page.tsx             kolejność sekcji
├── components/
│   ├── Navbar.tsx           Hero.tsx        StatRail.tsx
│   ├── About.tsx            Services.tsx    ProcessStack.tsx
│   ├── Transformations.tsx  Testimonials.tsx
│   ├── Pricing.tsx          Faq.tsx         Journal.tsx
│   ├── Contact.tsx          ContactForm.tsx Footer.tsx
│   ├── Button.tsx           Reveal.tsx      ThemeToggle.tsx
├── lib/
│   ├── content.ts           cała treść i adresy zdjęć
│   ├── hash-nav.ts          use-media-query.ts
│   ├── types.ts             utils.ts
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
- **Zdjęcia metamorfoz w `lib/content.ts` to placeholdery.** To zdjęcia stockowe,
  a nie prawdziwe pary przed/po, więc dwie strony suwaka pokazują różne osoby.
  Przed publikacją podmień je na realne zdjęcia podopiecznych: dwie klatki tej
  samej osoby, ta sama poza, światło i tło, format poziomy 1400x960.
- Pozostałe zdjęcia również pochodzą z Unsplash i są materiałem zastępczym.
