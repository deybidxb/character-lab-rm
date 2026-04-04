import type { Metadata } from 'next';
import { Poppins, Geist } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const poppins = Poppins({
  variable: '--font-poppins',
  weight: '400',
});

export const metadata: Metadata = {
  title: 'Character - Lab',
  description: 'Rick And Morty Character Lab',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cn('h-full', 'antialiased', poppins.variable, 'font-sans', geist.variable)} dark`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
