import type {
  AboutPoint,
  BlogPost,
  FaqItem,
  NavLink,
  PricingPlan,
  Service,
  Step,
  Testimonial,
  Transformation,
  TrustMetric,
} from "@/lib/types";

const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

/** Anchors and labels are unchanged from the previous build: existing links keep working. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "O mnie", href: "#o-mnie" },
  { label: "Usługi", href: "#uslugi" },
  { label: "Opinie", href: "#opinie" },
  { label: "Cennik", href: "#cennik" },
  { label: "Blog", href: "#blog" },
  { label: "Kontakt", href: "#kontakt" },
];

/** One label per intent. Every contact-intent CTA on the page uses this string. */
export const CONTACT_CTA = "Umów konsultację";

export const hero = {
  headline: ["Forma,", "która zostaje"],
  lede: "Trening i żywienie prowadzone na danych, nie na zgadywaniu. Dla zapracowanych, którzy chcą efektu na lata.",
  image: unsplash("1517836357463-d25dfeac3438", 1920, 1280),
  imageAlt: "Sztanga i pozycja startowa martwego ciągu na siłowni",
};

export const trustMetrics: TrustMetric[] = [
  { label: "Zadowolonych podopiecznych", value: "380+" },
  { label: "Lat doświadczenia", value: "10" },
  { label: "Certyfikaty i szkolenia", value: "14" },
];

export const aboutIntro =
  "Od 10 lat prowadzę treningi personalne i współprace online. Łączę naukowe podejście z prostymi rozwiązaniami, które wdrożysz od razu.";

export const aboutImage = {
  src: unsplash("1526506118085-60ce8714f8c5", 900, 1200),
  alt: "Trening podciągania na drążku w hali treningowej",
};

export const aboutPoints: AboutPoint[] = [
  {
    title: "Kwalifikacje",
    text: "Certyfikowany trener personalny i instruktor przygotowania motorycznego.",
  },
  {
    title: "Specjalizacja",
    text: "Redukcja tkanki tłuszczowej, budowa sylwetki i trening funkcjonalny.",
  },
  {
    title: "Wartości",
    text: "Konsekwencja, edukacja i długoterminowe nawyki zamiast chwilowych rozwiązań.",
  },
];

/** Four services, four bento cells. Two carry photography, one carries the accent fill. */
export const services: Service[] = [
  {
    title: "Trening indywidualny",
    description:
      "Spersonalizowane jednostki 1:1 na siłowni lub w studio, z pełną korekcją techniki.",
    priceFrom: "149",
    image: unsplash("1583454110551-21f2fa2afe61", 1200, 800),
    imageAlt: "Podnoszenie hantli ze stojaka",
    tone: "plain",
  },
  {
    title: "Plan treningowy online",
    description:
      "Plan dopasowany do Twojego celu, sprzętu i grafiku, aktualizowany co 4 tygodnie.",
    priceFrom: "199",
    image: unsplash("1534438327276-14e5300c3a48", 900, 1300),
    imageAlt: "Stojak z hantlami na siłowni",
    tone: "plain",
  },
  {
    title: "Diet coaching",
    description:
      "Praktyczne wsparcie żywieniowe bez restrykcji: nawyki, jadłospis i regularne konsultacje.",
    priceFrom: "179",
    tone: "accent",
  },
  {
    title: "Konsultacje 1:1",
    description:
      "Jednorazowa konsultacja strategiczna: analiza błędów i konkretne rekomendacje.",
    priceFrom: "129",
    tone: "plain",
  },
];

export const processSteps: Step[] = [
  {
    title: "Konsultacja",
    description:
      "Poznajemy Twój cel, historię treningową i ograniczenia. Ustalamy realny plan działania.",
  },
  {
    title: "Plan",
    description:
      "Otrzymujesz dopasowany trening i strategię żywieniową, które da się utrzymać na co dzień.",
  },
  {
    title: "Wsparcie i monitoring",
    description:
      "Co tydzień analizujemy postępy, modyfikujemy plan i dbamy o Twoją motywację.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Katarzyna, 34 lata",
    result: "-11 kg w 5 miesięcy",
    quote:
      "Pierwszy raz schudłam bez efektu jojo. Plan był prosty i dopasowany do pracy oraz dzieci.",
  },
  {
    name: "Michał, 29 lat",
    result: "+7 kg masy mięśniowej",
    quote:
      "W końcu wiem jak trenować mądrze. Technika, regeneracja i dieta weszły mi w nawyk.",
  },
  {
    name: "Joanna, 41 lat",
    result: "Koniec z bólem pleców",
    quote:
      "Po 3 miesiącach wróciła energia i pewność siebie. Treningi są wymagające, ale świetnie prowadzone.",
  },
];

/*
  TODO: replace with REAL client before/after photography before launch.
  These are stock training images, not genuine paired transformations, so the two
  sides of each slider are different people. They are matched only on framing and
  context so the comparison reads as a coherent composition.
  Required per client: two frames, same person, same pose, same lighting and
  background, landscape 1400x960.
*/
export const transformations: Transformation[] = [
  {
    name: "Przemek",
    summary: "8 miesięcy, trening siłowy i praca nad nawykami",
    beforeImage: unsplash("1571019614242-c5c5dee9f50b", 1400, 960),
    afterImage: unsplash("1579758682665-53a1a614eea6", 1400, 960),
  },
  {
    name: "Magda",
    summary: "6 miesięcy, redukcja i budowa siły",
    beforeImage: unsplash("1518611012118-696072aa579a", 1400, 960),
    afterImage: unsplash("1594381898411-846e7d193883", 1400, 960),
  },
  {
    name: "Łukasz",
    summary: "10 miesięcy, powrót do formy po przerwie",
    beforeImage: unsplash("1669322779651-5ca89652492e", 1400, 960),
    afterImage: unsplash("1581009146145-b5ef050c2e1e", 1400, 960),
  },
];

export const pricingImage = {
  src: unsplash("1546483875-ad9014c88eba", 1100, 900),
  alt: "Trening z hantlami na ławce",
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Start",
    price: "249 zł / mies.",
    description: "Dla osób rozpoczynających świadomą zmianę sylwetki.",
    features: [
      "Plan treningowy online",
      "Podstawowe zalecenia żywieniowe",
      "1 konsultacja w miesiącu",
      "Kontakt e-mail",
    ],
  },
  {
    name: "Pro",
    price: "499 zł / mies.",
    description:
      "Najlepszy balans między wsparciem a ceną dla większości klientów.",
    features: [
      "Plan treningowy i bieżące korekty",
      "Diet coaching oraz kontrola postępów",
      "4 konsultacje online w miesiącu",
      "Kontakt WhatsApp 5 dni w tygodniu",
    ],
    recommended: true,
  },
  {
    name: "VIP",
    price: "899 zł / mies.",
    description: "Maksymalne wsparcie dla wymagających i zapracowanych.",
    features: [
      "Treningi 1:1 i plan premium",
      "Pełna strategia żywieniowa",
      "Nielimitowane konsultacje",
      "Priorytetowy kontakt 7 dni w tygodniu",
    ],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Czy muszę mieć doświadczenie treningowe?",
    answer:
      "Nie. Program dopasowuję do Twojego poziomu i zaczynamy od fundamentów, tak abyś czuł_a się pewnie i bezpiecznie.",
  },
  {
    question: "Ile treningów tygodniowo potrzebuję?",
    answer:
      "Najczęściej wystarczą 2-4 treningi tygodniowo. Liczy się regularność i jakość, nie maksymalna liczba jednostek.",
  },
  {
    question: "Czy dieta będzie bardzo restrykcyjna?",
    answer:
      "Nie stosuję skrajnych diet. Uczę elastycznego podejścia, które da się utrzymać długoterminowo bez efektu jojo.",
  },
  {
    question: "Jak szybko zobaczę pierwsze efekty?",
    answer:
      "Pierwsze zmiany zwykle pojawiają się po 3-4 tygodniach. Trwałe rezultaty budujemy krok po kroku, bez dróg na skróty.",
  },
  {
    question: "Czy współpraca online jest skuteczna?",
    answer:
      "Tak, jeśli masz plan i regularny monitoring. Dzięki analizie postępów online możesz osiągać świetne wyniki z dowolnego miejsca.",
  },
  {
    question: "Co jeśli mam kontuzję lub ból pleców?",
    answer:
      "Uwzględniam ograniczenia zdrowotne i dobieram bezpieczne ćwiczenia. W razie potrzeby współpracuję z fizjoterapeutą.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "5 najczęstszych błędów na redukcji i jak ich uniknąć",
    excerpt:
      "Co najczęściej blokuje spadek tkanki tłuszczowej i jak poprawić wyniki bez radykalnych diet.",
    date: "12 marca 2026",
    readTime: "6 min",
    category: "Redukcja",
    image: unsplash("1571019613454-1cb2f99b2d8b", 700, 900),
  },
  {
    title: "Plan treningowy dla zabieganych: 3 dni, realne efekty",
    excerpt:
      "Minimum skutecznego planu dla osób, które mają napięty grafik i chcą trenować mądrze.",
    date: "3 marca 2026",
    readTime: "8 min",
    category: "Trening",
    image: unsplash("1541534741688-6078c6bfb5c5", 700, 900),
  },
  {
    title: "Jak zbudować zdrowe nawyki żywieniowe na lata",
    excerpt:
      "Praktyczne wskazówki, dzięki którym utrzymasz formę bez liczenia każdej kalorii.",
    date: "20 lutego 2026",
    readTime: "7 min",
    category: "Odżywianie",
    image: unsplash("1490645935967-10de6ba17061", 700, 900),
  },
];

export const contactDetails = {
  phone: "+48 555 123 456",
  email: "kontakt@coachmate.pl",
  area: "Warszawa i współpraca online w całej Polsce",
  hours: "Odpowiadam od poniedziałku do soboty, zwykle w ciągu 24 godzin.",
  socials: [
    { label: "Instagram", handle: "@coachmate.fit", href: "#" },
    { label: "Facebook", handle: "CoachMate", href: "#" },
    { label: "YouTube", handle: "CoachMate", href: "#" },
  ],
};
