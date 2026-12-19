
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import LocaleDocument from "@/src/components/locale-document";
import { locales, dictionary } from "@/src/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (locale !== "pt" && locale !== "en") {
    return {};
  }

  const content = dictionary[locale];

  return {
    title: content.siteTitle,
    description: content.siteDescription,
    alternates: {
      languages: {
        "pt-BR": "/pt",
        en: "/en",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (locale !== "pt" && locale !== "en") {
    notFound();
  }

  return (
    <>
      <LocaleDocument locale={locale} />
      {children}
    </>
  );
}
