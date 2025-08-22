
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { ArrowRight, Users, Heart, Award } from "lucide-react";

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

  const activities = [
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: t.ourActivities.religious.title,
      description: t.ourActivities.religious.description,
    },
    {
      icon: <Heart className="w-10 h-10 text-primary" />,
      title: t.ourActivities.charity.title,
      description: t.ourActivities.charity.description,
    },
    {
      icon: <Award className="w-10 h-10 text-primary" />,
      title: t.ourActivities.social.title,
      description: t.ourActivities.social.description,
    },
  ];

  return (
    <div className="flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="w-full bg-secondary">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-20 px-4">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary leading-tight">
              {t.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
              {t.description}
            </p>
            <div className="mt-8 flex gap-4 justify-center md:justify-start">
              <Button size="lg" asChild>
                <Link href="/membership">{t.joinUs}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/donate">{common.nav.donate}</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-96">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Community Work" 
              fill
              className="object-cover rounded-lg shadow-xl"
              data-ai-hint="community volunteers"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 space-y-20">
        {/* Who We Are Section */}
        <section id="who-we-are" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">{t.whoWeAre.title}</h2>
          <p className="text-lg max-w-4xl mx-auto text-muted-foreground">{t.whoWeAre.text}</p>
        </section>

        {/* Our Activities */}
        <section id="activities">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">{t.ourActivities.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {activities.map((activity, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300 border-0 bg-secondary">
                <CardHeader className="items-center">
                  <div className="p-4 bg-background rounded-full">
                    {activity.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="mb-2">{activity.title}</CardTitle>
                  <p className="text-muted-foreground">{activity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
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

      </div>
    </div>
  );
}
