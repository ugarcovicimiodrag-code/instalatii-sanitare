import Image from "next/image";
import { Facebook, MessageCircle, PhoneCall } from "lucide-react";
import { company, navItems } from "@/lib/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 shadow-[0_16px_45px_rgba(2,6,23,0.28)] backdrop-blur-xl">
      <nav
        className="section-shell flex min-h-20 items-center justify-between gap-5"
        aria-label="Navigare principală"
      >
        <a href="#acasa" className="group flex items-center gap-3" aria-label="Acasă">
          <Image
            src={company.logoSrc}
            alt="Logo Mihai Instalații Sanitare"
            width={56}
            height={56}
            priority
            className="h-12 w-12 rounded-lg bg-white object-contain p-1 shadow-sm"
          />
          <span className="leading-tight">
            <span className="block text-xl font-black tracking-normal text-white">
              Instalații sanitare
            </span>
            <span className="hidden text-sm font-semibold text-blue-100/85 sm:block">
              Profesionale în Reșița
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href={company.phoneHref} className="btn-primary px-5" aria-label="Sună acum">
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            Sună acum
          </a>
          <a
            href={company.whatsappHref}
            className="btn-secondary px-5"
            target="_blank"
            rel="noreferrer"
            aria-label="Contactează pe WhatsApp"
          >
            <MessageCircle className="h-5 w-5 text-blue-600" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={company.facebookHref}
            className="btn-secondary h-12 w-12 px-0"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            title="Facebook"
          >
            <Facebook className="h-5 w-5 text-blue-600" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
