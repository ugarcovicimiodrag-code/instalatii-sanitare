import { Benefits } from "@/components/Benefits";
import { Contact } from "@/components/Contact";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { company } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CTA
          title="Ai nevoie de un instalator în Reșița?"
          text={`Discută direct cu ${company.contactName} și primești rapid o estimare pentru lucrarea ta.`}
          variant="light"
        />
        <Benefits />
        <Process />
        <CTA
          title="O lucrare bună începe cu un telefon."
          text="Sună acum sau trimite fotografii pe WhatsApp pentru detalii clare."
          variant="blue"
        />
        <Gallery />
        <Testimonials />
        <CTA
          title="Solicită o ofertă pentru instalații sanitare."
          text="Pentru montaj, reparații sau intervenții rapide, răspundem prompt în Reșița."
          variant="light"
        />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </>
  );
}
