import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://gasnhaminh.com"),
  title: "Đổi Gas TP.HCM Giao 15P — V-Gas 12kg 500K | Gas Nhà Mình",
  description: "Đổi gas gia đình & chung cư TP.HCM giao 15P (5 chi nhánh + 30 đại lý). Nguyên tem QR đủ 12kg, đo rò rỉ bằng máy & vệ sinh bếp miễn phí. Gọi: 0888 113 831.",
  keywords: [
    "gas nhà mình",
    "đặt gas",
    "đặt gas online",
    "đổi gas gần đây",
    "giao gas nhanh",
    "giao gas tận nhà",
    "đổi bình gas 12kg",
    "đổi gas chính hãng",
    "giao gas hỏa tốc 15 phút",
    "gas quận 12",
    "đổi gas quận 8",
    "đổi gas tân phú",
    "đổi gas quận 6",
    "đổi gas hóc môn",
    "bảng giá gas hôm nay",
    "tiệm gas gần đây uy tín",
    "đổi bình gas 12kg giá bao nhiêu",
    "số điện thoại gọi gas tphcm",
  ],
  authors: [{ name: "Gas Nhà Mình" }],
  alternates: {
    canonical: "https://gasnhaminh.com",
  },
  openGraph: {
    title: "Đổi Bình Gas Chính Hãng TP.HCM – Giao 15P | Gas Nhà Mình",
    description: "Dịch vụ đổi bình gas 12kg, 45kg chính hãng giao tận nhà 15–20 phút tại TP.HCM. Đủ 12kg chuẩn hãng, nguyên tem chống giả, kiểm tra van miễn phí. Gọi: 0888 113 831.",
    url: "https://gasnhaminh.com",
    siteName: "Gas Nhà Mình",
    images: [
      {
        url: "/hero_gasnhaminh.jpg",
        width: 1200,
        height: 630,
        alt: "Gas Nhà Mình - Giao Gas Siêu Tốc TP.HCM",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Đổi Bình Gas Chính Hãng TP.HCM – Giao 15P | Gas Nhà Mình",
    description: "Dịch vụ đổi bình gas 12kg, 45kg chính hãng giao tận nhà 15–20 phút tại TP.HCM. Hotline: 0888 113 831.",
    images: ["/hero_gasnhaminh.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    telephone: false,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

async function getDomainConfig() {
  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gasnhaminh.com";
    const domain = siteUrl.replace(/^https?:\/\//, "").split("/")[0].split(":")[0] || "gasnhaminh.com";
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://crm.gasnhaminh.com";
    const res = await fetch(`${API_URL}/api/v1/domain_configs?domain=${domain}`, { next: { revalidate: 300 } });
    if (res.ok) {
      const json = await res.json();
      if (json.status === 'success' && json.data && json.data.length > 0) {
        return json.data[0];
      }
    }
  } catch (error) {
    console.error("Failed to fetch domain config:", error);
  }
  return {
    ga4MeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-6CP6ETY5GS",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18424275416",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const domainConfig = await getDomainConfig();
  const GA_MEASUREMENT_ID = domainConfig.ga4MeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-6CP6ETY5GS";
  const GTM_ID = domainConfig.gtmId || process.env.NEXT_PUBLIC_GTM_ID || "";
  const GOOGLE_ADS_ID = domainConfig.googleAdsId || process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18424275416";

  return (
    <html lang="vi" className={inter.variable}>
      <head>
        {/* ─── Resource Hints ────────────────────────────────────────────── */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://crm.gasnhaminh.com" />
        <meta name="theme-color" content="#E02424" />

        {/* ─── Local SEO & Geo Meta Tags (TP.HCM) ───────────────────────── */}
        <meta name="geo.region" content="VN-SG" />
        <meta name="geo.placename" content="Thành phố Hồ Chí Minh" />
        <meta name="geo.position" content="10.7428;106.6634" />
        <meta name="ICBM" content="10.7428, 106.6634" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
                  "@id": "https://gasnhaminh.com/#business",
                  "name": "GAS NHÀ MÌNH",
                  "url": "https://gasnhaminh.com",
                  "image": "https://gasnhaminh.com/logo.png",
                  "telephone": "0888 113 831",
                  "priceRange": "500.000đ - 1.730.000đ",
                  "currenciesAccepted": "VND",
                  "paymentAccepted": "Tiền mặt, Chuyển khoản",
                  "description": "Dịch vụ đổi bình gas 12kg chính hãng chăm sóc gian bếp hộ gia đình & căn hộ chung cư TP.HCM. Điều phối 5 chi nhánh và hơn 30 đại lý liên kết giao 15 phút, nguyên tem màng co QR chuẩn nhà máy, đo rò rỉ máy chuyên dụng và vệ sinh họng bếp miễn phí.",
                  "knowsAbout": [
                    "Đổi bình gas gia đình 12kg chính hãng tại TP.HCM",
                    "Bảo dưỡng và vệ sinh bếp gas gia đình miễn phí",
                    "Kiểm tra rò rỉ khí gas và thay dây dẫn gas chống chuột",
                    "Giao bình gas Petrolimex, V-Gas, Tuấn Khang tận bếp 15 phút",
                    "Tư vấn an toàn gian bếp và thiết bị van gas tự ngắt"
                  ],
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "1009 Phạm Thế Hiển, Phường Chánh Hưng",
                    "addressLocality": "Quận 8",
                    "addressRegion": "Thành phố Hồ Chí Minh",
                    "postalCode": "700000",
                    "addressCountry": "VN"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 10.7428,
                    "longitude": 106.6634
                  },
                  "sameAs": [
                    "https://www.facebook.com/gasnhaminh/",
                    "https://zalo.me/0888113831"
                  ],
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+84-888-113-831",
                    "contactType": "customer service",
                    "areaServed": "VN",
                    "availableLanguage": "Vietnamese"
                  },
                  "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Dịch vụ giao gas và đổi bình gas chính hãng",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Đổi bình gas dân dụng 12kg giao tận nhà 15 phút"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Cung ứng bình gas công nghiệp 45kg cho nhà hàng, quán ăn"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Kiểm tra rò rỉ van dây an toàn và vệ sinh bếp miễn phí"
                        }
                      }
                    ]
                  },
                  "areaServed": {
                    "@type": "City",
                    "name": "Thành phố Hồ Chí Minh"
                  },
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                      "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                    ],
                    "opens": "06:00",
                    "closes": "22:00"
                  },
                  "department": [
                    {
                      "@type": "HomeAndConstructionBusiness",
                      "name": "Gas Nhà Mình - Chi nhánh Quận 8",
                      "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": 10.7428,
                        "longitude": 106.6634
                      },
                      "url": "https://gasnhaminh.com/giao-gas/quan-8",
                      "image": "https://gasnhaminh.com/logo.png",
                      "priceRange": "500.000đ - 1.730.000đ",
                      "telephone": "0888 113 831",
                      "openingHoursSpecification": {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                        "opens": "06:00",
                        "closes": "22:00"
                      },
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "1009 Phạm Thế Hiển, Phường Chánh Hưng",
                        "addressLocality": "Quận 8",
                        "addressRegion": "Thành phố Hồ Chí Minh",
                        "postalCode": "700000",
                        "addressCountry": "VN"
                      }
                    },
                    {
                      "@type": "HomeAndConstructionBusiness",
                      "name": "Gas Nhà Mình - Chi nhánh Tân Phú",
                      "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": 10.7818,
                        "longitude": 106.6262
                      },
                      "url": "https://gasnhaminh.com/giao-gas/tan-phu",
                      "image": "https://gasnhaminh.com/logo.png",
                      "priceRange": "500.000đ - 1.730.000đ",
                      "telephone": "0888 113 831",
                      "openingHoursSpecification": {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                        "opens": "06:00",
                        "closes": "22:00"
                      },
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "36 Nguyễn Văn Huyên, Phường Phú Thọ Hòa",
                        "addressLocality": "Quận Tân Phú",
                        "addressRegion": "Thành phố Hồ Chí Minh",
                        "postalCode": "700000",
                        "addressCountry": "VN"
                      }
                    },
                    {
                      "@type": "HomeAndConstructionBusiness",
                      "name": "Gas Nhà Mình - Chi nhánh Bà Điểm (Hóc Môn)",
                      "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": 10.8402,
                        "longitude": 106.5985
                      },
                      "url": "https://gasnhaminh.com/giao-gas/hoc-mon",
                      "image": "https://gasnhaminh.com/logo.png",
                      "priceRange": "500.000đ - 1.730.000đ",
                      "telephone": "0888 113 831",
                      "openingHoursSpecification": {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                        "opens": "06:00",
                        "closes": "22:00"
                      },
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "64A Nguyễn Thị Hai, Xã Bà Điểm",
                        "addressLocality": "Huyện Hóc Môn",
                        "addressRegion": "Thành phố Hồ Chí Minh",
                        "postalCode": "700000",
                        "addressCountry": "VN"
                      }
                    },
                    {
                      "@type": "HomeAndConstructionBusiness",
                      "name": "Gas Nhà Mình - Chi nhánh Tân Hiệp (Hóc Môn)",
                      "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": 10.8931,
                        "longitude": 106.5682
                      },
                      "url": "https://gasnhaminh.com/giao-gas/hoc-mon",
                      "image": "https://gasnhaminh.com/logo.png",
                      "priceRange": "500.000đ - 1.730.000đ",
                      "telephone": "0888 113 831",
                      "openingHoursSpecification": {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                        "opens": "06:00",
                        "closes": "22:00"
                      },
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "111/7H Ấp Thới Tây 2, Tân Hiệp 18, Xã Tân Hiệp",
                        "addressLocality": "Huyện Hóc Môn",
                        "addressRegion": "Thành phố Hồ Chí Minh",
                        "postalCode": "700000",
                        "addressCountry": "VN"
                      }
                    },
                    {
                      "@type": "HomeAndConstructionBusiness",
                      "name": "Gas Nhà Mình - Chi nhánh Quận 6 (Cư Xá Bình Phú)",
                      "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": 10.7456,
                        "longitude": 106.6341
                      },
                      "url": "https://gasnhaminh.com/giao-gas/quan-6",
                      "image": "https://gasnhaminh.com/logo.png",
                      "priceRange": "500.000đ - 1.730.000đ",
                      "telephone": "0888 113 831",
                      "openingHoursSpecification": {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                        "opens": "06:00",
                        "closes": "22:00"
                      },
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "14R Đường 32B Cư Xá Bình Phú, Phường 10",
                        "addressLocality": "Quận 6",
                        "addressRegion": "Thành phố Hồ Chí Minh",
                        "postalCode": "700000",
                        "addressCountry": "VN"
                      }
                    }
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://gasnhaminh.com/#website",
                  "name": "Gas Nhà Mình",
                  "url": "https://gasnhaminh.com",
                  "inLanguage": "vi-VN",
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": "https://gasnhaminh.com/bang-gia?q={search_term_string}"
                    },
                    "query-input": "required name=search_term_string"
                  },
                  "description": "Dịch vụ giao gas tận nhà siêu tốc 15–20 phút tại TP.HCM. Đổi bình gas chính hãng 12kg, 45kg đủ trọng lượng chuẩn nhà máy, nguyên tem chống giả."
                },
                {
                  "@type": "Service",
                  "@id": "https://gasnhaminh.com/#service-delivery",
                  "name": "Dịch vụ đổi bình gas & giao gas tận nhà 15 phút",
                  "serviceType": "Giao gas siêu tốc",
                  "provider": {
                    "@id": "https://gasnhaminh.com/#business"
                  },
                  "areaServed": {
                    "@type": "City",
                    "name": "Thành phố Hồ Chí Minh"
                  },
                  "description": "Dịch vụ đổi bình gas 12kg, 45kg giao tận nơi trong 15–20 phút tại 24 quận huyện TP.HCM. Bình chính hãng nguyên tem niêm phong, kiểm tra rò rỉ van bếp miễn phí."
                }
              ]
            })
          }}
        />
      </head>
      <body>
        {/* ─── Non-blocking Tracking Scripts (lazyOnload để không chặn TBT/LCP) ─── */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-gtag-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
            ${GA_MEASUREMENT_ID ? `gtag('config', '${GA_MEASUREMENT_ID}');` : ""}
          `}
        </Script>
        {GTM_ID && (
          <Script id="google-gtm-init" strategy="lazyOnload">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
      </body>
    </html>
  );
}
