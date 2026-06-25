import { Facebook, MapPin, MessageCircle, PhoneCall, Timer } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { company } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-16 text-white sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Contact"
          title={`Sună acum și discută direct cu ${company.contactName}.`}
          text="Pentru programări, ofertă sau intervenții rapide în Reșița, folosește telefonul, WhatsApp sau Facebook."
          tone="dark"
        />

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="rounded-lg border border-white/10 bg-white/[0.04] p-6 shadow-soft sm:p-8">
            <div className="space-y-6">
              <a
                href={company.phoneHref}
                className="flex items-center gap-4 rounded-lg bg-blue-600 p-5 text-white shadow-lift transition hover:bg-blue-500"
              >
                <PhoneCall className="h-7 w-7 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-bold text-blue-100">Telefon click-to-call</span>
                  <span className="block text-2xl font-black">{company.phoneDisplay}</span>
                </span>
              </a>

              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-lg border border-white/10 bg-white p-5 text-slate-950 shadow-soft transition hover:bg-blue-50"
              >
                <MessageCircle className="h-7 w-7 shrink-0 text-blue-600" aria-hidden="true" />
                <span className="text-lg font-black">Contactează-ne pe WhatsApp</span>
              </a>

              <a
                href={company.facebookHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-lg border border-white/10 bg-white p-5 text-slate-950 shadow-soft transition hover:bg-blue-50"
              >
                <Facebook className="h-7 w-7 shrink-0 text-blue-600" aria-hidden="true" />
                <span className="text-lg font-black">Pagina de Facebook</span>
              </a>

              <div className="grid gap-4">
                <div className="flex gap-3 text-slate-200">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
                  <span>{company.city}, România</span>
                </div>
                <div className="flex gap-3 text-slate-200">
                  <Timer className="mt-1 h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
                  <span>
                    Luni-Vineri: 08:00-18:00
                    <br />
                    Sâmbătă: 08:00-14:00
                    <br />
                    Duminică: Urgențe telefonice
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] shadow-soft">
            <div className="flex h-full min-h-[420px] items-center justify-center bg-[linear-gradient(135deg,rgba(15,23,42,0.28),rgba(37,99,235,0.1)),url('/images/contact-service-area.png')] bg-cover bg-center p-8 text-center">
              <div className="max-w-md rounded-lg border border-white/10 bg-slate-950/82 p-6 backdrop-blur">
                <MapPin className="mx-auto h-9 w-9 text-blue-300" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-black">Intervenții în Reșița și împrejurimi</h3>
                <p className="mt-3 leading-7 text-slate-300">
                  Discută direct cu {company.contactName} pentru programare, estimare și disponibilitate rapidă.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
