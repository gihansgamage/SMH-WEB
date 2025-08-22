
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import Link from "next/link";
import { Facebook, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./logo";

export function Footer() {
  const { language } = useLanguage();
  const t = content[language].footer;
  const contact = content[language].contact;

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm">{t.description}</p>
            <p className="text-xs">{t.regNo}</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">{t.contactUs}</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-1 shrink-0" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 shrink-0" />
                <a href={`tel:${contact.tel}`} className="hover:underline">{contact.tel}</a>
              </li>
               <li className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 shrink-0" />
                <a href={`https://wa.me/${contact.whatsapp.replace(/\s/g, '')}`} className="hover:underline" target="_blank" rel="noopener noreferrer">{contact.whatsapp}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">{t.followUs}</h3>
            <div className="flex space-x-4">
              <Link href="#" className="hover:opacity-80 transition-opacity">
                <Facebook className="h-8 w-8" />
                <span className="sr-only">Facebook</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-secondary-foreground/20 pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
