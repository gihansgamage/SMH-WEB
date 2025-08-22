
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Banknote, Building2, User, Hash } from "lucide-react";

export default function DonatePage() {
  const { language } = useLanguage();
  const t = content[language].donate;
  const contact = content[language].contact;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{t.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{t.description}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Banknote className="h-6 w-6" />
              {t.bankDetails}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <div className="flex items-center gap-4">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              <span><strong>{t.bankName}:</strong> {t.branch}</span>
            </div>
            <div className="flex items-center gap-4">
              <User className="h-5 w-5 text-muted-foreground" />
              <span><strong>{t.accName}</strong></span>
            </div>
            <div className="flex items-center gap-4">
              <Hash className="h-5 w-5 text-muted-foreground" />
              <span><strong>{t.accNumber}</strong></span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-secondary">
           <CardHeader>
            <CardTitle>{t.contactForDonations}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-lg">
             <p>{contact.tel}</p>
             <p>{contact.email}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
