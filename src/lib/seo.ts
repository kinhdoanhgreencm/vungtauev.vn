import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import type { Post } from "@/lib/posts";

// Ảnh chia sẻ 1200×630 trong public/og, mỗi nhóm trang một ảnh (thay cho ảnh bảng hiệu dùng chung).
export const ogImages = {
  macDinh: "/bang-hieu-vungtau-ev.jpg",
  limoGreen: "/og/limo-green.jpg",
  tuVanChonXe: "/og/tu-van-chon-xe.jpg",
  tramSac: "/og/tram-sac.jpg",
  nenTang: "/og/nen-tang.jpg",
  phuHieu: "/og/phu-hieu.jpg",
  bienVang: "/og/bien-vang.jpg",
  doiXe: "/og/doi-xe.jpg",
} as const;

/**
 * Metadata cho một trang: title, description, canonical, cùng Open Graph và Twitter của chính trang đó.
 * Next ghép metadata theo từng khoá, nên trang con không khai openGraph sẽ lấy nguyên og:url, og:title
 * của trang chủ; hàm này khai đủ để mỗi trang chia sẻ đúng tiêu đề, đường dẫn và ảnh của mình.
 */
export function pageMeta({
  title,
  description,
  path,
  image = ogImages.macDinh,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const url = path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
  const isDefault = image === ogImages.macDinh;
  const images = [
    {
      url: image,
      width: isDefault ? 1668 : 1200,
      height: isDefault ? 943 : 630,
      alt: title,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "vi_VN",
      url,
      siteName: siteConfig.name,
      title,
      description,
      images,
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime: publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Ảnh chia sẻ của bài: theo từ trong slug trước, rồi theo chuyên mục. */
export function postImage(post: Pick<Post, "slug" | "category">) {
  const s = post.slug;
  if (/tram-sac/.test(s)) return ogImages.tramSac;
  if (/limo/.test(s)) return ogImages.limoGreen;
  if (/vf3|vf5|showroom|vinfast/.test(s)) return ogImages.tuVanChonXe;
  if (/phu-hieu|hop-tac-xa/.test(s)) return ogImages.phuHieu;
  if (/green-sm|grab/.test(s)) return ogImages.nenTang;
  if (post.category === "Hạ tầng EV") return ogImages.tramSac;
  if (post.category === "Mua xe VinFast") return ogImages.tuVanChonXe;
  return ogImages.doiXe;
}
