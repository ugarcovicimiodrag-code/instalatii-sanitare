import { MessageCircle } from "lucide-react";
import { company } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={company.whatsappHref}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-5 z-50 hidden h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-lift transition hover:scale-105 hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 md:flex"
      aria-label="Scrie pe WhatsApp"
    >
      <MessageCircle className="h-8 w-8" aria-hidden="true" />
    </a>
  );
}
