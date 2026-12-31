import type { MetadataRoute } from "next";
import { languageUrls } from "@/config/metadata";
import { pages } from "@/config/formats";
import { site } from "@/config/site";
import { localeCodes, localePath } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const legalUpdated = new Date(site.legalUpdated);
  const routes = [
    { slug: "", priority: 1.0 },
    ...pages.map((page) => ({ slug: page.slug, priority: page.type === "hub" ? 0.9 : 0.8 })),
  ];
  const translated = routes.flatMap(({ slug, priority }) =>
    localeCodes.map((lang) => ({
      url: new URL(localePath(lang, slug), site.url).href,
      lastModified,
      priority,
      alternates: { languages: languageUrls(slug) },
    })),
  );
  const legal = ["terms-of-service", "privacy-policy", "dmca", "contact"].map((slug) => ({
    url: `${site.url}/${slug}`,
    lastModified: legalUpdated,
    priority: 0.3,
  }));
  return [...translated, ...legal];
}
