
"use client";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import Image from "next/image";

export function Logo() {
  const { language } = useLanguage();
  const t = content[language].site;

  return (
    <div className="flex items-center gap-2">
       <Image src="/logo.png" alt="Suhanda Mituru Logo" width={40} height={40} className="rounded-full" />
       <div>
        <span className="font-bold text-xl text-primary font-headline">{t.name}</span>
        <p className="text-xs text-muted-foreground">{t.tagline}</p>
      </div>
    </div>
  );
}
