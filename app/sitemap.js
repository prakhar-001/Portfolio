import { siteUrl } from "@/data";

export default function sitemap() {
  return [{ url: siteUrl, lastModified: new Date() }];
}
