import type {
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

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "O mnie", href: "#o-mnie" },
  { label: "Usługi", href: "#uslugi" },
  { label: "Opinie", href: "#opinie" },
  { label: "Cennik", href: "#cennik" },
  { label: "Blog", href: "#blog" },
  { label: "Kontakt", href: "#kontakt" },
];

export const trustMetrics: TrustMetric[] = [
  { label: "Zadowolonych podopiecznych", value: "380+" },
  { label: "Lat doświadczenia", value: "10" },
  { label: "Certyfikaty i szkolenia", value: "14" },
];

export const services: Service[] = [
  {
    title: "Trening indywidualny",
    description:
      "Spersonalizowane jednostki treningowe 1:1 na siłowni lub w studio, z pełną korekcją techniki.",
    priceFrom: "149",
  },
  {
    title: "Plan treningowy online",
    description:
      "Plan dopasowany do Twojego celu, sprzętu i grafiku, aktualizowany co 4 tygodnie.",
    priceFrom: "199",
  },
  {
    title: "Diet coaching",
    description:
      "Praktyczne wsparcie żywieniowe bez restrykcji: nawyki, jadłospis i regularne konsultacje.",
    priceFrom: "179",
  },
  {
    title: "Konsultacje 1:1",
    description:
      "Jednorazowa konsultacja strategiczna: analiza błędów, plan działania i konkretne rekomendacje.",
    priceFrom: "129",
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
      "Pierwszy raz schudłam bez efektu jojo. Plan był prosty, realny i idealnie dopasowany do pracy i dzieci.",
    rating: 5,
  },
  {
    name: "Michał, 29 lat",
    result: "+7 kg masy mięśniowej",
    quote:
      "W końcu wiem jak trenować mądrze. Technika, regeneracja i dieta weszły mi w nawyk.",
    rating: 5,
  },
  {
    name: "Joanna, 41 lat",
    result: "Lepsza sylwetka i brak bólu pleców",
    quote:
      "Po 3 miesiącach wróciła energia i pewność siebie. Treningi są wymagające, ale świetnie prowadzone.",
    rating: 5,
  },
];

export const transformations: Transformation[] = [
  {
    name: "Przemek",
    beforeImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1579758682665-53a1a614eea6?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Magda",
    beforeImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Łukasz",
    beforeImage:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=900&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1669322779651-5ca89652492e?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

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
      "Plan treningowy + korekty",
      "Diet coaching i kontrola postępów",
      "4 konsultacje online / miesiąc",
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
      "Sprawdź, co najczęściej blokuje spadek tkanki tłuszczowej i jak poprawić wyniki bez radykalnych diet.",
    date: "12 marca 2026",
    readTime: "6 min",
    category: "Redukcja",
  },
  {
    title: "Plan treningowy dla zabieganych: 3 dni, realne efekty",
    excerpt:
      "Minimum skutecznego planu treningowego dla osób, które mają napięty grafik i chcą trenować mądrze.",
    date: "3 marca 2026",
    readTime: "8 min",
    category: "Trening",
  },
  {
    title: "Jak zbudować zdrowe nawyki żywieniowe na lata",
    excerpt:
      "Praktyczne wskazówki, dzięki którym utrzymasz formę bez liczenia każdej kalorii i ciągłych wyrzeczeń.",
    date: "20 lutego 2026",
    readTime: "7 min",
    category: "Odżywianie",
  },
];
