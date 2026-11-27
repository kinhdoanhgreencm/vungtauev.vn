import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 27/11/2026: gỡ bài nói vay trả góp, lợi nhuận (trái quy tắc truyền thông)
      {
        source: "/tin-tuc/taxi-vinfast-vung-tau-chi-phi-loi-nhuan",
        destination: "/mua-xe-vinfast-bien-vang-vung-tau",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
