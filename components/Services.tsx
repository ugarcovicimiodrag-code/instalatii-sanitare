import {
  Bath,
  Droplets,
  Flame,
  Pipette,
  ShowerHead,
  Waves,
  Toilet,
  Wrench,
  Zap
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const services = [
  {
    title: "Reparații instalații sanitare",
    text: "Intervenții pentru pierderi, scurgeri, robineți, racorduri și instalații defecte.",
    icon: Wrench
  },
  {
    title: "Montaj baterii",
    text: "Montaj curat pentru baterii de baie, bucătărie, cadă sau duș.",
    icon: Droplets
  },
  {
    title: "Montaj chiuvete",
    text: "Instalare chiuvete, lavoare, sifoane și racorduri cu finisaj îngrijit.",
    icon: Waves
  },
  {
    title: "Montaj WC",
    text: "Montaj vas WC, rezervor, clapetă, racorduri și etanșări corecte.",
    icon: Toilet
  },
  {
    title: "Montaj cabine de duș",
    text: "Asamblare, racordare și verificare pentru cabine de duș și căzi.",
    icon: ShowerHead
  },
  {
    title: "Înlocuire țevi",
    text: "Soluții pentru instalații vechi, trasee noi și materiale potrivite lucrării.",
    icon: Pipette
  },
  {
    title: "Desfundări",
    text: "Desfundări pentru scurgeri, sifoane, coloane și trasee sanitare înfundate.",
    icon: Zap
  },
  {
    title: "Montaj centrale termice",
    text: "Racordări și lucrări conexe pentru montaj centrale termice în Reșița.",
    icon: Flame
  },
  {
    title: "Instalații sanitare complete",
    text: "Lucrări complete pentru apartamente, case, spații comerciale și renovări.",
    icon: Bath
  }
];

export function Services() {
  return (
    <section id="servicii" className="py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Servicii"
          title="Tot ce ai nevoie pentru instalații sanitare, într-un singur loc."
          text="Acoperim lucrări mici, intervenții urgente și proiecte complete pentru locuințe sau firme din Reșița."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.title}
                delay={index * 0.03}
                className="card-premium group p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-black text-slate-950">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
