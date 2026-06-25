import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const testimonials = [
  {
    name: "Mihai P.",
    text: "Am apelat pentru o scurgere la baie. Mihai a răspuns rapid, a explicat problema și a rezolvat curat."
  },
  {
    name: "Andreea M.",
    text: "Montajul pentru chiuvetă și baterie a ieșit foarte bine. Mi-a plăcut că prețul a fost clar de la început."
  },
  {
    name: "Radu S.",
    text: "Seriozitate și punctualitate. Am primit recomandări bune pentru materiale și lucrarea arată profesionist."
  },
  {
    name: "Elena C.",
    text: "Am trimis poze pe WhatsApp, apoi am stabilit rapid intervenția. Recomand pentru lucrări sanitare în Reșița."
  },
  {
    name: "Daniel T.",
    text: "Desfundare făcută repede, fără mizerie lăsată în urmă. Comunicare foarte bună."
  }
];

export function Testimonials() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Recenzii"
          title="Ce spun clienții după lucrări."
          text="Feedback despre intervenții rapide, montaj curat, prețuri clare și comunicare bună."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.04} className="card-premium p-6">
              <div className="flex gap-1 text-blue-600" aria-label="5 stele">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-5 leading-7 text-slate-700">“{testimonial.text}”</p>
              <p className="mt-5 text-sm font-black text-slate-950">{testimonial.name}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
