import type { Metadata } from 'next';
import Link from 'next/link';
import { HOTLINE_DISPLAY, HOTLINE_TEL, ZALO_URL } from '@/lib/districts';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gasnhaminh.com';
const PAGE_URL = `${SITE_URL}/gioi-thieu`;

export const metadata: Metadata = {
  title: 'Giới Thiệu Gas Nhà Mình — Hệ Thống Giao Gas TP.HCM',
  description:
    'Tìm hiểu Gas Nhà Mình: mạng lưới 5 chi nhánh chính hãng & 30+ trạm liên kết tại TP.HCM, quy trình kiểm định tem QR, đo rò rỉ và chuẩn PCCC.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Giới Thiệu Gas Nhà Mình — Hệ Thống Giao Gas TP.HCM',
    description:
      'Mạng lưới 5 chi nhánh chính hãng & 30+ trạm liên kết tại TP.HCM, giao nhanh 15 phút, nguyên tem QR & bảo dưỡng bếp miễn phí.',
    url: PAGE_URL,
    siteName: 'Gas Nhà Mình',
    locale: 'vi_VN',
    type: 'website',
    images: [
      {
        url: '/hero_gasnhaminh.jpg',
        width: 1200,
        height: 630,
        alt: 'Giới thiệu Gas Nhà Mình - Chăm sóc gian bếp gia đình TP.HCM',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Giới Thiệu Gas Nhà Mình — Hệ Thống Giao Gas TP.HCM',
    description:
      '5 chi nhánh chính hãng & 30+ đại lý liên kết TP.HCM, giao gas 15 phút, vệ sinh bếp miễn phí.',
    images: ['/hero_gasnhaminh.jpg'],
  },
};

const BRANCHES = [
  {
    name: 'Chi nhánh Quận 8',
    address: '1009 Phạm Thế Hiển, Phường Chánh Hưng, Quận 8, TP.HCM',
    href: '/giao-gas/quan-8',
  },
  {
    name: 'Chi nhánh Tân Phú',
    address: '36 Nguyễn Văn Huyên, Phường Phú Thọ Hòa, Quận Tân Phú, TP.HCM',
    href: '/giao-gas/tan-phu',
  },
  {
    name: 'Chi nhánh Quận 6',
    address: '14R Đường 32B Cư Xá Bình Phú, Phường 10, Quận 6, TP.HCM',
    href: '/giao-gas/quan-6',
  },
  {
    name: 'Chi nhánh Bà Điểm (Hóc Môn)',
    address: '64A Nguyễn Thị Hai, Xã Bà Điểm, Huyện Hóc Môn, TP.HCM',
    href: '/giao-gas/hoc-mon',
  },
  {
    name: 'Chi nhánh Tân Hiệp (Hóc Môn)',
    address: '111/7H Ấp Thới Tây 2, Tân Hiệp 18, Xã Tân Hiệp, Huyện Hóc Môn, TP.HCM',
    href: '/giao-gas/hoc-mon',
  },
];

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Giới Thiệu Hệ Thống Chăm Sóc Gian Bếp Gas Nhà Mình',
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
          { '@type': 'ListItem', position: 2, name: 'Giới thiệu', item: PAGE_URL },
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
                Chăm Sóc Gian Bếp Gia Đình
              </span>
            </Link>
            <div className="flex items-center gap-2.5">
              <Link
                href="/bang-gia"
                className="hidden sm:inline-block text-xs font-bold text-slate-700 hover:text-[#DC2626] px-3 py-2"
              >
                Bảng giá gas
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
            <span className="font-bold text-slate-900">Giới thiệu Gas Nhà Mình</span>
          </nav>

          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-[#DC2626] border border-red-200">
              Hệ thống phân phối LPG &amp; chăm sóc bếp TP.HCM
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Giới Thiệu Gas Nhà Mình — Chuẩn An Toàn Gian Bếp Gia Đình &amp; Chung Cư
            </h1>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              <strong>Gas Nhà Mình</strong> là hệ thống phân phối bình gas dân dụng 12kg, bình gas công nghiệp 45kg và phụ kiện van dây an toàn chính hãng tại TP. Hồ Chí Minh. Vận hành từ <strong>5 chi nhánh vật lý trực thuộc</strong> kết hợp <strong>hơn 30 đại lý liên kết</strong> phủ khắp 22 quận huyện và TP. Thủ Đức, chúng tôi điều phối kỹ thuật viên xuất bình cách nhà khách hàng dưới 2km để kịp có mặt trong 15–20 phút.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <div className="font-black text-slate-900 text-base mb-1">🛡️ Chuẩn Nhà Máy &amp; Tem QR</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mỗi bình gas 12kg đều được chiết nạp chuẩn nhà máy đủ 12kg ruột, nguyên màng co nhiệt, tem QR chống giả và kiểm tra hạn đăng kiểm trực tiếp tại bếp.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <div className="font-black text-slate-900 text-base mb-1">🛡️ An Toàn Chuẩn PCCC</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kinh doanh LPG tuân thủ Nghị định 87/2018/NĐ-CP; miễn phí thay ron cao su, đo rò rỉ van dây bằng máy chuyên dụng và vệ sinh họng bếp lửa xanh.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <div className="font-black text-slate-900 text-base mb-1">🔄 Đổi Vỏ Ngang 0đ</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Hỗ trợ đổi ngang vỏ bình 12kg hợp chuẩn giữa các hãng (V-Gas, Petrolimex, Tuấn Khang, Saigon Petro...) hoàn toàn không thu thêm phí đổi vỏ.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Hệ Thống 5 Chi Nhánh Chính Hãng Tại TP.HCM
            </h2>
            <p className="text-sm text-slate-600">
              Hoạt động liên tục từ <strong>06:00 – 22:00</strong> tất cả các ngày trong tuần (kể cả Lễ &amp; Tết):
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {BRANCHES.map((b) => (
                <div key={b.name} className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                  <Link href={b.href} className="font-bold text-slate-900 hover:text-[#DC2626] block mb-1">
                    📍 {b.name}
                  </Link>
                  <p className="text-xs text-slate-600">{b.address}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-black text-slate-900">Cần đặt gas hoặc tư vấn kỹ thuật an toàn?</h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Liên hệ tổng đài chăm sóc bếp {HOTLINE_DISPLAY} hoặc xem chi tiết bảng giá &amp; chính sách bảo mật.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/lien-he" className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold hover:border-[#DC2626]">
                Trang Liên Hệ
              </Link>
              <Link href="/chinh-sach-bao-mat" className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold hover:border-[#DC2626]">
                Chính Sách Bảo Mật
              </Link>
              <a
                href={ZALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-[#DC2626] text-white text-xs font-black hover:bg-[#B91C1C]"
              >
                💬 Zalo {HOTLINE_DISPLAY}
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
