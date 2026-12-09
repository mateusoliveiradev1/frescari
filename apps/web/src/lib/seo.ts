import type { Metadata } from "next";

import { getAppUrl } from "./app-url";
import { serializeJsonLd } from "./catalog-seo";
import { sanitizeEnvValue } from "./env";

export const SITE_NAME = "Frescari";
export const SITE_DEFAULT_TITLE =
  "Frescari | Marketplace B2B de hortifruti direto do produtor";
export const SITE_DEFAULT_DESCRIPTION =
  "Hortifruti B2B direto do produtor para restaurantes: preço de quem planta e colheita em cada lote. Sem mensalidade: o produtor paga 10% só quando vende.";

const SITE_LOCALE = "pt_BR";
const SITE_LANGUAGE = "pt-BR";
const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";
const DEFAULT_SUPPORT_EMAIL =
  sanitizeEnvValue(process.env.NEXT_PUBLIC_LEGAL_SUPPORT_EMAIL) ||
  "suporte@frescari.com.br";
const TWITTER_HANDLE = sanitizeEnvValue(process.env.NEXT_PUBLIC_TWITTER_HANDLE);

type SeoImage = {
  alt?: string;
  url: string;
};

type BuildSeoMetadataOptions = {
  canonical?: string;
  description: string;
  follow?: boolean;
  images?: SeoImage[];
  index?: boolean;
  path?: string;
  title: string;
  type?: "article" | "website";
};

function isAbsoluteUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

function shouldIndexCurrentEnvironment(): boolean {
  const vercelEnvironment = sanitizeEnvValue(process.env.VERCEL_ENV);

  if (
    vercelEnvironment === "preview" ||
    process.env.NODE_ENV === "development"
  ) {
    return false;
  }

  return true;
}

export function buildCanonicalUrl(path = "/"): string {
  return new URL(path, getAppUrl()).toString();
}

function normalizeImageUrl(value: string): string {
  return isAbsoluteUrl(value) ? value : buildCanonicalUrl(value);
}

export function getDefaultOpenGraphImage(): SeoImage {
  return {
    alt: "Frescari - marketplace B2B de hortifruti direto do produtor",
    url: buildCanonicalUrl(DEFAULT_OG_IMAGE_PATH),
  };
}

function normalizeImages(images?: SeoImage[]): SeoImage[] {
  const sourceImages = images?.length ? images : [getDefaultOpenGraphImage()];

  return sourceImages.map((image) => ({
    ...image,
    url: normalizeImageUrl(image.url),
  }));
}

function buildRobotsMetadata(
  index: boolean,
  follow: boolean,
): Metadata["robots"] {
  return {
    follow,
    googleBot: {
      follow,
      index,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    index,
  };
}

export function buildSeoMetadata({
  canonical,
  description,
  follow = true,
  images,
  index = true,
  path = "/",
  title,
  type = "website",
}: BuildSeoMetadataOptions): Metadata {
  const canIndex = index && shouldIndexCurrentEnvironment();
  const canFollow = follow && shouldIndexCurrentEnvironment();
  const canonicalUrl = canonical
    ? normalizeImageUrl(canonical)
    : buildCanonicalUrl(path);
  const normalizedImages = normalizeImages(images);
  const normalizedTwitterHandle = TWITTER_HANDLE
    ? `@${TWITTER_HANDLE.replace(/^@/, "")}`
    : undefined;

  return {
    alternates: {
      canonical: canonicalUrl,
    },
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    description,
    metadataBase: new URL(getAppUrl()),
    openGraph: {
      description,
      images: normalizedImages,
      locale: SITE_LOCALE,
      siteName: SITE_NAME,
      title,
      type,
      url: canonicalUrl,
    },
    publisher: SITE_NAME,
    robots: buildRobotsMetadata(canIndex, canFollow),
    title,
    twitter: {
      card: "summary_large_image",
      creator: normalizedTwitterHandle,
      description,
      images: normalizedImages.map((image) => image.url),
      site: normalizedTwitterHandle,
      title,
    },
  };
}

export function buildNoIndexMetadata(
  options: Omit<BuildSeoMetadataOptions, "follow" | "index">,
): Metadata {
  return buildSeoMetadata({
    ...options,
    follow: false,
    index: false,
  });
}

const COMPANY_EMAIL_DOMAINS = ["frescari.com.br", "frescari.com"];

export function isCompanyEmail(email: string | undefined): email is string {
  const domain = email?.split("@")[1]?.toLowerCase();

  return Boolean(domain && COMPANY_EMAIL_DOMAINS.includes(domain));
}

const ORGANIZATION_REF = () => ({
  "@id": `${buildCanonicalUrl("/")}#organization`,
});

export function getBreadcrumbJsonLd(
  path: string,
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@id": `${buildCanonicalUrl(path)}#breadcrumb`,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      item: buildCanonicalUrl(item.path),
      name: item.name,
      position: index + 1,
    })),
  };
}

// A free browser tool: WebApplication with a zero-price offer.
export function getFreeToolJsonLd({
  description,
  name,
  path,
}: {
  description: string;
  name: string;
  path: string;
}) {
  const url = buildCanonicalUrl(path);

  return {
    "@context": "https://schema.org",
    "@id": `${url}#app`,
    "@type": "WebApplication",
    applicationCategory: "BusinessApplication",
    description,
    inLanguage: SITE_LANGUAGE,
    isAccessibleForFree: true,
    name,
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    operatingSystem: "Web",
    publisher: ORGANIZATION_REF(),
    url,
  };
}

export function getServiceJsonLd({
  audience,
  description,
  name,
  path,
  serviceType,
}: {
  audience: string;
  description: string;
  name: string;
  path: string;
  serviceType: string;
}) {
  const url = buildCanonicalUrl(path);

  return {
    "@context": "https://schema.org",
    "@id": `${url}#service`,
    "@type": "Service",
    areaServed: "BR",
    audience: { "@type": "Audience", audienceType: audience },
    description,
    name,
    provider: ORGANIZATION_REF(),
    serviceType,
    url,
  };
}

// The founder, as told on /sobre. Only facts he gave: name, town, the job
// that showed him the problem. The employer is deliberately not named.
export const FOUNDER = {
  homeTown: "Pirangi",
  image: "/sobre/mateus-oliveira.jpg",
  name: "Mateus Oliveira",
  path: "/sobre",
  state: "SP",
} as const;

const FOUNDER_REF = () => ({
  "@id": `${buildCanonicalUrl(FOUNDER.path)}#founder`,
});

export function getFounderJsonLd() {
  return {
    "@context": "https://schema.org",
    "@id": FOUNDER_REF()["@id"],
    "@type": "Person",
    description:
      "Fundador da Frescari. Encarregado do setor de hortifruti de uma grande rede de supermercados, criou a plataforma para aproximar produtores e compradores.",
    homeLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "BR",
        addressLocality: FOUNDER.homeTown,
        addressRegion: FOUNDER.state,
      },
      name: `${FOUNDER.homeTown}, ${FOUNDER.state}`,
    },
    image: buildCanonicalUrl(FOUNDER.image),
    jobTitle: "Fundador",
    knowsAbout: ["Hortifruti", "Varejo de alimentos", "Gestão de perdas"],
    name: FOUNDER.name,
    url: buildCanonicalUrl(FOUNDER.path),
    worksFor: ORGANIZATION_REF(),
  };
}

export function getAboutPageJsonLd(description: string) {
  const url = buildCanonicalUrl(FOUNDER.path);

  return {
    "@context": "https://schema.org",
    "@id": `${url}#webpage`,
    "@type": "AboutPage",
    about: ORGANIZATION_REF(),
    description,
    inLanguage: SITE_LANGUAGE,
    mainEntity: ORGANIZATION_REF(),
    name: `Sobre a ${SITE_NAME}`,
    url,
  };
}

// A guide written and published by Frescari itself (not by a named person).
export function getArticleJsonLd({
  dateModified,
  datePublished,
  description,
  headline,
  path,
}: {
  dateModified: string;
  datePublished: string;
  description: string;
  headline: string;
  path: string;
}) {
  const url = buildCanonicalUrl(path);

  return {
    "@context": "https://schema.org",
    "@id": `${url}#article`,
    "@type": "Article",
    author: ORGANIZATION_REF(),
    dateModified,
    datePublished,
    description,
    headline,
    image: [buildCanonicalUrl(DEFAULT_OG_IMAGE_PATH)],
    inLanguage: SITE_LANGUAGE,
    mainEntityOfPage: url,
    publisher: ORGANIZATION_REF(),
    url,
  };
}

export function getOrganizationJsonLd() {
  const organization: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@id": `${buildCanonicalUrl("/")}#organization`,
    "@type": "Organization",
    areaServed: "BR",
    availableLanguage: [SITE_LANGUAGE],
    description: SITE_DEFAULT_DESCRIPTION,
    founder: FOUNDER_REF(),
    image: [buildCanonicalUrl(DEFAULT_OG_IMAGE_PATH)],
    logo: buildCanonicalUrl("/web-app-manifest-512x512.png"),
    name: SITE_NAME,
    url: buildCanonicalUrl("/"),
  };

  // The structured data names the company, so it only carries a mailbox on
  // the company's own domain. A personal address set in
  // NEXT_PUBLIC_LEGAL_SUPPORT_EMAIL still serves the legal pages, but is
  // never published as the organization's contact.
  if (isCompanyEmail(DEFAULT_SUPPORT_EMAIL)) {
    organization.contactPoint = [
      {
        "@type": "ContactPoint",
        areaServed: "BR",
        availableLanguage: [SITE_LANGUAGE],
        contactType: "customer support",
        email: DEFAULT_SUPPORT_EMAIL,
      },
    ];
    organization.email = DEFAULT_SUPPORT_EMAIL;
  }

  return organization;
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@id": `${buildCanonicalUrl("/")}#website`,
    "@type": "WebSite",
    description: SITE_DEFAULT_DESCRIPTION,
    inLanguage: SITE_LANGUAGE,
    name: SITE_NAME,
    publisher: {
      "@id": `${buildCanonicalUrl("/")}#organization`,
    },
    url: buildCanonicalUrl("/"),
  };
}

export function getHomePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@id": `${buildCanonicalUrl("/")}#webpage`,
    "@type": "WebPage",
    about: {
      "@id": `${buildCanonicalUrl("/")}#organization`,
    },
    description: SITE_DEFAULT_DESCRIPTION,
    inLanguage: SITE_LANGUAGE,
    isPartOf: {
      "@id": `${buildCanonicalUrl("/")}#website`,
    },
    name: SITE_DEFAULT_TITLE,
    url: buildCanonicalUrl("/"),
  };
}

export function getHomeJsonLd(): unknown[] {
  return [getOrganizationJsonLd(), getWebSiteJsonLd(), getHomePageJsonLd()];
}

export function serializeSeoJsonLd(payload: unknown): string {
  return serializeJsonLd(payload);
}
