import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RegisterPanel from "@/components/RegisterPanel";
import { PostBody } from "@/components/PostBody";
import { faqOf, type Post } from "@/lib/posts";
import { ogImages, pageMeta } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { trangBaRia } from "@/lib/trang-vinfast-ba-ria";

// Trang đích địa phương cho từ khóa "VinFast Bà Rịa": trụ sở HTX nằm ở phường Bà Rịa.
// Nội dung viết ở bai-nhap/trang-vinfast-ba-ria.md, chuyển sang src/lib/trang-vinfast-ba-ria.ts.

const PATH = "/vinfast-ba-ria";

export const metadata: Metadata = pageMeta({
  title: trangBaRia.seoTitle,
  description: trangBaRia.seoDescription,
  path: PATH,
  image: ogImages.limoGreen,
});

export default function VinfastBaRiaPage() {
  const faq = faqOf({ ...trangBaRia, slug: "vinfast-ba-ria", date: "", category: "" } as Post);

  const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": `${siteConfig.url}${PATH}#htx-ba-ria`,
    name: siteConfig.name,
    url: `${siteConfig.url}${PATH}`,
    image: `${siteConfig.url}/bang-hieu-vungtau-ev.jpg`,
    telephone: siteConfig.hotline,
    email: siteConfig.email,
    taxID: siteConfig.taxId,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1218 Đường Phạm Hùng, Khu phố Phước Hạnh",
      addressLocality: "Phường Bà Rịa",
      addressRegion: "Thành phố Hồ Chí Minh",
      addressCountry: "VN",
    },
    areaServed: ["Bà Rịa", "Phú Mỹ", "Long Điền", "Đất Đỏ", "Châu Đức", "Xuyên Mộc", "Vũng Tàu"].map(
      (name) => ({ "@type": "Place", name }),
    ),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
      />
      {faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      <PageHero
        eyebrow="VinFast Bà Rịa"
        crumb={{ name: "VinFast Bà Rịa", path: PATH }}
        title={trangBaRia.title}
        description={trangBaRia.excerpt}
      />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <PostBody content={trangBaRia.content} />
      </article>

      <section id="lien-he-ba-ria" className="h-sec ">
        <div className="wrap">
          <div className="max-w-2xl">
            <RegisterPanel
              title="Hẹn giờ ghé HTX ở Bà Rịa"
              text="Để lại số điện thoại, nhân viên HTX gọi lại trong giờ làm việc."
            />
          </div>
        </div>
      </section>
    </>
  );
}
