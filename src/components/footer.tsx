
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import Link from "next/link";
import { Facebook, Youtube } from "lucide-react";

export function Footer() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-6 py-8">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h4 className="font-bold text-lg mb-2">{t.site.name}</h4>
            <p className="text-sm text-gray-400">{t.site.tagline}</p>
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white"><Facebook /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Youtube /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">{t.footer.quickLinks}</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="/#about" className="text-gray-400 hover:text-white">{t.nav.about}</Link></li>
              <li><Link href="/members" className="text-gray-400 hover:text-white">{t.footer.members}</Link></li>
              <li><Link href="/events" className="text-gray-400 hover:text-white">{t.nav.pastEvents}</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-bold text-lg mb-2">{t.footer.utility}</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="/accounts" className="text-gray-400 hover:text-white">{t.footer.accountDetails}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <p className="mt-1">{t.footer.developedBy}</p>
        </div>
      </div>
    </footer>
  );
}
