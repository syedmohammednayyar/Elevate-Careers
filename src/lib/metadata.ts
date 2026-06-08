import type { Metadata } from "next";
import { COMPANY } from "./constants";

export const baseMetadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    default: `${COMPANY.name} | ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  keywords: [
    "career counseling",
    "resume building",
    "interview preparation",
    "placement assistance",
    "LinkedIn optimization",
    "career guidance",
    "mock interviews",
    "career mentoring",
    "Bengaluru",
    "India",
  ],
  authors: [{ name: COMPANY.name, url: COMPANY.url }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY.url,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | ${COMPANY.tagline}`,
    description: COMPANY.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | ${COMPANY.tagline}`,
    description: COMPANY.description,
  },
  robots: { index: true, follow: true },
};

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title: `${title} | ${COMPANY.name}`, description },
  };
}
