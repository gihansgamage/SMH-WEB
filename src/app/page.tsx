
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Megaphone, MoonStar, HeartHandshake, Users, MapPin, Gift, UserPlus } from 'lucide-react';

export default function Home() {
  const { language } = useLanguage();
  const t = content[language];
  const home = t.home;
  const about = t.about;
  const events = t.events;
  const contact = t.contact;
  const donate = t.donate;
  const membership = t.membership;

  const [showDonateMessage, setShowDonateMessage] = useState(false);
  const [showMembershipMessage, setShowMembershipMessage] = useState(false);

  const activities = [
    {
      icon: <MoonStar className="mx-auto text-yellow-500 w-12 h-12 mb-4" />,
      title: home.ourActivities.religious.title,
      description: home.ourActivities.religious.description,
    },
    {
      icon: <HeartHandshake className="mx-auto text-green-500 w-12 h-12 mb-4" />,
      title: home.ourActivities.charity.title,
      description: home.ourActivities.charity.description,
    },
    {
      icon: <Users className="mx-auto text-blue-500 w-12 h-12 mb-4" />,
      title: home.ourActivities.social.title,
      description: home.ourActivities.social.description,
    },
  ];
  
  const committee = about.team.slice(0, 4);
  const pastEvents = t.eventsData.past.slice(0, 3);

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Home Section / Banner */}
      <section id="home" className="text-center py-20 bg-gray-100 rounded-2xl fade-in">
        <div className="container mx-auto px-4">
          <Image
            src="/logo.png"
            alt="Logo"
            width={128}
            height={128}
            className="mx-auto mb-6 rounded-full object-cover shadow-lg animate-float"
          />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">{home.title}</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">{home.description}</p>
          <Button asChild className="mt-8 font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform" size="lg">
            <Link href="/constitution">{home.readConstitution}</Link>
          </Button>
        </div>
      </section>

      {/* Notice Section */}
      <section id="notice" className="my-8 fade-in">
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-6 rounded-r-lg shadow-md flex items-center space-x-4">
          <Megaphone className="h-8 w-8" />
          <div>
            <h3 className="font-bold text-lg">{home.notice.title}</h3>
            <p>{home.notice.text}</p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 fade-in">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">{about.title}</h2>
          <p className="mt-2 text-gray-600">{about.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <p className="text-lg text-gray-700 leading-relaxed">{about.description}</p>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2">{about.officialInfo.title}</h4>
              <p className="text-blue-700"><strong>{about.officialInfo.regNoLabel}:</strong> {about.officialInfo.regNo}</p>
              <p className="text-blue-700"><strong>{about.officialInfo.foundedLabel}:</strong> {about.officialInfo.founded}</p>
            </div>
          </div>
          <div>
            <Image 
                src="https://img.freepik.com/premium-vector/diverse-senior-people-huddlesmiling-standing-togethervector-illustration_503039-239.jpg"
                alt="Team Photo"
                width={600}
                height={400}
                className="rounded-2xl shadow-lg w-full h-auto object-cover"
                data-ai-hint="happy community"
            />
          </div>
        </div>
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">{about.committeeTitle}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-center">
            {committee.map((member, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition space-y-1">
                <h4 className="font-bold text-lg">{member.position}</h4>
                <p className="text-gray-800">{member.name}</p>
                <p className="text-sm text-gray-500">{member.phone}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="default" className="px-6 py-3 rounded-full transition" size="lg">
              <Link href="/members">{about.viewAllMembers}</Link>
            </Button>
          </div>
        </div>
      </section>

       {/* Activities Section */}
      <section id="activities" className="py-16 space-y-16 fade-in">
        <div>
            <div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900">{home.upcomingEvents.title}</h2><p className="mt-2 text-gray-600">{home.upcomingEvents.subtitle}</p></div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden md:grid md:grid-cols-2 items-center">
                <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3">{t.eventsData.upcoming[0].title}</h3>
                    <p className="text-gray-600 mb-4">{t.eventsData.upcoming[0].date} | {t.eventsData.upcoming[0].time}</p>
                    <p className="text-gray-600 mb-6">{t.eventsData.upcoming[0].venue}</p>
                    <p className="text-gray-700 leading-relaxed">{t.eventsData.upcoming[0].description}</p>
                </div>
                <div className="h-64 md:h-full">
                    <Image src="https://placehold.co/600x400.png" alt="Upcoming Event" width={600} height={400} className="w-full h-full object-cover" data-ai-hint="blood donation" />
                </div>
            </div>
        </div>
        <div>
            <div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900">{home.ourActivities.title}</h2><p className="mt-2 text-gray-600">{home.ourActivities.subtitle}</p></div>
            <div className="grid md:grid-cols-3 gap-8">
                {activities.map((activity, index) => (
                    <div key={index} className="text-center p-6 bg-white rounded-xl shadow-md">
                        {activity.icon}
                        <h4 className="font-bold text-lg">{activity.title}</h4>
                        <p className="text-sm text-gray-600 mt-2">{activity.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Past Events Preview Section */}
      <section id="past-events-gallery" className="py-16 bg-gray-100 -mx-6 px-6 fade-in">
        <div className="container mx-auto">
            <div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900">{events.title}</h2><p className="mt-2 text-gray-600">{events.description}</p></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastEvents.map((event, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                    <Image src={`https://placehold.co/400x250.png`} alt={event.title} width={400} height={250} className="w-full h-48 object-cover" data-ai-hint={event.aiHint}/>
                    <div className="p-4">
                      <p className="text-sm text-gray-500">{event.date}</p>
                      <h4 className="font-bold mt-1">{event.title}</h4>
                      <p className="text-sm text-gray-600 mt-2">{event.description}</p>
                    </div>
                  </div>
                ))}
            </div>
            <div className="text-center mt-12">
                <Button asChild variant="default" className="px-6 py-3 rounded-full transition" size="lg">
                    <Link href="/events">{events.allPastEvents}</Link>
                </Button>
            </div>
        </div>
      </section>

      {/* Combined Contact, Donate, Membership Section */}
      <section className="py-16 grid md:grid-cols-3 gap-8 fade-in">
        <div id="contact" className="bg-white p-8 rounded-2xl shadow-md">
          <h3 className="text-2xl font-bold mb-4 flex items-center"><MapPin className="mr-2" /><span>{contact.title}</span></h3>
          <div className="space-y-3 text-gray-700">
            <p><strong>{contact.addressLabel}:</strong><br />{contact.address}</p>
            <p><strong>{contact.telLabel}:</strong> <a href={`tel:${contact.tel}`} className="text-blue-600 hover:underline">{contact.tel}</a></p>
            <p><strong>{contact.whatsappLabel}:</strong> <a href={`https://wa.me/${contact.whatsapp.replace(/\s/g, '')}`} className="text-blue-600 hover:underline">{contact.whatsapp}</a></p>
            <p><strong>{contact.emailLabel}:</strong> <a href={`mailto:${contact.email}`} className="text-blue-600 hover:underline">{contact.email}</a></p>
          </div>
        </div>
        <div id="donate" className="bg-green-100 p-8 rounded-2xl shadow-md border-2 border-green-300 flex flex-col">
            <h3 className="text-2xl font-bold mb-4 flex items-center text-green-800"><Gift className="mr-2" /><span>{donate.title}</span></h3>
            <div className="space-y-2 text-green-900 mb-4 flex-grow">
                <p><strong>{donate.bankLabel}:</strong> {donate.bankName}</p>
                <p><strong>{donate.accNameLabel}:</strong> {donate.accName}</p>
                <p><strong>{donate.accNumberLabel}:</strong> {donate.accNumber}</p>
                <p><strong>{donate.branchLabel}:</strong> {donate.branch}</p>
            </div>
            <Button onClick={() => setShowDonateMessage(!showDonateMessage)} className="w-full bg-green-500 text-white font-bold py-2 px-4 rounded-full hover:bg-green-600 transition mt-4">{donate.donateNow}</Button>
            {showDonateMessage && <p className="text-sm text-green-800 bg-green-200 p-3 rounded-lg mt-4 text-center">{donate.donateMessage}</p>}
        </div>
        <div id="membership" className="bg-blue-100 p-8 rounded-2xl shadow-md flex flex-col">
            <h3 className="text-2xl font-bold mb-4 flex items-center text-blue-800"><UserPlus className="mr-2" /><span>{membership.title}</span></h3>
            <p className="text-blue-700 mb-4 flex-grow">{membership.description}</p>
            <Button onClick={() => setShowMembershipMessage(!showMembershipMessage)} className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-full hover:bg-blue-600 transition mt-4">{membership.requestMembership}</Button>
            {showMembershipMessage && <p className="text-sm text-blue-800 bg-blue-200 p-3 rounded-lg mt-4 text-center">{membership.membershipMessage}</p>}
        </div>
      </section>
    </div>
  );
}
