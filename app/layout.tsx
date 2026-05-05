import type {Metadata} from 'next';
import {Inter, Playfair_Display} from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'DANOVA.AI | SDR Command Center',
  description: 'AI-powered lead management and outreach platform.',
};

import { LanguageProvider } from './contexts/language-context';
import { SupabaseProvider } from './contexts/supabase-context';

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="min-h-screen font-sans selection:bg-brand-blue selection:text-white">
        <SupabaseProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </SupabaseProvider>
      </body>
    </html>
  );
}
