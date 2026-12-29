import type { Metadata } from 'next';
import Link from 'next/link';
import { HOTLINE_DISPLAY, HOTLINE_TEL } from '@/lib/districts';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gasnhaminh.com';
const PAGE_URL = `${SITE_URL}/chinh-sach-bao-mat`;

export const metadata: Metadata = {
  title: 'Chính Sách Bảo Mật & Đổi Trả An Toàn | Gas Nhà Mình',
  description:
    'Quy định bảo mật số điện thoại, địa chỉ nhận gas, cam kết hoàn cọc vỏ 100% và chính sách bảo hành bếp gia đình tại Gas Nhà Mình TP.HCM.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Chính Sách Bảo Mật & Đổi Trả An Toàn | Gas Nhà Mình',
    description:
      'Cam kết bảo vệ thông tin khách hàng gia đình, hoàn cọc vỏ 100% và đổi trả bình lỗi miễn phí tại Gas Nhà Mình.',
    url: PAGE_URL,
    siteName: 'Gas Nhà Mình',
    locale: 'vi_VN',
    type: 'website',
    images: [{ url: '/hero_gasnhaminh.jpg', width: 1200, height: 630, alt: 'Chính sách bảo mật Gas Nhà Mình' }],
  },
};

export default function PrivacyPolicyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Chính Sách Bảo Mật Thông Tin Khách Hàng - Gas Nhà Mình',
        inLanguage: 'vi-VN',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Chính sách bảo mật', item: PAGE_URL },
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
          <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Gas Nhà Mình"
                width={45}
                height={44}
                className="h-11 w-auto object-contain"
              />
              <span className="font-bold text-sm text-slate-700">Gas Nhà Mình</span>
            </Link>
            <a
              href={HOTLINE_TEL}
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-black px-3.5 py-2 rounded-lg"
            >
              📞 {HOTLINE_DISPLAY}
            </a>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
            <Link href="/" className="hover:text-[#DC2626]">Trang chủ</Link>
            <span>/</span>
            <span className="font-bold text-slate-900">Chính sách bảo mật</span>
          </nav>

          <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5 text-sm text-slate-700 leading-relaxed">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Chính Sách Bảo Mật &amp; Quyền Lợi Khách Hàng Gas Nhà Mình
            </h1>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900">1. Mục đích thu thập thông tin</h2>
              <p>
                Khi quý khách đặt bình gas hoặc gửi yêu cầu tư vấn trên website <strong>gasnhaminh.com</strong>, hệ thống chỉ thu thập các thông tin cần thiết để xác nhận đơn và giao lắp tận bếp: Họ tên (tùy chọn), Số điện thoại liên hệ, Địa chỉ giao gas và loại sản phẩm cần đổi.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900">2. Phạm vi sử dụng và bảo vệ dữ liệu</h2>
              <p>
                Thông tin của quý khách được dùng duy nhất cho mục đích điều phối kỹ thuật viên tại trạm gần nhất, hỗ trợ bảo hành an toàn van dây, nhắc lịch kiểm tra bếp định kỳ (nếu khách hàng đồng ý) và xuất chứng từ giao nhận. Chúng tôi tuyệt đối không bán, cho thuê hoặc chia sẻ số điện thoại khách hàng cho bên thứ ba ngoài hệ thống vận hành giao nhận của Gas Nhà Mình.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900">3. Chính sách đổi trả &amp; hoàn tiền cọc vỏ bình</h2>
              <p>
                Quý khách được kiểm tra nguyên màng co niêm phong, tem QR chống giả, hạn kiểm định vỏ bình và thử kín van dây trước khi thanh toán. Hỗ trợ đổi trả trong 7 ngày nếu bình gặp lỗi kỹ thuật hoặc rò rỉ van cổ bình. Tiền thế chân cọc vỏ bình mới (250.000đ với bình 12kg hoặc 1.000.000đ với bình 45kg) có phiếu thu rõ ràng và được hoàn lại 100% khi quý khách trả lại vỏ bình nguyên vẹn.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900">4. Quyền chỉnh sửa hoặc yêu cầu xóa thông tin</h2>
              <p>
                Quý khách có quyền yêu cầu kiểm tra, cập nhật hoặc xóa bỏ lịch sử thông tin liên hệ bất kỳ lúc nào bằng cách gọi trực tiếp tổng đài{' '}
                <a href={HOTLINE_TEL} className="font-bold text-[#DC2626] hover:underline">{HOTLINE_DISPLAY}</a>{' '}
                hoặc xem thông tin liên hệ chi nhánh tại trang <Link href="/lien-he" className="font-bold text-[#DC2626] hover:underline">Liên hệ</Link>.
              </p>
            </section>
          </article>
        </main>
      </div>
    </>
  );
}
