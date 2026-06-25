import Image from "next/image";
import { Facebook, MessageCircle, PhoneCall } from "lucide-react";
import { company, navItems } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-10">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={company.logoSrc}
              alt="Logo Mihai Instalații Sanitare"
              width={64}
              height={64}
              className="h-14 w-14 rounded-lg border border-slate-100 bg-white object-contain shadow-sm"
            />
            <div>
              <p className="text-xl font-black text-slate-950">{company.name}</p>
              <p className="text-sm font-semibold text-slate-500">
                {company.contactName} · {company.city}
              </p>
            </div>
          </div>
          <a href={company.phoneHref} className="mt-5 inline-flex items-center gap-2 font-black text-slate-950">
            <PhoneCall className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
        </div>

        <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-600">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-blue-600">
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={company.facebookHref}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
            aria-label="Facebook"
          >
            <Facebook className="h-5 w-5 text-blue-600" aria-hidden="true" />
            Facebook
          </a>
        </div>
      </div>
      <div className="section-shell mt-8 border-t border-slate-100 pt-6 text-sm text-slate-500">
        © {new Date().getFullYear()} {company.name}. Toate drepturile rezervate.
      </div>
    </footer>
  );
}
