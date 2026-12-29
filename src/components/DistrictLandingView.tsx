"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SafeImage from "@/components/SafeImage";
import {
  DistrictInfo,
  DISTRICTS_DATA,
  BRAND_NAME,
  BRAND_TAGLINE,
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  ZALO_URL,
  SEO_PRODUCTS,
  SeoProductItem,
} from "@/lib/districts";
import { createOrder, trackInteractionApi } from "@/lib/api";
import { trackGoogleAdsPurchase } from "@/lib/tracking";
import { WATERMARK_LOGO_SRC } from "@/lib/watermark";
import { getDistrictStreetsAndAreas, GUIDES_DATA } from "@/lib/guides";

function PhoneIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}

function WatermarkOverlay({
  hotline = HOTLINE_DISPLAY,
  hotlineTel = HOTLINE_TEL,
}: {
  size?: string;
  hotline?: string;
  hotlineTel?: string;
}) {
  return (
    <>
      {/* Top Left: Logo Gas Nhà Mình */}
      <div className="absolute top-2 left-2 z-10 pointer-events-none select-none">
        <div className="bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded-lg shadow-sm border border-slate-100 flex items-center">
          <img
            src={WATERMARK_LOGO_SRC}
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            className="h-4 sm:h-5 w-auto object-contain"
            draggable={false}
          />
        </div>
      </div>

      {/* Top Right: 100% Chính Hãng */}
      <div className="absolute top-2 right-2 z-10 pointer-events-none select-none">
        <span className="inline-flex items-center gap-1 bg-red-50/95 text-[#E02424] border border-red-200 text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E02424]"></span>
          100% Chính Hãng
        </span>
      </div>

      {/* Bottom Right: Nút Gọi Gas Hotline */}
      <div className="absolute bottom-2 right-2 z-10">
        <a
          href={hotlineTel}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 bg-[#E02424] hover:bg-[#B91C1C] active:scale-95 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-md transition-all tracking-tight"
          title="Gọi giao gas hỏa tốc"
        >
          <PhoneIcon size={10} />
          <span>GỌI GAS: {hotline}</span>
        </a>
      </div>

      {/* Bottom Left: Giao 15 Phút */}
      <div className="absolute bottom-2 left-2 z-10 pointer-events-none select-none">
        <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-900 bg-amber-100/90 border border-amber-200 px-1 py-0.5 rounded shadow-2xs">
          ⚡ 15–20P
        </span>
      </div>
    </>
  );
}

interface DistrictLandingViewProps {
  district: DistrictInfo;
}

export default function DistrictLandingView({ district }: DistrictLandingViewProps) {
  const [productsList, setProductsList] = useState<SeoProductItem[]>(SEO_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<SeoProductItem>(SEO_PRODUCTS[0]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("all");
  const [actionType, setActionType] = useState<"exchange" | "new">("exchange");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState(`[${district.name}] `);
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const isSubmittingRef = React.useRef(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedPhone = localStorage.getItem("gas_customer_phone");
        if (savedPhone) setPhone(savedPhone);
        const savedName = localStorage.getItem("gas_customer_name");
        if (savedName) setName(savedName);
      } catch (_) {}
    }
  }, []);

  React.useEffect(() => {
    import("@/lib/api").then(m => m.fetchDynamicGasPrices()).then(dynamicData => {
      if (dynamicData && dynamicData.length > 0) {
        setProductsList(dynamicData);
        setSelectedProduct(prev => dynamicData.find(p => p.slug === prev.slug) || dynamicData[0]);
      }
    }).catch(console.error);
  }, []);

  const neighboringDistricts = DISTRICTS_DATA.filter((d) =>
    district.neighboringSlugs.includes(d.slug)
  );

  const [showOptionalDetails, setShowOptionalDetails] = useState(false);

  const isAccessorySelected = Boolean(
    selectedProduct.isAccessory || selectedProduct.category === "phu-kien"
  );
  const accessoryCount = productsList.filter((p) => p.category === "phu-kien").length;

  const filteredProducts = activeCategoryFilter === "all"
    ? productsList.filter((p) => p.category !== "phu-kien" && p.isPrimaryDisplay !== false)
    : activeCategoryFilter === "full"
      ? productsList
      : productsList.filter((p) => p.category === activeCategoryFilter);

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 11 || isSubmitting || isSubmittingRef.current) {
      if (digits.length < 9 || digits.length > 11) {
        alert("Vui lòng nhập số điện thoại hợp lệ (9–11 số) để Gas Nhà Mình gọi lại trong 30 giây.");
      }
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const cleanAddress = address.replace(`[${district.name}]`, "").trim();
      const res = await createOrder({
        productId: selectedProduct.id,
        slug: selectedProduct.slug,
        productName: selectedProduct.name,
        isAccessory: isAccessorySelected,
        quantity: 1,
        customerName: name.trim() || "Gia đình đặt nhanh 1 chạm",
        customerPhone: phone.trim(),
        customerAddress: cleanAddress ? address : `[${district.name}] Xác nhận địa chỉ qua SĐT trong 30 giây`,
        districtCode: district.slug,
        note: isAccessorySelected
          ? `[Khu vực: ${district.name}] [Phụ kiện - Thiết bị Gas: ${selectedProduct.name}] ${note} (Lắp đặt & kiểm tra rò rỉ tại bếp)`
          : `[Khu vực: ${district.name}] [Sản phẩm: ${selectedProduct.name}] ${note} (${actionType === "exchange" ? "Đổi bình" : "Mua trọn bộ cả vỏ"})`,
        cylinderAction: isAccessorySelected ? undefined : actionType,
      });

      if (res.success) {
        const orderId = res.orderName || res.orderId || `DISTRICT-${Date.now()}`;
        const finalPrice = isAccessorySelected
          ? selectedProduct.priceVal || 0
          : (actionType === "new" ? selectedProduct.newPriceVal : selectedProduct.priceVal) || selectedProduct.priceVal || 0;

        // Fire Google Ads Conversion & GA4 Ecommerce Purchase strictly after backend confirmation
        trackGoogleAdsPurchase({
          transactionId: orderId,
          value: finalPrice,
          currency: "VND",
          items: [
            {
              id: selectedProduct.id,
              name: selectedProduct.name,
              category: selectedProduct.category,
              price: finalPrice,
              quantity: 1,
            },
          ],
        });

        setOrderSuccess(res.orderName || res.orderId || "Thành công");
      } else {
        alert(res.message || "Không thể gửi đơn hàng, vui lòng gọi Hotline trực tiếp.");
      }
    } catch {
      alert("Lỗi kết nối. Vui lòng gọi trực tiếp Hotline để giao gas nhanh nhất!");
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  function handleSelectProductCard(product: SeoProductItem) {
    setSelectedProduct(product);
    document.getElementById("order-form-box")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col font-sans">
      {/* Top Notification Bar */}
      <div className="bg-neutral-900 text-white text-xs py-2 px-4 text-center font-medium">
        ⚡ Giao gas, đặt gas siêu tốc tại <strong className="text-amber-400">{district.fullName}</strong> trong{" "}
        <strong className="text-amber-400">{district.slaMinutes} phút</strong> – Nguyên tem chống giả!
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-neutral-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="Gas Nhà Mình - Hết Gas Gọi Mình" width={49} height={48} sizes="49px" priority className="h-12 w-auto object-contain" />
            <span className="hidden sm:inline-block text-xs font-bold text-neutral-600 pl-2 border-l border-neutral-300">
              Trạm {district.name}
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackInteractionApi('click_zalo', {
                  district: district.name,
                  phone: HOTLINE_DISPLAY,
                  notes: `Khách bấm Chat Zalo từ header trang ${district.name}`,
                });
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-50 text-red-700 font-bold text-sm hover:bg-red-100 transition-colors"
            >
              💬 Nhắn Zalo
            </a>
            <a
              href={HOTLINE_TEL}
              onClick={() => {
                trackInteractionApi('click_call', {
                  district: district.name,
                  phone: HOTLINE_DISPLAY,
                  notes: `Khách bấm Gọi Hotline từ header trang ${district.name}`,
                });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-black text-sm shadow-md transition-colors"
            >
              📞 Gọi: {HOTLINE_DISPLAY}
            </a>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 w-full text-xs text-neutral-500">
        <Link href="/" className="hover:text-red-600">Trang chủ</Link>
        <span className="mx-2">/</span>
        <Link href="/#khu-vuc" className="hover:text-red-600">Mạng lưới giao gas TP.HCM</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-neutral-800">Giao gas, gọi gas, đặt gas {district.name}</span>
      </div>

      {/* Hero Section with Form */}
      <section className="relative overflow-hidden bg-gradient-to-b from-red-50/60 via-white to-neutral-50 py-10 lg:py-16 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Content (SEO Focus) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 text-xs font-bold px-3 py-1.5 rounded-full mb-4">
                📍 {district.hubName}
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight leading-tight mb-4">
                Đổi Gas, Giao Gas, Đặt Gas <span className="text-red-600">{district.name}</span> – Có Mặt Sau {district.slaMinutes} Phút
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 mb-6 leading-relaxed">
                {district.description} Hệ thống Gas Nhà Mình là địa chỉ <strong>đổi gas, giao gas, đặt gas online uy tín tại {district.name}</strong> với đầy đủ bình gas V-Gas, Petrolimex, Tuấn Khang 12kg và gas bò 45kg chính hãng cho hộ gia đình, nhà hàng, quán ăn.
              </p>

              {/* Highlights Badge */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 shadow-sm flex items-center gap-3">
                  <span className="text-2xl">🏷️</span>
                  <div>
                    <div className="font-bold text-xs text-neutral-900">Chính Hãng 100%</div>
                    <div className="text-[11px] text-neutral-500">Nguyên tem chống giả</div>
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 shadow-sm flex items-center gap-3">
                  <span className="text-2xl">🛡️</span>
                  <div>
                    <div className="font-bold text-xs text-neutral-900">An Toàn PCCC</div>
                    <div className="text-[11px] text-neutral-500">Kiểm tra rò rỉ miễn phí</div>
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 shadow-sm flex items-center gap-3 col-span-2 sm:col-span-1">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <div className="font-bold text-xs text-neutral-900">{district.slaMinutes} Phút</div>
                    <div className="text-[11px] text-neutral-500">Trạm gas thường trực</div>
                  </div>
                </div>
              </div>

              {/* Phường Xã Coverage Section */}
              <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-red-700">
                    Giao gas, gọi gas, đặt gas nhanh tại {district.name}
                  </h2>
                  {district.isInnerCity && (
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      Khu vực nội thành TP.HCM
                    </span>
                  )}
                </div>

                {district.newWards && district.newWards.length > 0 && (
                  <div className="mb-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <span className="text-xs font-bold text-amber-900 block mb-1.5">
                      ⭐ Giao gas, gọi gas, đặt gas tại các phường/xã mới sáp nhập {district.name}:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {district.newWards.map((nw) => (
                        <span
                          key={nw}
                          title={`Giao gas, gọi gas, đặt gas ${nw} ${district.name}`}
                          className="inline-block text-[11px] font-semibold bg-white text-amber-900 border border-amber-300 px-2.5 py-1 rounded-lg"
                        >
                          ⚡ Giao gas {nw}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-amber-800/90 mt-2 leading-relaxed">
                      Hỗ trợ <strong>gọi gas, đặt gas, đổi bình gas 12kg &amp; 45kg</strong> giao tận nơi tại {district.newWards.map((w) => w.replace(/\s*\(.*?\)\s*/g, '')).join(', ')} ({district.name}).
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {district.popularWards.map((w) => (
                    <span
                      key={w}
                      title={`Giao gas, gọi gas, đặt gas ${w} ${district.name}`}
                      className="inline-block text-xs bg-neutral-100 hover:bg-red-50 hover:text-red-700 text-neutral-700 font-medium px-2.5 py-1 rounded-lg transition-colors"
                    >
                      {w}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-neutral-400 mt-3">
                  * Kỹ thuật viên Gas Nhà Mình trực chiến giao gas, nhận gọi gas &amp; đặt gas tại mọi tuyến đường, ngõ hẻm và chung cư khu vực {district.name}.
                </p>
              </div>
            </div>

            {/* Right Form (Quick Order Form) */}
            <div id="order-form-box" className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-red-500/30 shadow-xl relative">
                <div className="absolute -top-3 right-6 bg-gradient-to-r from-red-600 to-amber-500 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  Gas Nhà Mình Giao Nhanh
                </div>

                <h2 className="text-xl font-black text-neutral-900 mb-1">Đặt Gas / Đổi Bình Tận Nhà</h2>
                <p className="text-xs text-neutral-500 mb-5">
                  Cam kết bình chính hãng – Nguyên tem chống giả – An toàn tuyệt đối.
                </p>

                {orderSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
                    <div className="text-4xl mb-2">🎉</div>
                    <div className="font-black text-emerald-800 text-lg mb-1">GỬI YÊU CẦU THÀNH CÔNG!</div>
                    <p className="text-xs text-emerald-700 mb-4">
                      Mã đơn: <strong>{orderSuccess}</strong>. Kho gas tại {district.name} đang chuẩn bị bình và giao trong {district.slaMinutes} phút.
                    </p>
                    <a
                      href={HOTLINE_TEL}
                      className="inline-flex items-center gap-2 bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow hover:bg-emerald-800 transition-colors"
                    >
                      📞 Cần gấp? Bấm gọi {HOTLINE_DISPLAY}
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleOrderSubmit} className="space-y-4">
                    {/* Selected Product Selector */}
                    <div>
                      <label htmlFor="gnm-district-product-select" className="block text-xs font-bold text-neutral-700 mb-1.5">
                        Chọn bình gas hoặc phụ kiện cần đặt:
                      </label>
                      <select
                        id="gnm-district-product-select"
                        value={selectedProduct.id}
                        onChange={(e) => {
                          const found = productsList.find((p) => p.id === e.target.value);
                          if (found) setSelectedProduct(found);
                        }}
                        className="w-full text-xs font-semibold bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-red-500 text-neutral-800"
                      >
                        {productsList.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} — {p.isAccessory || p.category === "phu-kien" ? p.price : (actionType === "exchange" ? p.price : (p.newPrice || p.price))} ({p.valveType})
                          </option>
                        ))}
                      </select>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-neutral-500">
                        <span>{isAccessorySelected ? "Nhóm:" : "Hãng:"} <strong className="text-neutral-700">{isAccessorySelected ? "Phụ kiện - Thiết bị Gas" : selectedProduct.brand}</strong></span>
                        <span className="text-red-600 font-bold">{selectedProduct.tag}</span>
                      </div>
                    </div>

                    {/* Action Type */}
                    {!isAccessorySelected && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setActionType("exchange")}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                            actionType === "exchange"
                              ? "bg-red-50 border-red-600 text-red-700 shadow-sm"
                              : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100"
                          }`}
                        >
                          🔄 Đổi bình gas (Đã có vỏ)
                        </button>
                        <button
                          type="button"
                          onClick={() => setActionType("new")}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                            actionType === "new"
                              ? "bg-red-50 border-red-600 text-red-700 shadow-sm"
                              : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100"
                          }`}
                        >
                          📦 Mua trọn bộ (Chưa có vỏ)
                        </button>
                      </div>
                    )}

                    {/* Price summary badge */}
                    <div className="p-3 bg-red-50/70 border border-red-200 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase font-bold block">
                          {isAccessorySelected
                            ? "Giá niêm yết chính hãng:"
                            : actionType === "exchange"
                              ? "Giá đổi bình gas:"
                              : "Giá mua mới trọn bộ:"}
                        </span>
                        <span className="text-lg font-black text-red-600">
                          {isAccessorySelected
                            ? selectedProduct.price
                            : actionType === "exchange"
                              ? selectedProduct.price
                              : (selectedProduct.newPrice || selectedProduct.price)}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-neutral-600 bg-white border border-neutral-200 px-2.5 py-1 rounded-lg">
                        {isAccessorySelected
                          ? "🔧 Lắp đặt miễn phí"
                          : actionType === "exchange"
                            ? "🔄 Đã có vỏ bình"
                            : "📦 Đã tính cọc vỏ"}
                      </span>
                    </div>

                    {/* Nhãn Đổi Ngang Vỏ 0đ */}
                    <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-900 leading-snug">
                      {isAccessorySelected ? (
                        <>
                          <strong>🔧 Lắp đặt tận bếp 0đ:</strong> Kỹ thuật viên mang phụ kiện chính hãng tới thay lắp, đo máy dò khí gas &amp; kiểm tra lửa xanh tại chỗ!
                        </>
                      ) : (
                        <>
                          <strong>🔄 Đổi ngang vỏ khác hãng 0đ:</strong> Bếp đang dùng vỏ Saigon Petro, Petrolimex, Gia Đình... đổi sang V-Gas không thu cọc vỏ!
                        </>
                      )}
                    </div>

                    {/* 1-Tap Phone Input */}
                    <div>
                      <label className="block text-xs font-bold text-neutral-800 mb-1">
                        Chỉ cần nhập Số Điện Thoại gia đình nhận gas *
                      </label>
                      <input
                        type="tel"
                        inputMode="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPhone(val);
                          if (typeof window !== "undefined" && val.trim().length >= 9) {
                            try { localStorage.setItem("gas_customer_phone", val.trim()); } catch (_) {}
                          }
                        }}
                        placeholder="Nhập SĐT nhận gas (VD: 0909...)"
                        className="w-full text-sm font-bold bg-white border-2 border-red-300 rounded-xl px-3.5 py-3 focus:outline-none focus:border-red-600 text-neutral-900"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowOptionalDetails((v) => !v)}
                      className="text-[11px] font-bold text-red-700 hover:underline cursor-pointer"
                    >
                      {showOptionalDetails
                        ? "− Ẩn bớt địa chỉ chi tiết"
                        : "+ Nhập sẵn tên chung cư / số nhà / dặn dò thợ (Không bắt buộc)"}
                    </button>

                    {showOptionalDetails && (
                      <div className="space-y-2.5 pt-1">
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            const val = e.target.value;
                            setName(val);
                            if (typeof window !== "undefined" && val.trim().length >= 2) {
                              try { localStorage.setItem("gas_customer_name", val.trim()); } catch (_) {}
                            }
                          }}
                          placeholder="Tên của bạn (Tùy chọn)"
                          className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-red-500"
                        />
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder={`Tên chung cư / Số nhà tại ${district.name} (Tùy chọn)`}
                          className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-red-500"
                        />
                        <input
                          type="text"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Dặn thợ (VD: Vào hầm chung cư, nhà có người lớn tuổi...)"
                          className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-red-500"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-black text-sm tracking-wide shadow-lg shadow-red-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? "Đang kết nối chi nhánh..." : "⚡ GỌI LẠI TRONG 30 GIÂY — GIAO TẬN BẾP"}
                    </button>

                    <a
                      href={ZALO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackInteractionApi("click_zalo", {
                          district: district.name,
                          phone: district.hotline || HOTLINE_DISPLAY,
                          customerPhone: phone,
                          notes: `Khách bấm Gửi Định Vị Zalo từ form ${district.name}`,
                        })
                      }
                      className="w-full py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      📍 Gửi Định Vị Zalo (Không cần gõ địa chỉ)
                    </a>

                    <p className="text-[11px] text-center text-neutral-500">
                      🛡️ Nguyên tem màng co QR đủ 12kg • Đo rò rỉ bằng máy &amp; vệ sinh họng bếp 0đ.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10 Products Pricing Section with Tabs */}
      <section className="py-12 lg:py-16 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Bảng giá niêm yết chính hãng</span>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900">
              Bảng Giá Đổi Bình Gas Tại {district.name} – {BRAND_NAME}
            </h2>
            <p className="text-sm text-neutral-500 mt-2">
              Bảng giá công khai minh bạch tất cả các dòng bình: V-Gas (xám, đỏ, vàng, xanh đen, PE, Shell), Petrolimex (đứng, shell), Tuấn Khang và bình Gas bò 45kg. Miễn phí công lắp đặt và kiểm tra an toàn van dây.{" "}
              <Link href="/bang-gia" className="text-red-600 font-bold hover:underline">
                Xem bảng giá gas hôm nay toàn TP.HCM →
              </Link>
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {[
              { key: "all", label: "Bình phổ biến nhất" },
              { key: "v-gas", label: "Dòng V-Gas 12kg (Xám, Đỏ, Vàng, PE, Shell)" },
              { key: "petrolimex-tuankhang", label: "Petrolimex & Tuấn Khang 12kg" },
              { key: "cong-nghiep", label: "Gas bò 45 kg (Công nghiệp)" },
              { key: "phu-kien", label: `🔧 Phụ kiện - Thiết bị Gas${accessoryCount > 0 ? ` (${accessoryCount})` : ""}` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCategoryFilter(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border cursor-pointer active:scale-[0.97] ${
                  activeCategoryFilter === tab.key
                    ? "bg-red-600 border-red-600 text-white shadow-md"
                    : "bg-neutral-50 border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Product Cards Grid */}
          {activeCategoryFilter === "phu-kien" && filteredProducts.length === 0 ? (
            <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-8 text-center max-w-xl mx-auto">
              <p className="font-bold text-neutral-800 text-base mb-1">
                Phụ kiện - Thiết bị Gas chính hãng tại {district.name}
              </p>
              <p className="text-xs text-neutral-500 mb-4">
                Van điều áp tự ngắt, dây dẫn lõi thép chống chuột, bếp gas đơn/đôi/khè — gọi tổng đài để thợ mang tới lắp tận bếp trong {district.slaMinutes} phút.
              </p>
              <a
                href={HOTLINE_TEL}
                className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl"
              >
                📞 Gọi {HOTLINE_DISPLAY}
              </a>
            </div>
          ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((prod) => {
              const isAcc = Boolean(prod.isAccessory || prod.category === "phu-kien");
              return (
              <div
                key={prod.id}
                className="bg-white rounded-2xl border border-neutral-200 hover:border-red-500 shadow-sm hover:shadow-md transition-all p-4 flex flex-col justify-between"
              >
                <div>
                  {prod.image && (
                    <div
                      className="bg-gradient-to-br from-rose-50 to-slate-50 aspect-square w-full rounded-xl flex items-center justify-center overflow-hidden mb-3 relative select-none group"
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      <Link
                        href={`/${prod.slug}`}
                        className="w-full h-full flex items-center justify-center"
                        title={`Xem chi tiết ${prod.name}`}
                      >
                        <SafeImage
                          src={prod.image}
                          alt={prod.name}
                          width={280}
                          height={280}
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                          className="w-full h-full object-contain p-2 hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <WatermarkOverlay hotline={district.hotline || HOTLINE_DISPLAY} hotlineTel={district.hotline ? `tel:${district.hotline.replace(/\s+/g, '')}` : HOTLINE_TEL} />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="inline-block text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                      {prod.tag}
                    </span>
                    <span className="text-[10px] font-bold text-neutral-600 uppercase">
                      {prod.uom || prod.weight}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-neutral-900 text-sm mb-1 leading-snug">
                    <Link href={`/${prod.slug}`} className="hover:text-red-700 transition-colors">
                      {prod.name}
                    </Link>
                  </h3>
                  <div className="text-[11px] text-neutral-600 mb-2">
                    {prod.brand} • {prod.valveType}
                  </div>
                  <div className="mb-2">
                    <div className="text-[10px] text-neutral-600 font-semibold uppercase">
                      {isAcc ? "Giá niêm yết" : "Đổi gas"}
                    </div>
                    <div className="text-xl font-black text-red-600 leading-tight">{prod.price}</div>
                    {isAcc ? (
                      <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                        ✓ Miễn phí công thay lắp
                      </div>
                    ) : (
                      prod.newPrice && (
                        <div className="text-[11px] text-neutral-500 mt-0.5">
                          Mua mới: <strong className="text-neutral-700 font-semibold">{prod.newPrice}</strong>
                        </div>
                      )
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-relaxed mb-3 line-clamp-2">{prod.desc}</p>
                </div>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectProductCard(prod)}
                    className="w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 active:scale-[0.97] text-white font-bold text-xs text-center transition-all block shadow-sm cursor-pointer"
                  >
                    {isAcc ? "Đặt Mua & Lắp" : "Đặt Bình Này"}
                  </button>
                  <div className="grid grid-cols-2 gap-1.5">
                    <Link
                      href={`/${prod.slug}`}
                      className="py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-red-700 font-bold text-[11px] text-center transition-colors block"
                    >
                      {isAcc ? "Chi tiết SP" : "Chi tiết bình"}
                    </Link>
                    <a
                      href={HOTLINE_TEL}
                      className="py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-[11px] text-center transition-colors block"
                    >
                      Gọi: {HOTLINE_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
          )}
        </div>
      </section>

      {/* SEO FAQs Section */}
      <section className="py-12 lg:py-16 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">Hỏi đáp thường gặp</span>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900">
              Câu Hỏi Về Dịch Vụ Giao Gas, Gọi Gas, Đặt Gas {district.name}
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm">
              <h3 className="font-bold text-sm text-neutral-900 mb-2">
                1. Thời gian giao gas, gọi gas, đặt gas tại {district.name} (bao gồm các phường mới) mất bao lâu?
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Nhờ trạm giao hàng thường trực tại {district.hubName}, thời gian giao gas của Gas Nhà Mình tại {district.name}
                {district.newWards && district.newWards.length > 0
                  ? ` (bao gồm các phường/xã mới sáp nhập: ${district.newWards.map((w) => w.replace(/\s*\(.*?\)\s*/g, '')).join(', ')})`
                  : ''}{' '}
                và toàn bộ các tuyến đường chỉ từ {district.slaMinutes} phút kể từ khi quý khách đặt gas online hoặc gọi hotline {district.hotline}.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm">
              <h3 className="font-bold text-sm text-neutral-900 mb-2">
                2. Gas Nhà Mình tại {district.name} có những loại bình gas nào? Có bình gas bò 45kg không?
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Chúng tôi cung ứng đầy đủ 11 dòng bình gas chính hãng: V-Gas (xám, đỏ, vàng, xanh đen, V-Gas PE bọc nhựa chống va đập, V-Gas Shell van chụp), Petrolimex (van đứng, van chụp Shell), Tuấn Khang (vàng, xanh) 12kg và bình gas bò 45kg công nghiệp chuyên dụng cho nhà hàng, quán ăn.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm">
              <h3 className="font-bold text-sm text-neutral-900 mb-2">
                3. Làm sao biết bình gas 12kg giao tại {district.name} đúng chính hãng và đủ 12kg ruột?
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Bình gas 12kg gia đình tại {district.name} được chiết nạp tự động chuẩn xác đủ 12kg ruột gas lỏng và niêm phong màng co nhiệt chính hãng tại nhà máy. Trọng lượng vỏ bình được dập nổi rõ ràng trên quai xách (tổng trọng lượng chuẩn = số kg vỏ dập nổi + 12kg ruột). Kỹ thuật viên sẽ cùng quý khách kiểm tra nguyên màng co, tem QR chống giả, hạn kiểm định vỏ bình và thử rò rỉ bọt xà phòng trước khi nhận bình.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm">
              <h3 className="font-bold text-sm text-neutral-900 mb-2">
                4. Đổi bình gas tại {district.name} có được hỗ trợ kiểm tra van dây và an toàn không?
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                100% bình gas phân phối tại {district.name} là hàng chính hãng có tem kiểm định an toàn của nhà sản xuất. Kỹ thuật viên giao gas hỗ trợ kiểm tra rò rỉ gas bằng bọt xà phòng hoặc thiết bị dò khí chuyên dụng, thay gioăng cao su van miễn phí trước khi bàn giao.
              </p>
            </div>
          </div>

          {/* Khối Tuyến Đường Huyết Mạch & Chung Cư / Khu Dân Cư Phục Vụ Nhanh */}
          {(() => {
            const areaInfo = getDistrictStreetsAndAreas(district.slug);
            return (
              <div className="mt-8 bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 mb-2">
                    🛣️ Tuyến Đường Chính & Khu Dân Cư Giao Gas 15 Phút Tại {district.name}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-2.5">
                    Đội ngũ nhân viên của <strong>Gas Nhà Mình ({district.hubName})</strong> thông thuộc mọi tuyến đường, ngõ hẻm và chung cư tại {district.name}, sẵn sàng giao bình gas chính hãng tận gian bếp trong {district.slaMinutes} phút tại:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
                      <div className="font-bold text-neutral-900 mb-1.5">📍 Các tuyến đường phục vụ nhanh:</div>
                      <p className="text-neutral-600 leading-relaxed">
                        {areaInfo.majorStreets.map((s) => `Đường ${s}`).join(' • ')}
                      </p>
                    </div>
                    <div className="bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
                      <div className="font-bold text-neutral-900 mb-1.5">🏡 Khu dân cư & Cư xá tiêu biểu:</div>
                      <p className="text-neutral-600 leading-relaxed">
                        {areaInfo.residentialAreas.join(' • ')}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 bg-red-50/60 border border-red-100 rounded-xl p-3.5 text-xs">
                    <div className="font-bold text-red-950 mb-1.5">
                      ⏱️ Lộ trình giao bình gas tận bếp gia đình từ {district.hubName}:
                    </div>
                    <ul className="space-y-1 text-neutral-700">
                      <li>• <strong>Tuyến đường gần chi nhánh ({areaInfo.majorStreets.slice(0, 3).join(', ')}):</strong> Giao lắp trong <strong>5 – 10 phút</strong>.</li>
                      <li>• <strong>Tuyến liên phường ({areaInfo.majorStreets.slice(3, 7).join(', ')}):</strong> Giao lắp trong <strong>10 – 15 phút</strong>.</li>
                      <li>• <strong>Khu cư xá, chung cư & hẻm sâu ({areaInfo.residentialAreas.slice(0, 2).join(', ')}):</strong> Có mặt sau <strong>15 – 20 phút</strong> (hỗ trợ kiểm tra van dây & lau bếp miễn phí).</li>
                    </ul>
                  </div>
                </div>

                {/* Khối Từ Khóa Địa Phương On-Page (Giao gas, Gọi gas, Đặt gas + Quận & Phường mới) */}
                <div className="pt-3 border-t border-neutral-100">
                  <div className="text-[11px] font-bold text-neutral-700 mb-2">
                    Phục vụ xuyên suốt 100% các phường/xã mới sau sáp nhập thuộc {district.fullName}:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      `Giao gas ${district.name}`,
                      `Gọi gas ${district.name}`,
                      `Đặt gas ${district.name}`,
                      `Đổi gas gần đây ${district.name}`,
                      `Đổi gas gia đình ${district.name}`,
                      `Số điện thoại gọi gas ${district.name}`,
                      `Đổi gas chính hãng ${district.name}`,
                      `Đổi gas giao nhanh 15 phút ${district.name}`,
                      `Cửa hàng gas ${district.name}`,
                      `Đổi bình gas 12kg ${district.name}`,
                      `Đại lý gas ${district.name}`,
                      ...(district.newWards || []).flatMap((nw) => {
                        const clean = nw.replace(/\s*\(.*?\)\s*/g, '').trim();
                        return [
                          `Giao gas ${clean} ${district.name}`,
                          `Đổi gas ${clean} ${district.name}`,
                        ];
                      }),
                    ].map((kw) => (
                      <span
                        key={kw}
                        className="inline-block text-[11px] bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-md font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Khối Liên Kết Cẩm Nang Gian Bếp An Toàn */}
          <div className="mt-6 bg-red-50/70 p-5 rounded-2xl border border-red-200/80">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-red-900">
                📚 Cẩm Nang Chăm Sóc Gian Bếp & Mẹo Sử Dụng Gas An Toàn
              </h3>
              <Link href="/cam-nang" className="text-xs font-bold text-red-700 hover:underline">
                Xem tất cả →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {(() => {
                const districtGuides = GUIDES_DATA.filter((g) => g.relatedDistrictSlugs && g.relatedDistrictSlugs.includes(district.slug));
                const fallbackGuides = GUIDES_DATA.filter((g) => !districtGuides.some((dg) => dg.slug === g.slug));
                const relevantGuides = [...districtGuides, ...fallbackGuides].slice(0, 4);
                return relevantGuides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/cam-nang/${g.slug}`}
                    className="bg-white p-3 rounded-xl border border-red-100 hover:border-red-400 text-xs font-bold text-neutral-800 hover:text-red-700 transition-all flex items-start gap-2 shadow-2xs hover:shadow-xs"
                  >
                    <span>{g.heroIcon}</span>
                    <span className="line-clamp-2 leading-snug">{g.title}</span>
                  </Link>
                ));
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking: Neighboring Districts for SEO */}
      {neighboringDistricts.length > 0 && (
        <section className="py-10 bg-white border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-wider mb-4 text-center">
              Dịch vụ giao gas các khu vực lân cận {district.name}:
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {neighboringDistricts.map((nd) => (
                <Link
                  key={nd.slug}
                  href={`/giao-gas/${nd.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-700 text-xs font-semibold hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all"
                >
                  📍 Giao gas {nd.name}
                </Link>
              ))}
              <Link
                href="/#khu-vuc"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold hover:bg-red-100 transition-all"
              >
                Xem tất cả các quận huyện →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-400 text-xs py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="flex flex-col items-center justify-center gap-2 mb-2">
            <Image src="/logo.png" alt="Gas Nhà Mình - Hết Gas Gọi Mình" width={49} height={48} sizes="49px" className="h-12 w-auto object-contain bg-white rounded-xl p-1.5 shadow" />
            <span className="text-white font-bold text-sm tracking-wide">Trực chiến 24/7 – {district.fullName}</span>
          </div>
          <p>{BRAND_TAGLINE} | Trạm giao hàng phục vụ: {district.hubName}</p>
          <p>Hotline khẩn cấp 24/7: <a href={HOTLINE_TEL} className="text-red-400 font-bold">{HOTLINE_DISPLAY}</a></p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-[11px] text-neutral-300">
            <Link href="/bang-gia" className="hover:text-red-400 transition-colors">Bảng giá gas</Link>
            <Link href="/cam-nang" className="hover:text-red-400 transition-colors">Cẩm nang an toàn</Link>
            <Link href="/gioi-thieu" className="hover:text-red-400 transition-colors">Giới thiệu</Link>
            <Link href="/lien-he" className="hover:text-red-400 transition-colors">Liên hệ &amp; 5 chi nhánh</Link>
            <Link href="/chinh-sach-bao-mat" className="hover:text-red-400 transition-colors">Chính sách bảo mật</Link>
          </div>
          <p suppressHydrationWarning className="text-neutral-400 pt-4 border-t border-neutral-800 text-[11px]">
            © {new Date().getFullYear()} Gas Nhà Mình. Nền tảng đặt gas công nghệ giao nhanh hàng đầu TP.HCM.
          </p>
        </div>
      </footer>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white/95 backdrop-blur-md border-t border-neutral-200 shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
        {/* Cam kết giao nhanh & an toàn theo quận */}
        <div className="bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] py-1 px-3 text-center flex items-center justify-center gap-2 text-[11px] font-bold text-white tracking-wide">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
          </span>
          <span>⚡ Có mặt sau {district.slaMinutes} phút • Nguyên tem chính hãng • Kiểm tra an toàn</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 px-3 py-2 max-w-lg mx-auto">
          <a
            href={HOTLINE_TEL}
            onClick={() => {
              trackInteractionApi('click_call', {
                district: district.name,
                phone: HOTLINE_DISPLAY,
                notes: `Khách bấm Gọi Hotline từ thanh di động tại ${district.name}`,
              });
            }}
            className="flex flex-col items-center justify-center bg-white border border-red-200 text-[#E02424] active:bg-red-50 rounded-xl px-3 py-1.5 min-w-[62px] transition-all shadow-sm"
            title="Gọi hotline"
          >
            <span className="text-sm">📞</span>
            <span className="text-[10px] font-bold mt-0.5">Gọi ngay</span>
          </a>

          <a
            href={ZALO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackInteractionApi('click_zalo', {
                district: district.name,
                phone: HOTLINE_DISPLAY,
                notes: `Khách bấm Chat Zalo từ thanh di động tại ${district.name}`,
              });
            }}
            className="flex flex-col items-center justify-center bg-red-50 border border-red-200 text-[#E02424] active:bg-red-100 rounded-xl px-3 py-1.5 min-w-[62px] transition-all shadow-sm"
            title="Chat Zalo"
          >
            <span className="text-sm leading-none">💬</span>
            <span className="text-[10px] font-bold mt-0.5">Zalo</span>
          </a>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('order-form-box');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                const phoneInput = el.querySelector("input[type='tel']") as HTMLInputElement | null;
                if (phoneInput) {
                  setTimeout(() => phoneInput.focus(), 450);
                }
              }
            }}
            className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#991B1B] active:scale-[0.98] text-white font-black text-xs py-3 px-3 rounded-xl shadow-lg shadow-red-500/30 transition-all uppercase tracking-wide"
          >
            <span>🚀 ĐẶT GAS {district.name.toUpperCase()} ({district.slaMinutes}P)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
