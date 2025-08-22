"use client";

import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type MemberCardProps = {
  name: string;
  position: string;
  imageUrl: string;
  aiHint: string;
};

export function MemberCard({ name, position, imageUrl, aiHint }: MemberCardProps) {
  return (
    <Card className="text-center hover:shadow-lg transition-shadow duration-300">
      <CardContent className="pt-6">
         <Image
            src={imageUrl}
            alt={`Photo of ${name}`}
            width={128}
            height={128}
            className="rounded-full mx-auto mb-4 border-4 border-secondary"
            data-ai-hint={aiHint}
          />
        <CardTitle className="text-xl">{name}</CardTitle>
        <CardDescription>{position}</CardDescription>
      </CardContent>
    </Card>
  );
}
