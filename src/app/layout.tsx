import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'اعثر على المحتال | Find The Impostor',
  description: 'لعبة اجتماعية ممتعة للكشف عن المحتال بين أصدقائك',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background text-foreground">
        <main className="max-w-md mx-auto min-h-screen flex flex-col relative shadow-2xl bg-white dark:bg-zinc-950 overflow-hidden">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}