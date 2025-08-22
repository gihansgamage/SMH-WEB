
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";

export function Logo() {
  const { language } = useLanguage();
  const t = content[language].site;

  return (
    <Link href="/" className="flex items-center space-x-3">
      <Image src="/logo.png" alt="Logo" width={48} height={48} className="rounded-full object-cover" />
       <div>
        <h1 className="text-xl font-bold text-gray-900">{t.name}</h1>
        <p className="text-xs text-gray-500">{t.tagline}</p>
      </div>
    </Link>
  );
}
