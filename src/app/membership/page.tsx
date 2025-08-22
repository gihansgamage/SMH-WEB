
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function MembershipPage() {
  const { language } = useLanguage();
  const t = content[language].membership;
  const contact = content[language].contact;

  return (
    <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-2xl w-full text-center shadow-xl">
        <CardHeader>
          <CardTitle className="text-3xl md:text-4xl font-bold font-headline text-primary">{t.title}</CardTitle>
          <CardDescription className="pt-2 text-lg">
            {t.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-secondary p-4 rounded-lg">
            <p className="text-xl font-semibold text-secondary-foreground">{t.contactPerson}</p>
            <p className="text-lg text-secondary-foreground/80">{contact.tel}</p>
          </div>
          <Button size="lg" asChild>
            <Link href={`tel:${contact.tel}`}>
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
