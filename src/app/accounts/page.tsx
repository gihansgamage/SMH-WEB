
"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/contexts/language-context";
import { content } from "@/lib/content";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Transaction = {
  date: string;
  description: string;
  amount: string;
};

export default function AccountsPage() {
  const { language } = useLanguage();
  const t = content[language].accounts;

  const allYears = useMemo(() => {
    const years = new Set<string>();
    [...t.incomeData, ...t.outcomeData].forEach(item => {
      years.add(new Date(item.date).getFullYear().toString());
    });
    return Array.from(years).sort((a, b) => parseInt(b) - parseInt(a));
  }, [t.incomeData, t.outcomeData]);

  const [activeTab, setActiveTab] = useState("all");
  const [selectedYear, setSelectedYear] = useState(allYears[0] || new Date().getFullYear().toString());

  const filteredData = useMemo(() => {
    let income: Transaction[] = [];
    let outcome: Transaction[] = [];

    if (activeTab === "all") {
      income = t.incomeData;
      outcome = t.outcomeData;
    } else if (activeTab === "yearly") {
      income = t.incomeData.filter(item => new Date(item.date).getFullYear().toString() === selectedYear);
      outcome = t.outcomeData.filter(item => new Date(item.date).getFullYear().toString() === selectedYear);
    }
    return { income, outcome };
  }, [activeTab, selectedYear, t.incomeData, t.outcomeData]);

  const totalIncome = filteredData.income.reduce((acc, item) => acc + parseFloat(item.amount), 0);
  const totalOutcome = filteredData.outcome.reduce((acc, item) => acc + parseFloat(item.amount), 0);
  const currentBalance = totalIncome + totalOutcome;

  const chartData = useMemo(() => {
    const monthlyData: { [key: string]: { month: string; income: number; outcome: number } } = {};
    const monthNames = language === 'si' 
      ? ["ජන", "පෙබ", "මාර්", "අප්‍රේ", "මැයි", "ජූනි", "ජූලි", "අගෝ", "සැප්", "ඔක්", "නොවැ", "දෙසැ"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    monthNames.forEach((month, index) => {
      const monthKey = `${selectedYear}-${(index + 1).toString().padStart(2, '0')}`;
      monthlyData[monthKey] = { month, income: 0, outcome: 0 };
    });

    filteredData.income.forEach(item => {
      const date = new Date(item.date);
      const month = date.getMonth();
      const monthKey = `${date.getFullYear()}-${(month + 1).toString().padStart(2, '0')}`;
      if (monthlyData[monthKey]) {
        monthlyData[monthKey].income += parseFloat(item.amount);
      }
    });

    filteredData.outcome.forEach(item => {
      const date = new Date(item.date);
      const month = date.getMonth();
      const monthKey = `${date.getFullYear()}-${(month + 1).toString().padStart(2, '0')}`;
      if (monthlyData[monthKey]) {
        monthlyData[monthKey].outcome += Math.abs(parseFloat(item.amount));
      }
    });

    return Object.values(monthlyData);
  }, [filteredData, selectedYear, language]);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-6xl mx-auto fade-in">
        <div className="border-b pb-4 mb-6">
          <h1 className="text-3xl font-bold text-center">{t.title}</h1>
          <p className="text-center text-gray-500 mt-1">{t.subtitle}</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-8">
          <TabsList className="grid w-full grid-cols-2 md:w-1/3 mx-auto">
            <TabsTrigger value="all">{t.allTime}</TabsTrigger>
            <TabsTrigger value="yearly">{t.yearly}</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <p className="text-center text-gray-600">{t.showingAllTime}</p>
          </TabsContent>
          <TabsContent value="yearly" className="mt-6">
            <div className="flex justify-center">
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t.selectYear} />
                </SelectTrigger>
                <SelectContent>
                  {allYears.map(year => (
                    <SelectItem key={year} value={year}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </TabsContent>
        </Tabs>
        
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-green-100">
              <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-green-800">{t.totalIncome}</CardTitle></CardHeader>
              <CardContent><div className="text-2xl font-bold text-green-900">Rs. {totalIncome.toFixed(2)}</div></CardContent>
            </Card>
            <Card className="bg-red-100">
              <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-red-800">{t.totalOutcomes}</CardTitle></CardHeader>
              <CardContent><div className="text-2xl font-bold text-red-900">Rs. {Math.abs(totalOutcome).toFixed(2)}</div></CardContent>
            </Card>
            <Card className="bg-blue-100">
              <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-blue-800">{t.currentBalance}</CardTitle></CardHeader>
              <CardContent><div className="text-2xl font-bold text-blue-900">Rs. {currentBalance.toFixed(2)}</div></CardContent>
            </Card>
          </div>

          {activeTab === 'yearly' && (
            <Card className="mb-8">
              <CardHeader><CardTitle>{t.chartTitle} - {selectedYear}</CardTitle></CardHeader>
              <CardContent>
                <div className="h-80 w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="income" fill="#22c55e" name={t.incomes} />
                        <Bar dataKey="outcome" fill="#ef4444" name={t.outcomes} />
                      </BarChart>
                    </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="font-bold text-xl mb-3 text-green-700">{t.incomes}</h2>
              <div className="overflow-x-auto border rounded-lg">
                <Table className="w-full text-sm text-left">
                  <TableHeader className="bg-gray-100">
                    <TableRow>
                      <TableHead className="p-3">{t.date}</TableHead>
                      <TableHead className="p-3">{t.description}</TableHead>
                      <TableHead className="p-3 text-right">{t.amount}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.income.length > 0 ? filteredData.income.map((item, index) => (
                      <TableRow key={index} className="border-b">
                        <TableCell className="p-3">{item.date}</TableCell>
                        <TableCell className="p-3">{item.description}</TableCell>
                        <TableCell className="p-3 text-right text-green-600">{parseFloat(item.amount).toFixed(2)}</TableCell>
                      </TableRow>
                    )) : <TableRow><TableCell colSpan={3} className="text-center p-4">{t.noData}</TableCell></TableRow>}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div>
              <h2 className="font-bold text-xl mb-3 text-red-700">{t.outcomes}</h2>
              <div className="overflow-x-auto border rounded-lg">
                <Table className="w-full text-sm text-left">
                  <TableHeader className="bg-gray-100">
                    <TableRow>
                      <TableHead className="p-3">{t.date}</TableHead>
                      <TableHead className="p-3">{t.description}</TableHead>
                      <TableHead className="p-3 text-right">{t.amount}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.outcome.length > 0 ? filteredData.outcome.map((item, index) => (
                      <TableRow key={index} className="border-b">
                        <TableCell className="p-3">{item.date}</TableCell>
                        <TableCell className="p-3">{item.description}</TableCell>
                        <TableCell className="p-3 text-right text-red-600">{parseFloat(item.amount).toFixed(2)}</TableCell>
                      </TableRow>
                    )): <TableRow><TableCell colSpan={3} className="text-center p-4">{t.noData}</TableCell></TableRow>}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-6 border-t pt-4">{t.monthlyUpdateNote}</p>
      </div>
    </div>
  );
}
