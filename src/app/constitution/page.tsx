
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function ConstitutionPage() {
  const { language } = useLanguage();
  const t = content[language].constitution;

  return (
    <div className="container mx-auto px-6 py-12">
      <section className="fade-in max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">{t.title}</h1>
          <p className="mt-2 text-gray-600">{t.subtitle}</p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="space-y-12 text-gray-700 leading-relaxed">
            <section id="objectives">
              <h2 className="text-2xl font-bold mb-4 border-b pb-2">{t.objectives.title}</h2>
              <p>{t.objectives.content}</p>
            </section>
            
            <section id="regulations">
              <h2 className="text-2xl font-bold mb-4 border-b pb-2">{t.regulations.title}</h2>
              <p>{t.regulations.content}</p>
            </section>
            
            <section id="questions">
              <h2 className="text-2xl font-bold mb-4 border-b pb-2">{t.faq.title}</h2>
              <Accordion type="single" collapsible className="w-full">
                {t.faq.questions.map((item, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="font-bold text-left">{item.q}</AccordionTrigger>
                    <AccordionContent>
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
