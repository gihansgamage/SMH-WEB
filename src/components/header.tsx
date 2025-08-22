
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Languages, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { usePathname } from 'next/navigation';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = content[language].nav;
  const accountContent = content[language].account;
  const pathname = usePathname();

  const navLinks = [
    { href: "/about", label: t.about },
    { href: "/events", label: t.pastEvents },
    { href: "/contact", label: t.contact },
    { href: "/donate", label: t.donate },
    { href: "/membership", label: t.membership },
  ];

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href}>
      <span
        className={cn(
          "text-lg font-medium transition-colors hover:text-primary",
          pathname === href ? "text-primary font-bold" : "text-foreground/80"
        )}
      >
        {children}
      </span>
    </Link>
  );
  
  const MobileNavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <SheetClose asChild>
      <Link href={href}>
        <span
          className={cn(
            "block py-2 text-lg font-medium transition-colors hover:text-primary w-full text-left",
            pathname === href ? "text-primary font-bold" : "text-foreground/80"
          )}
        >
          {children}
        </span>
      </Link>
    </SheetClose>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Account Dialog */}
           <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t.account}>
                <Briefcase className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{accountContent.title}</DialogTitle>
                <DialogDescription>
                  {accountContent.description}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 text-lg">
                <p><strong>{accountContent.balance}:</strong> {accountContent.balanceValue}</p>
                <p><strong>{accountContent.income}:</strong> {accountContent.incomeValue}</p>
                <p><strong>{accountContent.outcome}:</strong> {accountContent.outcomeValue}</p>
              </div>
            </DialogContent>
          </Dialog>

          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Switch Language">
                <Languages className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => setLanguage("si")}>
                සිංහල
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setLanguage("en")}>
                English
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                 <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col pt-8 space-y-4">
                  {navLinks.map((link) => (
                    <MobileNavLink key={link.href} href={link.href}>
                      {link.label}
                    </MobileNavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
