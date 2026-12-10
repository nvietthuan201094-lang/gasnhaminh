'use client';

import React from 'react';
import SafeImage from '@/components/SafeImage';
import { Product } from '@/types/order';

interface ProductSelectorProps {
  product: Product;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}

export const ProductSelector: React.FC<ProductSelectorProps> = ({
  product,
  quantity,
  onQuantityChange,
}) => {
  const handleDecrease = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrease = () => {
    onQuantityChange(quantity + 1);
  };

  const displayImage = product.imageUrl || '/hero_gasnhaminh.webp';

  return (
    <div className="p-5 sm:p-6 border border-slate-200 rounded-2xl shadow-sm bg-white">
      <div className="relative aspect-square w-full max-w-[380px] mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[#FFF5F5] to-[#F8FAFC] border border-red-100 overflow-hidden flex items-center justify-center p-4">
        <SafeImage
          src={displayImage}
          fallbackSrc="/hero_gasnhaminh.webp"
          alt={`${product.name} chính hãng – Gas Nhà Mình`}
          width={480}
          height={480}
          priority
          sizes="(max-width: 1024px) 90vw, 380px"
          className="w-full h-full object-contain"
        />
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-emerald-50/95 text-[#057A55] border border-emerald-200 text-[11px] font-bold px-2.5 py-1 rounded-full">
          {product.isAccessory ? '🛡️ Chính hãng chuẩn PCCC' : '🛡️ Nguyên tem QR đủ ký'}
        </span>
      </div>

      <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">{product.name}</h2>
      {product.description && (
        <p className="text-slate-600 text-sm mb-5 leading-relaxed">
          {product.description}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-100">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
            {product.isAccessory ? 'Giá bán niêm yết:' : 'Giá đổi ruột gas:'}
          </span>
          <div className="text-2xl font-black text-[#B91C1C]">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="font-bold text-sm text-slate-700">Số lượng:</span>
          <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={handleDecrease}
              aria-label="Giảm số lượng"
              className="px-4 py-2 bg-slate-50 hover:bg-slate-100 transition-colors font-bold text-lg text-slate-800 disabled:opacity-50 cursor-pointer"
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="px-5 py-2 border-x border-slate-200 font-bold bg-white text-base text-slate-900">
              {quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              aria-label="Tăng số lượng"
              className="px-4 py-2 bg-slate-50 hover:bg-slate-100 transition-colors font-bold text-lg text-slate-800 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
