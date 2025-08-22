
"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import type { PastEvent } from "@/lib/content";
import { EventCard } from "@/components/event-card";
import { EventDetailModal } from "@/components/event-detail-modal";

export default function EventsPage() {
  const { language } = useLanguage();
  const t = content[language].events;
  const events = content[language].eventsData.past;

  const [selectedEvent, setSelectedEvent] = useState<PastEvent | null>(null);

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
            event={event}
            onViewDetails={() => setSelectedEvent(event)}
          />
        ))}
      </div>

      {selectedEvent && (
        <EventDetailModal 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
        />
      )}
    </div>
  );
}
