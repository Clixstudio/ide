import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { TopBar } from '@/components/top-bar';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Cursor',
  description: 'A new way to code.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <TopBar />
        {children}
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
