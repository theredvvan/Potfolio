import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'O.REDWAN — Branding & Marketing',
  description:
    'I help growing businesses stand out, get noticed, and sell more through strategic branding and marketing.',
  openGraph: {
    title: 'O.REDWAN — Branding & Marketing',
    description: 'Strategic branding and marketing for growing businesses.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakartaSans.variable}>
      <body className="antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
