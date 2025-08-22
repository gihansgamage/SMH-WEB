
"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Logo } from "./logo";

export function Header() {
  const { language, setLanguage } = useLanguage();
  const t = content[language].nav;

  const navLinks = [
    { href: "/#home", label: t.home },
    { href: "/#about", label: t.about },
    { href: "/events", label: t.pastEvents },
    { href: "/#contact", label: t.contact },
  ];

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className="block py-2 text-gray-600 hover:text-blue-600">
        {children}
    </Link>
  );

  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-50 transition-all duration-300">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
           <Button asChild className="rounded-full">
            <Link href="/#donate">{t.donate}</Link>
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <Button
            onClick={() => setLanguage(language === 'si' ? 'en' : 'si')}
            variant="ghost"
            className="text-sm font-medium text-gray-600 hover:text-blue-600 p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition"
          >
            {language === 'si' ? 'English' : 'සිංහල'}
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-gray-600 hover:bg-gray-100">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="md:hidden px-6 pb-4">
               <nav className="flex flex-col pt-8 space-y-2">
                    {navLinks.map((link) => (
                         <SheetClose asChild key={link.href}>
                             <NavLink href={link.href}>{link.label}</NavLink>
                         </SheetClose>
                    ))}
                    <SheetClose asChild>
                         <Button asChild className="mt-2 text-center rounded-full">
                            <Link href="/#donate">{t.donate}</Link>
                        </Button>
                    </SheetClose>
                </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
