import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/config";
import { Providers } from "@/app/providers";
import { BrandStyles } from "@/app/brand-styles";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { brand } from "@/lib/brand";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const baseUrl = "https://example.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    metadataBase: new URL(baseUrl),
    title: brand.name,
    description: brand.description ?? brand.tagline,
    openGraph: {
      title: brand.name,
      description: brand.description ?? brand.tagline,
      url: `${baseUrl}/${locale}`,
      siteName: brand.name,
      locale,
      type: "website",
      images: [
        {
          url: "/generated/afn-og.png",
          width: 1200,
          height: 630,
          alt: brand.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brand.name,
      description: brand.description ?? brand.tagline,
      images: ["/generated/afn-og.png"],
    },
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${baseUrl}/${l}`])
      ),
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning className={`${inter.variable} light`}>
      <head>
        <BrandStyles />
      </head>
      <body>
        <CustomCursor />
        <NextIntlClientProvider messages={messages}>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
