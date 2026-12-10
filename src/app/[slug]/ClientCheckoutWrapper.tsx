'use client';

import React, { useState } from 'react';
import { Product } from '@/types/order';
import { ProductSelector } from '@/components/ProductSelector';
import { CheckoutForm } from '@/components/CheckoutForm';

interface ClientCheckoutWrapperProps {
  product: Product;
}

export default function ClientCheckoutWrapper({ product }: ClientCheckoutWrapperProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-col lg:flex-row lg:items-start gap-8">
      <div className="w-full lg:w-5/12">
        <ProductSelector
          product={product}
          quantity={quantity}
          onQuantityChange={setQuantity}
        />
      </div>

      <div className="w-full lg:w-7/12 space-y-5">
        <CheckoutForm product={product} quantity={quantity} />

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-sky-50 border border-sky-200/80 p-4 rounded-2xl flex items-center justify-center gap-3 text-left">
            <svg className="w-7 h-7 text-sky-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <span className="text-sm font-bold text-slate-900 block">Giao nhanh 15 phút</span>
              <span className="text-xs text-slate-600">Xuất bình cách nhà &lt; 2km</span>
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200/80 p-4 rounded-2xl flex items-center justify-center gap-3 text-left">
            <svg className="w-7 h-7 text-emerald-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <span className="text-sm font-bold text-slate-900 block">100% Chính hãng</span>
              <span className="text-xs text-slate-600">Nguyên tem QR • Đủ ký</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
