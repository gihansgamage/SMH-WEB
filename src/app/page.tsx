"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { language } = useLanguage();
  const t = content[language].home;
  const common = content[language];
  
  const upcomingEvents = [
    {
      title: common.eventsData.upcoming[0].title,
      description: common.eventsData.upcoming[0].description,
      date: common.eventsData.upcoming[0].date,
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "community meeting",
    },
    {
      title: common.eventsData.upcoming[1].title,
      description: common.eventsData.upcoming[1].description,
      date: common.eventsData.upcoming[1].date,
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "tree planting",
    },
  ];

  const pastEvents = [
    {
      title: common.eventsData.past[0].title,
      description: common.eventsData.past[0].description,
      date: common.eventsData.past[0].date,
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "temple cleaning",
    },
     {
      title: common.eventsData.past[1].title,
      description: common.eventsData.past[1].description,
      date: common.eventsData.past[1].date,
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "charity donation",
    },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative text-center py-20 md:py-32 lg:py-40 bg-secondary">
         <Image
            src="https://placehold.co/1920x600.png"
            alt="Volunteer group photo"
            layout="fill"
            objectFit="cover"
            className="opacity-20"
            data-ai-hint="volunteer group"
          />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-primary-foreground mb-4 font-headline">{t.title}</h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/90 mb-8">{t.description}</p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/membership">{t.joinUs}</Link>
          </Button>
        </div>
      </section>
      
      <div className="container mx-auto px-4 py-16 space-y-20">
        {/* Who We Are Section */}
        <section id="who-we-are">
          <Card className="shadow-lg border-2 border-primary/10">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-primary text-center font-headline">{t.whoWeAre.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground">{t.whoWeAre.text}</p>
            </CardContent>
          </Card>
        </section>

        {/* Upcoming Events */}
        <section id="upcoming-events">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">{t.upcomingEvents.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </section>
        
        {/* Past Events Highlights */}
        <section id="past-events">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">{t.pastEvents.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pastEvents.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Button variant="outline" asChild>
              <Link href="/events">{t.pastEvents.seeMore} <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </section>

        {/* Our Activities */}
        <section id="activities">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">{t.ourActivities.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle>{t.ourActivities.religious.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{t.ourActivities.religious.description}</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle>{t.ourActivities.charity.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{t.ourActivities.charity.description}</p>
              </CardContent>
            </Card>
             <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle>{t.ourActivities.social.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{t.ourActivities.social.description}</p>
              </CardContent>
            </Card>
          </div>
        </section>

      </div>
    </div>
  );
}
