import type { Metadata } from "next";
import { ogImages, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import InfoSection from "@/components/InfoSection";
import RegisterPanel from "@/components/RegisterPanel";
import { PostBody } from "@/components/PostBody";

export const metadata: Metadata = pageMeta({
  title: "Cấp phù hiệu xe hợp đồng, vào HTX ở Vũng Tàu",
  description:
    "Thủ tục cấp phù hiệu xe hợp đồng, xin vào hợp tác xã vận tải tại Vũng Tàu. HTX Vận Tải Vũng Tàu EV xử lý hồ sơ nhanh, đúng chuẩn Bộ GTVT.",
  path: "/cap-phu-hieu-va-vao-htx",
  image: ogImages.phuHieu,
});

const items = [
  {
    heading: "Thủ tục cấp phù hiệu xe hợp đồng tại Vũng Tàu",
    body: "Hướng dẫn đầy đủ hồ sơ, giấy tờ cần thiết để được cấp phù hiệu xe hợp đồng, xử lý trong vòng 24-48h.",
  },
  {
    heading: "Chi phí vào hợp tác xã vận tải",
    body: "Thông tin minh bạch về chi phí, quyền lợi khi gia nhập HTX Vận Tải Vũng Tàu EV cho chủ xe và tài xế.",
  },
  {
    heading: "Làm phù hiệu xe công nghệ Vũng Tàu",
    body: "Hỗ trợ tài xế chạy xe công nghệ (Green SM, Grab, Be...) hoàn thiện phù hiệu đúng quy định pháp luật.",
  },
  {
    heading: "Định vị xe tải, xe hợp đồng Vũng Tàu",
    body: "Lắp đặt thiết bị giám sát hành trình đạt chuẩn Bộ GTVT, đồng bộ dữ liệu phục vụ cấp phù hiệu và quản lý vận tải.",
  },
];

export default function PhuHieuPage() {
  return (
    <>
      <PageHero
        eyebrow="Dịch vụ pháp lý vận tải"
        crumb={{ name: "Cấp phù hiệu và vào HTX", path: "/cap-phu-hieu-va-vao-htx" }}
        title="Cấp Phù Hiệu Xe Vận Tải & Gia Nhập HTX"
        description="Xử lý hồ sơ phù hiệu xe hợp đồng nhanh chóng, hỗ trợ thủ tục gia nhập hợp tác xã vận tải tại Bà Rịa - Vũng Tàu."
      />
      <InfoSection title="Thông tin thủ tục" items={items} />
      <section className="mx-auto max-w-3xl px-4 pb-4 sm:px-6 lg:px-8">
        <PostBody
          content={[
            "## Làm phù hiệu xe hợp đồng ở Bà Rịa",
            "Từ ngày 1/7/2025, Bà Rịa, Phú Mỹ và Vũng Tàu thuộc TP Hồ Chí Minh, nên phù hiệu xe hợp đồng đi theo cơ quan của thành phố. Tài xế không tự nộp hồ sơ: HTX Vận tải Vũng Tàu EV là đơn vị vận tải, đứng ra đề nghị cấp phù hiệu cho xe vào HTX.",
            "Mang bản gốc căn cước, bằng lái, giấy đăng ký xe và giấy đăng kiểm tới trụ sở HTX ở 1218 Phạm Hùng, phường Bà Rịa. Xe còn biển trắng thì HTX hỗ trợ đổi sang biển vàng trước. Ai nộp, nộp ở đâu sau sáp nhập có ở bài [làm phù hiệu xe ở Vũng Tàu sau sáp nhập](/tin-tuc/lam-phu-hieu-xe-vung-tau-sau-sap-nhap); hồ sơ vào HTX có ở bài [hợp tác xã vận tải ở Vũng Tàu: tài xế ô tô điện cần chuẩn bị gì](/tin-tuc/hop-tac-xa-van-tai-vung-tau-tai-xe-o-to-dien-can-gi).",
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
