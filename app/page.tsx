import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatRail } from "@/components/StatRail";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { ProcessStack } from "@/components/ProcessStack";
import { Transformations } from "@/components/Transformations";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Journal } from "@/components/Journal";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

/*
  Section order and anchors are unchanged from the previous build.
  Each section uses a different layout family, in this order:
  full-bleed media, stat rail, editorial split, bento, sticky stack,
  interactive compare, quote switcher, asymmetric panel, accordion,
  index list, form split.
*/
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 max-w-full overflow-x-clip">
        <Hero />
        <StatRail />
        <About />
        <Services />
        <ProcessStack />
        <Transformations />
        <Testimonials />
        <Pricing />
        <Faq />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
