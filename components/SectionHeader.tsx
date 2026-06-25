import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  text: string;
  tone?: "light" | "dark";
  children?: ReactNode;
};

export function SectionHeader({ eyebrow, title, text, tone = "light", children }: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <Reveal className="mx-auto mb-10 max-w-3xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className={
          isDark
            ? "mt-4 text-3xl font-black tracking-normal text-white sm:text-4xl"
            : "mt-4 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl"
        }
      >
        {title}
      </h2>
      <p className={isDark ? "mt-4 text-lg leading-8 text-slate-300" : "mt-4 text-lg leading-8 text-slate-600"}>
        {text}
      </p>
      {children}
    </Reveal>
  );
}
