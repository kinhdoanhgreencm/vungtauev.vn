import type { Metadata } from "next";
import { ogImages, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import InfoSection from "@/components/InfoSection";
import RegisterPanel from "@/components/RegisterPanel";
import { PostBody } from "@/components/PostBody";

export const metadata: Metadata = pageMeta({
  title: "Đăng Ký Green SM Partner Tại Vũng Tàu",
  description:
    "Hướng dẫn đăng ký tài xế và gia nhập Green SM Partner tại Vũng Tàu cùng HTX Vận Tải Vũng Tàu EV. Chiết khấu tốt, hỗ trợ tài xế 24/7.",
  path: "/dang-ky-green-sm",
  image: ogImages.nenTang,
});

const items = [
  {
    heading: "Đăng ký tài xế Green SM Partner tại Vũng Tàu",
    body: "Hướng dẫn chi tiết quy trình đăng ký tài khoản, hồ sơ cần chuẩn bị và các bước xét duyệt tài xế Green SM Partner.",
  },
  {
    heading: "Gia nhập Green SM Partner",
    body: "Hỗ trợ chủ xe đăng ký trở thành đối tác Green SM Partner, quản lý đội xe và tối ưu vận hành cùng HTX.",
  },
  {
    heading: "Chiết khấu Green SM Partner qua HTX",
    body: "Tài xế gia nhập qua HTX Vận Tải Vũng Tàu EV được hỗ trợ mức chiết khấu cạnh tranh và tư vấn tối ưu doanh thu.",
  },
  {
    heading: "Hướng dẫn đăng ký đối tác Green SM",
    body: "Giải đáp các thắc mắc thường gặp về điều kiện xe, giấy tờ pháp lý và thời gian xét duyệt hồ sơ đối tác.",
  },
];

export default function GreenSmPage() {
  return (
    <>
      <PageHero
        eyebrow="Đối tác Green SM Partner"
        crumb={{ name: "Đăng ký Green SM Partner", path: "/dang-ky-green-sm" }}
        title="Đăng Ký Green SM Partner Tại Vũng Tàu"
        description="Gia nhập đội ngũ tài xế xe điện Green SM cùng HTX Vận Tải Vũng Tàu EV - hỗ trợ hồ sơ, chiết khấu và vận hành."
      />
      <InfoSection title="Quy trình đăng ký" items={items} />
      <section className="mx-auto max-w-3xl px-4 pb-4 sm:px-6 lg:px-8">
        <PostBody
          content={[
            "## Đăng ký Green SM ở Bà Rịa, Phú Mỹ",
            "Tài xế ở Bà Rịa, Phú Mỹ, Long Điền, Đất Đỏ và Xuyên Mộc đăng ký Green SM Partner tại trụ sở HTX ở 1218 Phạm Hùng, phường Bà Rịa, hoặc được hướng dẫn hồ sơ từ xa. Đăng ký app qua HTX không tốn phí, không ký quỹ, và cùng một xe mở được cả Green SM lẫn Grab.",
            "Điều kiện xe, giấy tờ và các bước có ở bài [đăng ký Green SM Partner ở Vũng Tàu](/tin-tuc/dang-ky-green-sm-partner-vung-tau-dieu-kien-giay-to). Muốn chạy thêm Grab, xem bài [xe điện chạy Grab ở Vũng Tàu](/tin-tuc/xe-dien-chay-grab-vung-tau). Địa chỉ và khu vực phục vụ có ở trang [VinFast Bà Rịa](/vinfast-ba-ria).",
          ]}
        />
      </section>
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
