export interface SeoConfig {
  siteName: string;
  title: string;
  description: string;
  url: string;
  ogImage?: string;
}

export function buildMetadata(config: SeoConfig) {
  return {
    title: {
      default: config.title,
      template: `%s | ${config.siteName}`,
    },
    description: config.description,
    metadataBase: new URL(config.url),
    openGraph: {
      type: "website" as const,
      siteName: config.siteName,
      title: config.title,
      description: config.description,
      url: config.url,
      ...(config.ogImage ? { images: [{ url: config.ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image" as const,
      title: config.title,
      description: config.description,
    },
  };
}
