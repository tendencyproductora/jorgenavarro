import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const SITE_DOMAIN = "jorgenavarro.online";
export const SITE_URL = "https://jorgenavarro.online";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv && !fromEnv.includes("localhost") && !fromEnv.includes("127.0.0.1")) {
    return fromEnv.replace("://www.", "://");
  }
  return SITE_URL;
}

export function isIndexable() {
  const url = getSiteUrl();
  return url === SITE_URL;
}

export function absoluteUrl(path = "/") {
  const siteUrl = getSiteUrl();
  if (!path || path === "/") return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageSeo = {
  title: string;
  description: string;
  path: string;
};

export function createMetadata({ title, description, path }: PageSeo): Metadata {
  const canonical = absoluteUrl(path);
  const ogImage = absoluteUrl("/images/og-cover.png");

  return {
    title,
    description,
    metadataBase: new URL(getSiteUrl()),
    alternates: { canonical },
    robots: isIndexable()
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: profile.name,
      locale: "es_AR",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${profile.name} | ${profile.role} en Mendoza`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
