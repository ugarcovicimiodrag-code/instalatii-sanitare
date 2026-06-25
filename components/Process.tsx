import { ClipboardCheck, Home, MessageCircle, Wrench } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { company } from "@/lib/site";

const steps = [
  {
    title: "Ne contactezi",
    text: "Telefonic sau pe WhatsApp, cu detalii despre lucrare.",
    icon: MessageCircle
  },
  {
    title: "Stabilim detaliile",
    text: "Discutăm problema, locația, urgența și pașii următori.",
    icon: ClipboardCheck
  },
  {
    title: "Venim la locație",
    text: `${company.contactName} ajunge la adresa stabilită în Reșița.`,
    icon: Home
  },
  {
    title: "Executăm lucrarea",
    text: "Lucrare profesională, verificată și explicată la final.",
    icon: Wrench
  }
];

export function Process() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Cum lucrăm"
          title="Proces simplu, rapid și fără complicații."
          text="Totul este gândit ca vizitatorul să poată trece de la problemă la programare în câteva minute."
        />

        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.05} className="card-premium relative p-6">
                <span className="text-sm font-black text-blue-600">0{index + 1}</span>
                <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-black text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{step.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
