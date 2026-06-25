import { Facebook, MessageCircle, PhoneCall } from "lucide-react";
import { company } from "@/lib/site";

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/96 p-3 shadow-[0_-12px_30px_rgba(15,23,42,0.12)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-[24rem] grid-cols-3 gap-2">
        <a href={company.phoneHref} className="btn-primary min-h-12 w-full min-w-0 px-2 text-sm" aria-label="Sună acum">
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
          Sună
        </a>
        <a
          href={company.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary min-h-12 w-full min-w-0 px-2 text-sm"
          aria-label="WhatsApp"
        >
          <MessageCircle className="h-5 w-5 text-blue-600" aria-hidden="true" />
          WA
        </a>
        <a
          href={company.facebookHref}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary min-h-12 w-full min-w-0 px-2 text-sm"
          aria-label="Facebook"
        >
          <Facebook className="h-5 w-5 text-blue-600" aria-hidden="true" />
          FB
        </a>
      </div>
    </div>
  );
}
