
"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MemberCard } from "@/components/member-card";

export default function AboutPage() {
  const { language } = useLanguage();
  const t = content[language].about;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{t.title}</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-2">
            <Image
                src="https://placehold.co/600x600.png"
                alt="Group of volunteers"
                width={600}
                height={600}
                className="rounded-lg shadow-xl object-cover"
                data-ai-hint="happy volunteers"
            />
        </div>
        <div className="lg:col-span-3">
             <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">{t.description}</p>
        </div>
      </div>
      
      <section id="team" className="mt-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-headline">{t.positions}</h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">{t.members}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {t.team.map((member, index) => (
                <MemberCard 
                    key={index}
                    name={member.name}
                    position={member.position}
                    imageUrl="https://placehold.co/256x256.png"
                    aiHint="person portrait"
                />
            ))}
        </div>
      </section>
    </div>
  );
}
