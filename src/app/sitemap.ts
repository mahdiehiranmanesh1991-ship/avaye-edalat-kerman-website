import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { lawyers } from "@/lib/lawyers";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/articles",
    ...articles.map(article => `/articles/${article.slug}`),
    ...lawyers.map(lawyer => `/lawyers/${lawyer.slug}`),
  ].map(path => ({ url: site.url + path }));
}
