
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Card, CardContent } from "@/components/ui/card";
import { User, Phone } from "lucide-react";

export default function MembersPage() {
  const { language } = useLanguage();
  const t = content[language];
  const members = t.about.team;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary">{t.about.committeeTitle}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{t.about.subtitle}</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {members.map((member, index) => (
          <Card key={index} className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition text-center space-y-2">
            <CardContent className="p-4">
              <User className="h-12 w-12 mx-auto text-blue-500 mb-3" />
              <h3 className="font-bold text-lg">{member.position}</h3>
              <p className="text-gray-800 text-base">{member.name}</p>
              <div className="flex items-center justify-center text-sm text-gray-500 pt-1">
                 <Phone className="h-4 w-4 mr-2" />
                 <span>{member.phone}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
