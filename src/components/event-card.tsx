
"use client";

import Image from "next/image";
import type { PastEvent } from "@/lib/content";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";

type EventCardProps = {
  event: PastEvent;
  onViewDetails: () => void;
};

export function EventCard({ event, onViewDetails }: EventCardProps) {
  const { language } = useLanguage();
  const t = content[language].events;

  return (
    <Card className="overflow-hidden flex flex-col group hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={`https://placehold.co/600x400.png`}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={event.aiHint}
        />
      </div>
      <CardHeader>
        <CardTitle className="text-xl">{event.title}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
          <Calendar className="h-4 w-4" />
          <span>{event.date}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{event.description}</p>
      </CardContent>
      <CardFooter>
        <Button onClick={onViewDetails} className="w-full">{t.viewDetails}</Button>
      </CardFooter>
    </Card>
  );
}
