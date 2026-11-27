import type { Metadata } from "next";
import { ogImages, pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import InfoSection from "@/components/InfoSection";
import RegisterPanel from "@/components/RegisterPanel";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMeta({
  title: "VinFast Vũng Tàu 2026: bảng giá xe điện, tư vấn chọn xe",
  description:
    "VinFast Vũng Tàu: giá VF 3, VF 5, VF 6, VF 7, VF 8, VF 9, Limo Green, tư vấn chọn xe chạy dịch vụ, lái thử, làm biển vàng và mở app Green SM, Grab.",
  path: "/vinfast-vung-tau",
  image: ogImages.tuVanChonXe,
});

const models = [
  "VinFast VF3",
  "VinFast VF5",
  "VinFast VF6",
  "VinFast VF7",
  "VinFast VF8",
  "VinFast VF9",
  "Limo Green",
];

const taxiItems = [
  {
    heading: "Chạy taxi, xe công nghệ với xe điện VinFast",
    body: "Xe điện VinFast tại Vũng Tàu giúp tài xế tiết kiệm chi phí nhiên liệu, phù hợp chạy Green SM, xe hợp đồng đường dài lẫn nội thành.",
  },
  {
    heading: "Đăng ký đối tác Green SM Partner",
    body: "HTX Vận Tải Vũng Tàu EV hỗ trợ tài xế đăng ký làm đối tác Green SM ngay sau khi nhận xe, tối ưu chiết khấu và cuốc chạy.",
  },
  {
    heading: "Xe điện VinFast phù hợp chạy dịch vụ",
    body: "VF3, VF5 phù hợp chạy nội thành, taxi công nghệ; Limo Green và VF8, VF9 phù hợp chạy dịch vụ đường dài, đưa đón gia đình.",
  },
  {
    heading: "Hỗ trợ thủ tục phù hiệu xe hợp đồng",
    body: "Đăng ký biển vàng, cấp phù hiệu xe vận tải được HTX hỗ trợ trọn gói, đúng quy định của Sở GTVT.",
  },
];

const testDriveItems = [
  {
    heading: "Đặt lịch lái thử tận nơi",
    body: "Để lại số điện thoại, đội ngũ tư vấn sắp xếp lịch lái thử VinFast tại nhà hoặc showroom theo thời gian bạn thuận tiện.",
  },
  {
    heading: "Giao xe tận nơi tại Vũng Tàu",
    body: "Sau khi hoàn tất hồ sơ, HTX hỗ trợ giao xe tận nhà, hướng dẫn sử dụng và bàn giao giấy tờ đầy đủ.",
  },
];

const faqs = [
  {
    question: "VinFast Vũng Tàu ở đâu?",
    answer: `HTX Vận Tải Vũng Tàu EV - đơn vị tư vấn xe điện VinFast tại khu vực Vũng Tàu - có địa chỉ tại ${siteConfig.address}.`,
  },
  {
    question: "Vũng Tàu còn thuộc tỉnh Bà Rịa - Vũng Tàu không?",
    answer:
      "Từ 1/7/2025, khu vực Vũng Tàu đã sáp nhập vào Thành phố Hồ Chí Minh, tỉnh Bà Rịa - Vũng Tàu không còn là đơn vị hành chính độc lập. Khu vực này vẫn là địa bàn hoạt động trọng điểm của HTX Vận Tải Vũng Tàu EV.",
  },
  {
    question: "Mua xe VinFast ở Vũng Tàu để chạy dịch vụ thì hợp tác xã lo những gì?",
    answer:
      "Hợp tác xã lo hồ sơ đăng ký biển vàng kinh doanh vận tải, phù hiệu xe hợp đồng và mở app Green SM Partner, Grab cho xe. Phí đăng ký app miễn phí. Xe đang biển trắng thì hợp tác xã hỗ trợ đổi sang biển vàng.",
  },
  {
    question: "Có thể đặt lịch lái thử xe VinFast tại Vũng Tàu không?",
    answer:
      "Có, bạn có thể đăng ký lái thử tận nơi hoặc tại showroom thông qua form đăng ký trên trang này hoặc gọi trực tiếp hotline.",
  },
];

export default function VinfastVungTauPage() {
  const mapAddressQuery = encodeURIComponent(siteConfig.address);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        eyebrow="VinFast Vũng Tàu"
        crumb={{ name: "VinFast Vũng Tàu", path: "/vinfast-vung-tau" }}
        title="VinFast Vũng Tàu - Bảng Giá Xe Điện & Tư Vấn Mua Xe 2026"
        description="Tư vấn ô tô điện VinFast tại khu vực Vũng Tàu (TP.HCM): bảng giá VF3-VF9, Limo Green, đặt lịch lái thử, giao xe tận nơi, làm biển vàng chạy dịch vụ."
      />

      <section id="bang-gia" className="wrap py-14">
        <Reveal>
          <h2 className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-semibold text-navy">
            Bảng giá VinFast VF3 - VF9 tại Vũng Tàu
          </h2>
          <p className="mt-2 text-slate-600">
            Giá bán thay đổi theo chương trình khuyến mãi từng thời điểm. Để
            lại thông tin để nhận báo giá chính xác và ưu đãi mới nhất.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-dark">
                <tr>
                  <th className="px-5 py-3 font-semibold">Dòng xe</th>
                  <th className="px-5 py-3 font-semibold">Giá tham khảo</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model, i) => (
                  <tr
                    key={model}
                    className={i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}
                  >
                    <td className="border-t border-slate-200 px-5 py-3 font-medium text-dark">
                      {model}
                    </td>
                    <td className="border-t border-slate-200 px-5 py-3 text-slate-600">
                      Liên hệ nhận báo giá mới nhất
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <div id="taxi-green-sm">
        <InfoSection
          title="Xe điện VinFast chạy taxi & Green SM tại Vũng Tàu"
          items={taxiItems}
        />
      </div>

      <section id="showroom" className="wrap py-14">
        <Reveal>
          <h2 className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-semibold text-navy">
            Showroom / Đại lý VinFast tại Vũng Tàu
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal delay={100}>
            <div className="space-y-3 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-dark">Địa chỉ: </span>
                {siteConfig.address}
              </p>
              <p>
                <span className="font-semibold text-dark">Hotline: </span>
                <a href={`tel:${siteConfig.hotline.replace(/\s/g, "")}`} className="text-primary font-semibold">
                  {siteConfig.hotline}
                </a>
              </p>
              <p>
                <span className="font-semibold text-dark">Khu vực phục vụ: </span>
                Vũng Tàu, <Link href="/vinfast-ba-ria" className="text-ocean hover:underline">Bà Rịa</Link>, Phú Mỹ và các khu vực lân cận.
              </p>
              <a
                href={`https://www.google.com/maps?q=${mapAddressQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold text-ocean hover:underline"
              >
                Xem đường đi trên Google Maps →
              </a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <iframe
                title="Bản đồ VinFast Vũng Tàu - HTX Vận Tải Vũng Tàu EV"
                src="https://www.google.com/maps/embed?pb=!3m2!1svi!2s!4v1789201506100!5m2!1svi!2s!6m8!1m7!1sQ7hpQmz476zFEUZoSfms6w!2m2!1d10.49998663758045!2d107.1919998524289!3f216.11765677923947!4f-3.4481687882588687!5f0.4000000000000002"
                className="h-64 w-full"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <div id="lai-thu-giao-xe">
        <InfoSection
          title="Đặt lịch lái thử & Giao xe tận nơi"
          items={testDriveItems}
        />
      </div>

      <section id="bien-vang" className="wrap py-14">
        <Reveal>
          <h2 className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-semibold text-navy">
            Mua xe VinFast biển vàng để chạy dịch vụ
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Xe mua để chạy Green SM Partner hay Grab cần biển vàng và phù hiệu.
            HTX Vận Tải Vũng Tàu EV làm hai việc này cho xe mới; xe đang biển
            trắng thì được hỗ trợ đổi sang biển vàng. Sau đó hợp tác xã mở app
            cho tài xế, phí đăng ký app miễn phí.
          </p>
          <Link
            href="/mua-xe-vinfast-bien-vang-vung-tau"
            className="mt-4 inline-block font-semibold text-ocean hover:underline"
          >
            Xem xe VinFast biển vàng chạy dịch vụ →
          </Link>
          <Link
            href="/tu-van-ban-hang"
            className="mt-2 block font-semibold text-ocean hover:underline"
          >
            Đăng ký tư vấn mua xe VinFast →
          </Link>
        </Reveal>
      </section>

      <section className="wrap pb-4">
        <Reveal>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-dark">
              VinFast Phú Mỹ, Bà Rịa Vũng Tàu
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Ngoài khu vực trung tâm Vũng Tàu, HTX Vận Tải Vũng Tàu EV còn hỗ
              trợ tư vấn, giao xe và làm thủ tục cho khách hàng tại khu vực
              Phú Mỹ, Bà Rịa và các phường lân cận - cùng thuộc địa bàn Thành
              phố Hồ Chí Minh sau sáp nhập hành chính.
            </p>
            <Link
              href="/vinfast-ba-ria"
              className="mt-3 inline-block text-sm font-semibold text-ocean hover:underline"
            >
              Xem trang VinFast Bà Rịa: trụ sở, biển vàng, mở app →
            </Link>
            <Link
              href="/tin-tuc/vinfast-phu-my-ba-ria-vung-tau"
              className="mt-1 block text-sm font-semibold text-ocean hover:underline"
            >
              VinFast Phú Mỹ: chọn xe và chỗ sạc trên quốc lộ 51 →
            </Link>
          </div>
        </Reveal>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-semibold text-navy">
            Câu hỏi thường gặp
          </h2>
        </Reveal>
        <div className="mt-8 space-y-4">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 80}>
              <details className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer list-none text-base font-semibold text-dark">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="lien-he-dia-chi" className="h-sec ">
        <div className="wrap">
          <div className="max-w-2xl">
            <RegisterPanel />
          </div>
        </div>
      </section>
    </>
  );
}
