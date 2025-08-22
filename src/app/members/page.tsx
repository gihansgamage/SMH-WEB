
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { User, Phone } from "lucide-react";

export default function MembersPage() {
  const { language } = useLanguage();
  const t = content[language];
  const membersPageContent = t.membersPage;
  const committeeMembers = t.about.team;
  const allMembers = t.membersPage.allMembers;

  return (
    <div className="container mx-auto px-6 py-12">
      <section className="fade-in">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">{membersPageContent.title}</h1>
          <p className="mt-2 text-gray-600">{membersPageContent.subtitle}</p>
        </div>

        {/* Committee Members */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">{t.about.committeeTitle}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {committeeMembers.map((member, index) => (
              <Card key={index} className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition text-center space-y-2">
                <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                  <User className="h-12 w-12 mx-auto text-blue-500 mb-3" />
                  <h4 className="font-bold text-lg">{member.position}</h4>
                  <p className="text-gray-800 text-base">{member.name}</p>
                  <p className="text-sm text-gray-500 flex-grow">{member.phone}</p>
                  {member.keyPosition && (
                     <Button asChild size="sm" className="mt-4 w-full">
                        <a href={`tel:${member.phone.replace(/\s/g, '')}`}>
                           <Phone className="h-4 w-4 mr-2" />
                           {membersPageContent.call}
                        </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Members Table */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">{membersPageContent.memberListTitle}</h3>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <Table className="w-full text-left">
                <TableHeader className="bg-gray-100">
                  <TableRow>
                    <TableHead className="p-4 font-bold">{membersPageContent.nameHeader}</TableHead>
                    <TableHead className="p-4 font-bold">{membersPageContent.villageHeader}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allMembers.map((member, index) => (
                    <TableRow key={index}>
                      <TableCell className="p-4">{member.name}</TableCell>
                      <TableCell className="p-4">{member.village}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
