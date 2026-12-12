import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_HANDLE } from "@/config";

interface ConstructMetadataProps {
  description?: string;
  image?: string | null;
  keywords?: string[];
  noIndex?: boolean;
  title?: string;
  url?: string;
}

export function constructMetadata({
  title,
  description = SITE_DESCRIPTION,
  image,
  url,
  noIndex = false,
  keywords,
  ...rest
}: ConstructMetadataProps &
  Omit<Metadata, keyof ConstructMetadataProps> = {}): Metadata {
  const pageTitle = title ? `${title} - ${SITE_NAME}` : SITE_NAME;

  return {
    title: pageTitle,
    description,
    keywords: [SITE_NAME, ...(keywords ?? [])],
    openGraph: {
      title: pageTitle,
      description,
      ...(image ? { images: image } : {}),
      url,
    },
    twitter: {
      title: pageTitle,
      description,
      ...(image
        ? {
            card: "summary_large_image" as const,
            images: [image],
          }
        : {}),
      creator: `@${SOCIAL_HANDLE}`,
    },
    metadataBase: new URL(SITE_URL),
    ...(url ? { alternates: { canonical: url } } : {}),
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    ...rest,
  };
}
