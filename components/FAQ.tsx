import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/site";

const faqs = [
  {
    question: "În ce zone lucrați?",
    answer:
      "Lucrăm în Reșița și în zone apropiate, în funcție de disponibilitate și tipul lucrării."
  },
  {
    question: "Pot trimite poze pe WhatsApp pentru o estimare?",
    answer:
      "Da. Fotografiile ajută la înțelegerea problemei și la o estimare inițială mai rapidă."
  },
  {
    question: "Faceți intervenții rapide pentru scurgeri?",
    answer: `Da, pentru probleme urgente este recomandat să sunați direct la ${company.phoneDisplay}.`
  },
  {
    question: "Montați baterii, chiuvete și WC-uri?",
    answer:
      "Da. Ne ocupăm de montaj pentru baterii, chiuvete, vase WC, cabine de duș și accesorii sanitare."
  },
  {
    question: "Oferiți garanție pentru lucrări?",
    answer:
      "Da, lucrările sunt realizate responsabil, iar garanția se discută în funcție de tipul intervenției și materialele folosite."
  },
  {
    question: "Lucrați și pentru firme?",
    answer:
      "Da. Se pot realiza lucrări pentru locuințe, spații comerciale, birouri și alte puncte de lucru."
  },
  {
    question: "Faceți desfundări?",
    answer:
      "Da. Putem interveni pentru scurgeri, sifoane, trasee sanitare și alte blocaje uzuale."
  },
  {
    question: "Cum se stabilește prețul?",
    answer:
      "Prețul depinde de problemă, complexitate, materiale și timp. Scopul este să aveți detalii clare înainte de lucrare."
  }
];

export function FAQ() {
  return (
    <section className="py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="FAQ"
          title="Întrebări frecvente înainte să suni."
          text="Răspunsuri rapide pentru cele mai comune situații legate de instalații sanitare în Reșița."
        />

        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.025}>
              <details className="group rounded-lg border border-slate-100 bg-white p-5 shadow-sm open:shadow-soft">
                <summary className="cursor-pointer list-none text-left text-base font-black text-slate-950 marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl leading-none text-blue-600 transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
