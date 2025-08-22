
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content, type PastEvent } from "@/lib/content";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

type EventDetailModalProps = {
  event: PastEvent;
  onClose: () => void;
};

export function EventDetailModal({ event, onClose }: EventDetailModalProps) {
  const { language } = useLanguage();
  const t = content[language].events;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{event.title}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <h3 className="text-lg font-semibold mb-3 border-b pb-2">{t.financialDetails}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{t.totalIncome}:</span>
              <span className="font-medium text-green-600">Rs. {event.financials.totalIncome.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{t.totalExpense}:</span>
              <span className="font-medium text-red-600">Rs. {event.financials.totalExpense.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{t.donations}:</span>
              <span className="font-medium">Rs. {event.financials.donations.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={onClose} variant="outline">{t.close}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
