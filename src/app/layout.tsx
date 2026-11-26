import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./site-theme.css";
import SiteChrome from "@/components/SiteChrome";
import FloatingContact from "@/components/FloatingContact";
import { siteConfig, socialLinks } from "@/lib/site-config";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Hợp Tác Xã Vận Tải Vũng Tàu EV | Phù Hiệu, Green SM",
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "HTX Vận Tải Vũng Tàu EV chuyên cấp phù hiệu xe hợp đồng, hỗ trợ mua xe VinFast biển vàng và đăng ký đối tác Green SM Partner tại Bà Rịa Vũng Tàu.",
  keywords: [
    "vũng tàu ev",
    "htx vận tải vũng tàu ev",
    "hợp tác xã vũng tàu ev",
    "đăng ký green sm",
    "cấp phù hiệu xe vận tải",
  ],
  alternates: { canonical: "/" },
  // Mã xác minh Google Search Console (thẻ meta). Đặt GOOGLE_SITE_VERIFICATION trên Vercel rồi build lại.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Hợp Tác Xã Vận Tải Vũng Tàu EV",
    description:
      "Cấp phù hiệu xe hợp đồng, mua xe VinFast biển vàng trả góp và đăng ký đối tác Green SM Partner tại Bà Rịa - Vũng Tàu.",
    images: [
      {
        url: "/bang-hieu-vungtau-ev.jpg",
        width: 1668,
        height: 943,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hợp Tác Xã Vận Tải Vũng Tàu EV",
    description:
      "Cấp phù hiệu xe hợp đồng, mua xe VinFast biển vàng trả góp và đăng ký đối tác Green SM Partner tại Bà Rịa - Vũng Tàu.",
    images: ["/bang-hieu-vungtau-ev.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": `${siteConfig.url}/#htx`,
  name: siteConfig.name,
  legalName: siteConfig.name,
  alternateName: siteConfig.alternateNames,
  taxID: siteConfig.taxId,
  url: siteConfig.url,
  image: `${siteConfig.url}/logo-website.png`,
  email: siteConfig.email,
  telephone: siteConfig.hotline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1218, Đường Phạm Hùng, Khu phố Phước Hạnh, Phường Bà Rịa",
    addressLocality: "Thành phố Hồ Chí Minh",
    addressCountry: "VN",
  },
  areaServed: siteConfig.areaServed.map((name) => ({
    "@type": "City",
    name,
  })),
  // co-ev.vn khai báo HTX là subOrganization của EV Green; bên này khai báo chiều ngược lại
  // để ba website nối thành một hệ thống trong dữ liệu có cấu trúc.
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://co-ev.vn/#to-chuc",
    name: "Công ty Cổ phần EV Green",
    url: "https://co-ev.vn",
  },
  sameAs: [...socialLinks.map((s) => s.href), "https://co-ev.vn/hop-tac-xa/van-tai-vung-tau-ev"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <meta property="fb:pages" content="61593920117815" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-W3062W1C58"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-W3062W1C58');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteChrome>{children}</SiteChrome>
        <FloatingContact />
      </body>
    </html>
  );
}
