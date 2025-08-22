
import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/contexts/language-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from "@/components/ui/toaster";
import { Inter, Noto_Sans_Sinhala } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const notoSansSinhala = Noto_Sans_Sinhala({ subsets: ['sinhala'], variable: '--font-noto-sans-sinhala', weight: ['400', '500', '700'] });

export const metadata: Metadata = {
  title: 'සුහද මිතුරු හවුල - Suhanda Mituru Havula',
  description: 'Suhanda Mituru havula volunteer organisation in Sri Lanka.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="si" className={`${inter.variable} ${notoSansSinhala.variable}`}>
      <body>
        <LanguageProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
