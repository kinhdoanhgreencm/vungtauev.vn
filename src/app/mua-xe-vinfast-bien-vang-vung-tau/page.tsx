import type { Metadata } from "next";
import { ogImages, pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import InfoSection from "@/components/InfoSection";
import RegisterPanel from "@/components/RegisterPanel";

export const metadata: Metadata = pageMeta({
  title: "Mua xe VinFast biển vàng ở Vũng Tàu, Bà Rịa",
  description:
    "Báo giá xe VinFast VF3, VF5, VF e34 biển vàng chạy dịch vụ tại Vũng Tàu. Hỗ trợ vay trả góp, thủ tục lăn bánh nhanh gọn cùng HTX Vận Tải Vũng Tàu EV.",
  path: "/mua-xe-vinfast-bien-vang-vung-tau",
  image: ogImages.bienVang,
});

const items = [
  {
    heading: "Giá xe VinFast VF5 biển vàng tại Vũng Tàu",
    body: "Cập nhật bảng giá lăn bánh VF5 biển vàng mới nhất, kèm ưu đãi dành riêng cho tài xế chạy dịch vụ, taxi công nghệ.",
  },
  {
    heading: "Vay mua xe VF3 chạy dịch vụ",
    body: "Hỗ trợ hồ sơ vay ngân hàng lên đến 80-85% giá trị xe, lãi suất ưu đãi, giải ngân nhanh cho tài xế chạy Green SM, Grab.",
  },
  {
    heading: "Thủ tục lăn bánh xe điện biển vàng",
    body: "HTX hỗ trợ trọn gói thủ tục đăng ký biển vàng, phù hiệu xe hợp đồng, đảm bảo đúng quy định vận tải hiện hành.",
  },
  {
    heading: "Xe điện VF e34 chạy taxi Vũng Tàu",
    body: "Tư vấn dòng xe phù hợp với nhu cầu chạy taxi, dịch vụ đường dài tại khu vực Bà Rịa - Vũng Tàu và lân cận.",
  },
];

export default function VinfastPage() {
  return (
    <>
      <PageHero
        eyebrow="Đại lý ủy quyền VinFast"
        crumb={{ name: "Mua xe VinFast biển vàng", path: "/mua-xe-vinfast-bien-vang-vung-tau" }}
        title="Mua Xe VinFast Biển Vàng Tại Vũng Tàu"
        description="Trả góp linh hoạt, thủ tục nhanh gọn - đồng hành cùng tài xế chuyển đổi sang xe điện chạy dịch vụ."
        />
      <InfoSection title="Thông tin cần biết" items={items} />
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <Link
          href="/vinfast-vung-tau"
          className="text-sm font-semibold text-ocean hover:underline"
        >
          Xem đầy đủ bảng giá VinFast VF3-VF9 tại Vũng Tàu →
        </Link>
        <Link
          href="/tu-van-ban-hang"
          className="mt-2 block text-sm font-semibold text-ocean hover:underline"
        >
          Đăng ký tư vấn mua xe trả góp →
        </Link>
      </div>
      <section className="h-sec ">
        <div className="wrap">
          <div className="max-w-2xl">
            <RegisterPanel />
          </div>
        </div>
      </section>
    </>
  );
}
