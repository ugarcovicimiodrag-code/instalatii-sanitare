import { MessageCircle, PhoneCall } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/site";

type CTAProps = {
  title: string;
  text: string;
  variant: "blue" | "light";
};

export function CTA({ title, text, variant }: CTAProps) {
  const isBlue = variant === "blue";

  return (
    <section className={isBlue ? "bg-blue-600 py-12" : "bg-slate-50 py-12"}>
      <div className="section-shell">
        <Reveal
          className={
            isBlue
              ? "flex flex-col items-start justify-between gap-6 text-white md:flex-row md:items-center"
              : "flex flex-col items-start justify-between gap-6 rounded-lg border border-slate-100 bg-white p-6 shadow-soft md:flex-row md:items-center md:p-8"
          }
        >
          <div className="max-w-2xl">
            <h2
              className={
                isBlue
                  ? "text-3xl font-black tracking-normal text-white"
                  : "text-3xl font-black tracking-normal text-slate-950"
              }
            >
              {title}
            </h2>
            <p className={isBlue ? "mt-3 text-blue-50" : "mt-3 text-slate-600"}>{text}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={company.phoneHref}
              className={isBlue ? "btn-secondary" : "btn-primary"}
              aria-label="Sună acum pentru ofertă"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              Sună acum
            </a>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className={
                isBlue
                  ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white/12 px-6 py-3 text-base font-bold text-white ring-1 ring-white/25 transition hover:bg-white/18 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                  : "btn-secondary"
              }
              aria-label="Solicită o ofertă pe WhatsApp"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
