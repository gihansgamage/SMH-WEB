
"use client";

import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AccountsPage() {
  const { language } = useLanguage();
  const t = content[language].accounts;

  const totalIncome = t.incomeData.reduce((acc, item) => acc + parseFloat(item.amount), 0);
  const totalOutcome = t.outcomeData.reduce((acc, item) => acc + parseFloat(item.amount), 0);
  const currentBalance = totalIncome + totalOutcome;

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-4xl mx-auto fade-in">
        <div className="border-b pb-4 mb-6">
          <h1 className="text-3xl font-bold text-center">{t.title}</h1>
          <p className="text-center text-gray-500 mt-1">{t.subtitle}</p>
        </div>
        
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-green-100 p-4 rounded-lg text-center">
              <span className="font-medium text-green-800 block">{t.totalIncome}</span>
              <span className="font-bold text-2xl text-green-900">Rs. {totalIncome.toFixed(2)}</span>
            </div>
            <div className="bg-red-100 p-4 rounded-lg text-center">
              <span className="font-medium text-red-800 block">{t.totalOutcomes}</span>
              <span className="font-bold text-2xl text-red-900">Rs. {Math.abs(totalOutcome).toFixed(2)}</span>
            </div>
            <div className="bg-blue-100 p-4 rounded-lg text-center">
              <span className="font-medium text-blue-800 block">{t.currentBalance}</span>
              <span className="font-bold text-2xl text-blue-900">Rs. {currentBalance.toFixed(2)}</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="font-bold text-xl mb-3 text-green-700">{t.incomes}</h2>
            <div className="overflow-x-auto">
              <Table className="w-full text-sm text-left">
                <TableHeader className="bg-gray-100">
                  <TableRow>
                    <TableHead className="p-3">{t.date}</TableHead>
                    <TableHead className="p-3">{t.description}</TableHead>
                    <TableHead className="p-3 text-right">{t.amount}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {t.incomeData.map((item, index) => (
                    <TableRow key={index} className="border-b">
                      <TableCell className="p-3">{item.date}</TableCell>
                      <TableCell className="p-3">{item.description}</TableCell>
                      <TableCell className="p-3 text-right text-green-600">{item.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-xl mb-3 text-red-700">{t.outcomes}</h2>
            <div className="overflow-x-auto">
              <Table className="w-full text-sm text-left">
                <TableHeader className="bg-gray-100">
                  <TableRow>
                    <TableHead className="p-3">{t.date}</TableHead>
                    <TableHead className="p-3">{t.description}</TableHead>
                    <TableHead className="p-3 text-right">{t.amount}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {t.outcomeData.map((item, index) => (
                    <TableRow key={index} className="border-b">
                      <TableCell className="p-3">{item.date}</TableCell>
                      <TableCell className="p-3">{item.description}</TableCell>
                      <TableCell className="p-3 text-right text-red-600">{item.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-6 border-t pt-4">{t.monthlyUpdateNote}</p>
      </div>
    </div>
  );
}
