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

import StoreProvider from '@/store/StoreProvider';
import { StarfieldBackground } from '@/components/ui/starfield';
import { Toaster } from 'sonner';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cn('antialiased', poppins.variable, 'font-sans', geist.variable)} dark`}>
      <body className="main-body-character ">
        <StarfieldBackground>
          <div className="main-container w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <StoreProvider>
              {children}
              <Toaster position="bottom-center" richColors closeButton />
            </StoreProvider>
          </div>
        </StarfieldBackground>
      </body>
    </html>
  );
}
