import Image from "next/image";
import { CheckCircle2, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import { company } from "@/lib/site";

const trustItems = [
  "Intervenții rapide",
  "Prețuri corecte",
  "Garanție pentru lucrări",
  "Profesionalism"
];

export function Hero() {
  return (
    <section
      id="acasa"
      className="relative isolate overflow-hidden bg-slate-950"
    >
      <Image
        src="/images/hero-bathroom.png"
        alt="Instalator sanitar lucrând într-o baie modernă din Reșița"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,0.9)_0%,rgba(15,23,42,0.76)_43%,rgba(15,23,42,0.24)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,6,23,0.16),rgba(2,6,23,0.72))]" />

      <div className="section-shell flex min-h-[min(640px,calc(100svh-8rem))] items-center py-12 sm:py-14 lg:py-16">
        <div className="w-full min-w-0 max-w-3xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-blue-100 shadow-sm backdrop-blur">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Instalator sanitar în Reșița
          </span>
          <h1 className="mt-6 text-4xl font-black tracking-normal text-white sm:text-5xl lg:text-6xl">
            {company.serviceTitle}
          </h1>
          <p className="mt-6 max-w-[22rem] text-lg leading-8 text-slate-100 sm:max-w-2xl sm:text-xl">
            Intervenții rapide, lucrări de calitate și soluții complete pentru locuințe și firme.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={company.phoneHref}
              className="btn-primary w-full max-w-[22rem] text-lg sm:w-auto"
              aria-label="Sună acum"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              Sună acum
            </a>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full max-w-[22rem] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/95 px-6 py-3 text-lg font-bold text-slate-950 shadow-sm transition hover:bg-blue-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:w-auto"
              aria-label="Contact pe WhatsApp"
            >
              <MessageCircle className="h-5 w-5 text-blue-600" aria-hidden="true" />
              Contact pe WhatsApp
            </a>
          </div>

          <div className="mt-7 grid max-w-[22rem] gap-3 sm:max-w-none sm:grid-cols-2">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-200" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
