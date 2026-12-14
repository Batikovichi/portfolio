import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site-url";
import { SITES, SUBPAGES, sitePath, type SiteId } from "@/data/sites";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];
  return [{url:`${siteUrl}/dev`,priority:0.5},...(Object.keys(SITES) as SiteId[]).flatMap(site=>[{url:`${siteUrl}${sitePath(site)}`,priority:0.9},...SUBPAGES.map(page=>({url:`${siteUrl}${sitePath(site,page)}`,priority:0.8}))]),...projects.map(project=>({url:`${siteUrl}/projects/${project.slug}`,priority:0.7}))];
}
