
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { EventCard } from "@/components/event-card";

export default function EventsPage() {
  const { language } = useLanguage();
  const t = content[language].events;
  const events = content[language].eventsData.past;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{t.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{t.description}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <EventCard 
            key={index}
            title={event.title}
            description={event.description}
            date={event.date}
            imageUrl={`https://placehold.co/600x400.png`}
            aiHint="community event"
          />
        ))}
      </div>
    </div>
  );
}
