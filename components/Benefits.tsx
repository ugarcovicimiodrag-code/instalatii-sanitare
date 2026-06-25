import { Award, BadgeCheck, Clock, Gem, Handshake, ShieldCheck, WalletCards } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const benefits = [
  { title: "Experiență", icon: Award },
  { title: "Profesionalism", icon: Handshake },
  { title: "Intervenții rapide", icon: Clock },
  { title: "Soluții durabile", icon: ShieldCheck },
  { title: "Materiale de calitate", icon: Gem },
  { title: "Garanție", icon: BadgeCheck },
  { title: "Prețuri transparente", icon: WalletCards }
];

export function Benefits() {
  return (
    <section id="despre" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="De ce să alegi serviciile"
          title="Lucrări făcute corect, cu explicații clare și responsabilitate."
          text="Pentru instalații sanitare în Reșița, diferența se vede în detalii: diagnostic, materiale, montaj și verificarea finală."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={index * 0.04} className="card-premium p-5">
                <Icon className="h-7 w-7 text-blue-600" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-black text-slate-950">{benefit.title}</h3>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
