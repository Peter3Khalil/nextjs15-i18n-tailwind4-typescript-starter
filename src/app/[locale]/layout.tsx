import '@/app/globals.css';
// import DirectionProvider from '@/components/direction-provider';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { hasLocale, Locale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { Cairo, Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import React from 'react';
const ARABIC_FONT = Cairo({
  subsets: ['arabic'],
  weight: ['400', '700', '800'],
  style: ['normal'],
  fallback: ['sans-serif'],
});

const ENGLISH_FONT = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  fallback: ['sans-serif'],
});

type Props = {
  children: React.ReactNode;
  params?: Promise<{ locale: Locale }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// export async function generateMetadata({
//   params: { locale },
// }: {
//   params: { locale: string };
// }): Promise<Metadata> {
//   const t = await getTranslations({ locale, namespace: 'Go' });

//   return {
//     metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL!),
//     title: {
//       default: t('appName'),
//       template: '%s | ' + t('appName'),
//     },
//     description: t('description'),
//     alternates: {
//       canonical: process.env.NEXT_PUBLIC_BASE_URL + '/en',
//       languages: {
//         ar: process.env.NEXT_PUBLIC_BASE_URL + '/ar',
//         en: process.env.NEXT_PUBLIC_BASE_URL + '/en',
//       },
//     },
//   };
// }

const defaultParams = Promise.resolve({ locale: routing.defaultLocale });

export default async function RootLayout({
  children,
  params = defaultParams,
}: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body
        className={cn('text-primary antialiased', {
          [ARABIC_FONT.className]: locale === 'ar',
          [ENGLISH_FONT.className]: locale !== 'ar',
        })}
      >
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
