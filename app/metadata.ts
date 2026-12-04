import type { Metadata } from "next";
import { translations, type Locale } from "./i18n";

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  es: "es_MX",
  pt: "pt_BR",
  ja: "ja_JP",
};

export function createMetadata(locale: Locale): Metadata {
  const { title, description, keywords } = translations[locale].seo;
  const path = locale === "en" ? "/" : `/${locale}`;
  return {
    title,
    description,
    applicationName: "Furrify",
    keywords,
    icons: { icon: "/favicon.svg" },
    openGraph: {
      title,
      description,
      siteName: "Furrify",
      type: "website",
      locale: openGraphLocales[locale],
      alternateLocale: Object.entries(openGraphLocales)
        .filter(([language]) => language !== locale)
        .map(([, value]) => value),
    },
    alternates: {
      canonical: path,
      languages: {
        en: "/",
        es: "/es",
        pt: "/pt",
        ja: "/ja",
        "x-default": "/",
      },
    },
  };
}
