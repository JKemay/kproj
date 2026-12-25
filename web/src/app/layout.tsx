import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { AuthProvider } from '@/components/AuthProvider';
import { OfflinePage } from '@/components/OfflinePage';
import { ARCHIVE_OFFLINE } from '@/lib/offline';

import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'K-pop Archive',
    template: '%s · K-pop Archive',
  },
  description: 'A private, invite-only K-pop media archive.',
  robots: { index: false, follow: false }, // private site — keep it out of search engines
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100">
        {ARCHIVE_OFFLINE ? <OfflinePage /> : <AuthProvider>{children}</AuthProvider>}
      </body>
    </html>
  );
}
