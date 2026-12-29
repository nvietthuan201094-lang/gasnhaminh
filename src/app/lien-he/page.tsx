import type { Metadata } from 'next';
import Link from 'next/link';
import { HOTLINE_DISPLAY, HOTLINE_TEL, ZALO_URL } from '@/lib/districts';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gasnhaminh.com';
const PAGE_URL = `${SITE_URL}/lien-he`;

export const metadata: Metadata = {
  title: 'Liên Hệ Gas Nhà Mình — Hotline 0888 113 831 & 5 Chi Nhánh',
  description:
    'Liên hệ tổng đài Gas Nhà Mình 0888 113 831 hoặc Zalo đặt gas 15 phút tại TP.HCM. Xem địa chỉ 5 chi nhánh Quận 8, Tân Phú, Quận 6, Hóc Môn.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Liên Hệ Gas Nhà Mình — Hotline 0888 113 831',
    description:
      'Tổng đài đặt gas & chăm sóc bếp gia đình TP.HCM: 0888 113 831 (06:00 – 22:00 mỗi ngày). Địa chỉ 5 chi nhánh trực tiếp.',
    url: PAGE_URL,
    siteName: 'Gas Nhà Mình',
    locale: 'vi_VN',
    type: 'website',
    images: [
      {
        url: '/hero_gasnhaminh.jpg',
        width: 1200,
        height: 630,
        alt: 'Liên hệ Gas Nhà Mình - Hotline 0888 113 831',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Liên Hệ Gas Nhà Mình — Hotline 0888 113 831',
    description:
      'Tổng đài đặt gas & chăm sóc bếp gia đình 15 phút TP.HCM, địa chỉ 5 chi nhánh.',
    images: ['/hero_gasnhaminh.jpg'],
  },
};

const BRANCHES = [
  { name: 'Chi nhánh Quận 8', address: '1009 Phạm Thế Hiển, Phường Chánh Hưng, Quận 8, TP.HCM', slug: 'quan-8' },
  { name: 'Chi nhánh Tân Phú', address: '36 Nguyễn Văn Huyên, Phường Phú Thọ Hòa, Quận Tân Phú, TP.HCM', slug: 'tan-phu' },
  { name: 'Chi nhánh Quận 6', address: '14R Đường 32B Cư Xá Bình Phú, Phường 10, Quận 6, TP.HCM', slug: 'quan-6' },
  { name: 'Chi nhánh Bà Điểm', address: '64A Nguyễn Thị Hai, Xã Bà Điểm, Huyện Hóc Môn, TP.HCM', slug: 'hoc-mon' },
  { name: 'Chi nhánh Tân Hiệp', address: '111/7H Ấp Thới Tây 2, Tân Hiệp 18, Xã Tân Hiệp, Huyện Hóc Môn, TP.HCM', slug: 'hoc-mon' },
];

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Liên Hệ Tổng Đài Đặt Gas & Chăm Sóc Bếp Gas Nhà Mình',
        inLanguage: 'vi-VN',
        mainEntity: {
          '@id': `${SITE_URL}/#business`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Liên hệ', item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Gas Nhà Mình"
                width={45}
                height={44}
                className="h-11 w-auto object-contain"
              />
              <span className="hidden sm:inline-block text-xs font-bold text-slate-500 pl-2 border-l border-slate-300">
                Tổng đài {HOTLINE_DISPLAY}
              </span>
            </Link>
            <div className="flex items-center gap-2.5">
              <Link href="/gioi-thieu" className="hidden sm:inline-block text-xs font-bold text-slate-700 hover:text-[#DC2626] px-3 py-2">
                Giới thiệu
              </Link>
              <a
                href={HOTLINE_TEL}
                className="bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-black px-3.5 py-2 rounded-lg"
              >
                📞 {HOTLINE_DISPLAY}
              </a>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
            <Link href="/" className="hover:text-[#DC2626]">Trang chủ</Link>
            <span>/</span>
            <span className="font-bold text-slate-900">Liên hệ</span>
          </nav>

          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Liên Hệ Gas Nhà Mình — Đặt Gas &amp; Hỗ Trợ Kỹ Thuật TP.HCM
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Quý khách cần đổi bình gas 12kg, 45kg, kiểm tra mùi gas rò rỉ hoặc bảo dưỡng bếp tận nhà có thể liên hệ trực tiếp qua tổng đài hoặc Zalo chính thức dưới đây:
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-red-50/70 rounded-2xl p-5 border border-red-200">
                <div className="text-xs font-bold text-[#DC2626] uppercase mb-1">Hotline 06:00 – 22:00</div>
                <a href={HOTLINE_TEL} className="text-2xl font-black text-slate-900 hover:text-[#DC2626]">
                  {HOTLINE_DISPLAY}
                </a>
                <p className="text-xs text-slate-600 mt-1">Tiếp nhận đặt gas &amp; xử lý sự cố bếp khẩn cấp tất cả các ngày trong tuần.</p>
              </div>
              <div className="bg-sky-50/70 rounded-2xl p-5 border border-sky-200">
                <div className="text-xs font-bold text-sky-700 uppercase mb-1">Zalo Đặt Gas Nhanh</div>
                <a
                  href={ZALO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-black text-slate-900 hover:text-sky-700 block"
                >
                  zalo.me/0888113831 →
                </a>
                <p className="text-xs text-slate-600 mt-1">Gửi vị trí định vị hoặc chụp ảnh van/bình để thợ mang đúng loại bình.</p>
              </div>
              <div className="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200">
                <div className="text-xs font-bold text-emerald-700 uppercase mb-1">Phạm Vi Giao Hàng</div>
                <div className="text-lg font-black text-slate-900">24 Quận Huyện TP.HCM</div>
                <p className="text-xs text-slate-600 mt-1">5 chi nhánh chính hãng &amp; 30+ trạm liên kết giao trong 15–20 phút.</p>
              </div>
              <div className="bg-blue-50/70 rounded-2xl p-5 border border-blue-200">
                <div className="text-xs font-bold text-blue-700 uppercase mb-1">Facebook Chính Thức</div>
                <a
                  href="https://www.facebook.com/gasnhaminh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-black text-slate-900 hover:text-blue-700 block"
                >
                  fb.com/gasnhaminh →
                </a>
                <p className="text-xs text-slate-600 mt-1">Theo dõi bảng giá gas hàng tháng, mẹo an toàn bếp &amp; đặt gas nhanh qua Messenger.</p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Địa Chỉ 5 Chi Nhánh Chính Hãng
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {BRANCHES.map((b) => (
                <div key={b.name} className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                  <Link href={`/giao-gas/${b.slug}`} className="font-bold text-slate-900 hover:text-[#DC2626] block mb-1">
                    📍 {b.name}
                  </Link>
                  <p className="text-xs text-slate-600">{b.address}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
