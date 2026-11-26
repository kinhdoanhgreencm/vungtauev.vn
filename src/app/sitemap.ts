import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { posts } from "@/lib/posts";

// Ngày sửa nội dung gần nhất của các trang cố định; đổi khi sửa trang đó.
const PAGE_UPDATED: Record<string, string> = {
  "": "2026-11-26",
  "/vinfast-vung-tau": "2026-11-26",
  "/vinfast-ba-ria": "2026-11-26",
  "/mua-xe-vinfast-bien-vang-vung-tau": "2026-11-26",
  "/tu-van-ban-hang": "2026-11-26",
  "/dang-ky-green-sm": "2026-11-26",
  "/cap-phu-hieu-va-vao-htx": "2026-11-26",
  "/lien-he": "2026-11-26",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/vinfast-vung-tau`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/vinfast-ba-ria`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/mua-xe-vinfast-bien-vang-vung-tau`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/tu-van-ban-hang`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/dang-ky-green-sm`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/cap-phu-hieu-va-vao-htx`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/tin-tuc`,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/lien-he`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/tin-tuc/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const newest = posts.map((p) => p.date).sort().at(-1);
  const withDates = staticRoutes.map((r) => {
    const path = r.url.slice(siteConfig.url.length);
    const lastModified = path === "/tin-tuc" ? newest : PAGE_UPDATED[path];
    return lastModified ? { ...r, lastModified } : r;
  });

  return [...withDates, ...postRoutes];
}
