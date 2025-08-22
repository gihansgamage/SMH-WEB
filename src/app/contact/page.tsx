
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const { language } = useLanguage();
  const t = content[language].contact;

  const contactDetails = [
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: "Address",
      value: t.address,
    },
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: "Telephone",
      value: <a href={`tel:${t.tel}`} className="hover:underline">{t.tel}</a>,
    },
     {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      title: "WhatsApp",
      value: <a href={`https://wa.me/${t.whatsapp.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{t.whatsapp}</a>,
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: "Email",
      value: <a href={`mailto:${t.email}`} className="hover:underline">{t.email}</a>,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{t.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{t.description}</p>
      </div>
      
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardContent className="p-8 md:p-12">
          <div className="space-y-8">
            {contactDetails.map((item, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <div className="text-lg text-muted-foreground">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
