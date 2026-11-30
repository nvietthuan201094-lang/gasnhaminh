import { OrderPayload, OrderResponse, Product } from '@/types/order';
import { SEO_PRODUCTS, SeoProductItem } from '@/lib/districts';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://crm.gasnhaminh.com';
const SITE_DOMAIN = 'gasnhaminh.com';

function normalizeVi(str?: string): string {
  if (!str) return '';
  return str.normalize('NFC').trim().toLowerCase();
}

function stripVariantCode(name?: string): string {
  if (!name) return '';
  return name.replace(/^\[.*?\]\s*/, '').trim();
}

function stripHtml(html?: string): string {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function isAccessoryBackendCategory(
  categName?: string,
  categCompleteName?: string,
  ecomCategory?: string
): boolean {
  const c1 = normalizeVi(categName);
  const c2 = normalizeVi(categCompleteName);
  if (
    c1 === 'phụ kiện - thiết bị gas' ||
    c2.includes('phụ kiện - thiết bị gas') ||
    c1.includes('phụ kiện') ||
    c1.includes('thiết bị gas') ||
    c2.includes('phụ kiện')
  ) {
    return true;
  }
  if (!c1 && !c2 && (ecomCategory === 'phukien' || ecomCategory === 'bepgas')) {
    return true;
  }
  return false;
}

const formatVND = (num: number) => `${new Intl.NumberFormat('vi-VN').format(num)}đ`;

function inferAccessoryTag(name: string, ecomCat?: string, tags?: string[]): string {
  if (Array.isArray(tags) && tags.length > 0 && tags[0]) return tags[0];
  const lower = normalizeVi(name);
  if (lower.includes('van')) return 'Van An Toàn Gia Đình 🛡️';
  if (ecomCat === 'bepgas' || lower.includes('bếp')) return 'Bếp Gas Chính Hãng 🔥';
  return 'Phụ kiện - Thiết bị Gas 🔧';
}

function buildAccessoryItems(apiProducts: any[], crmProducts: any[]): SeoProductItem[] {
  const gasSlugs = new Set(SEO_PRODUCTS.map((p) => p.slug));
  const apiById = new Map<number, any>();
  const apiByName = new Map<string, any>();

  for (const ap of apiProducts) {
    if (ap?.id) apiById.set(Number(ap.id), ap);
    if (ap?.name) apiByName.set(normalizeVi(stripVariantCode(ap.name)), ap);
  }

  const resultMap = new Map<string, SeoProductItem & { _sortGroup: number }>();

  // 1. Lấy từ nhóm SP trên BE có name = "Phụ kiện - Thiết bị Gas" (/api/v1/crm/products)
  for (const cp of crmProducts) {
    if (!isAccessoryBackendCategory(cp?.categ, cp?.categ_complete)) continue;

    const cleanName = stripVariantCode(cp.raw_name || cp.name);
    const normName = normalizeVi(cleanName);
    const matchedApi =
      (cp.tmpl_id && apiById.get(Number(cp.tmpl_id))) ||
      apiByName.get(normName) ||
      apiProducts.find((ap) => normalizeVi(ap?.name) && normName === normalizeVi(stripVariantCode(ap.name)));

    const priceVal = Number(
      (matchedApi?.price && matchedApi.price > 1000 ? matchedApi.price : 0) ||
        (cp.price && cp.price > 1000 ? cp.price : 0) ||
        (cp.lst_price && cp.lst_price > 1000 ? cp.lst_price : 0)
    );
    if (!(priceVal > 1000)) continue;

    const tmplId = Number(matchedApi?.id || cp.tmpl_id || cp.id || 0);
    const rawSlug =
      typeof matchedApi?.slug === 'string' && matchedApi.slug.trim()
        ? matchedApi.slug.trim()
        : typeof cp?.slug === 'string' && cp.slug.trim()
          ? cp.slug.trim()
          : `product-${tmplId}`;

    if (gasSlugs.has(rawSlug)) continue;

    const uom = cp.uom || matchedApi?.uom || 'cái';
    const displayName = matchedApi?.name || cleanName || cp.name;
    const cleanDesc = stripHtml(matchedApi?.description);
    const isStove = matchedApi?.category === 'bepgas' || normalizeVi(displayName).includes('bếp khè') || normalizeVi(displayName).startsWith('bếp ');

    const dedupKey = tmplId ? `id-${tmplId}` : `name-${normName}`;
    if (!resultMap.has(dedupKey)) {
      resultMap.set(dedupKey, {
        id: rawSlug,
        numericId: tmplId || undefined,
        slug: rawSlug,
        name: displayName,
        brand: matchedApi?.brand || 'Phụ kiện - Thiết bị Gas',
        category: 'phu-kien',
        weight: uom,
        uom,
        valveType: `Đơn vị: ${uom} • Miễn phí lắp đặt & đo rò rỉ`,
        price: formatVND(priceVal),
        priceVal,
        image:
          matchedApi?.image ||
          cp.image ||
          `${API_BASE_URL}/api/v1/public_image/product.template/${tmplId}/image_1024`,
        tag: inferAccessoryTag(displayName, matchedApi?.category, matchedApi?.tags),
        desc:
          cleanDesc ||
          `${displayName} chính hãng thuộc nhóm Phụ kiện - Thiết bị Gas, kỹ thuật viên Gas Nhà Mình giao tận căn hộ/nhà phố, miễn phí lắp đặt và đo máy dò khí gas.`,
        isPrimaryDisplay: false,
        isAccessory: true,
        _sortGroup: isStove ? 2 : 1,
      });
    }
  }

  // 2. Bổ sung từ /api/v1/products nếu có categName = "Phụ kiện - Thiết bị Gas" hoặc category = phukien/bepgas
  for (const ap of apiProducts) {
    if (!isAccessoryBackendCategory(ap?.categName, ap?.categCompleteName, ap?.category)) continue;
    const priceVal = Number(ap.price || 0);
    if (!(priceVal > 1000)) continue;

    const tmplId = Number(ap.id || 0);
    const rawSlug =
      typeof ap.slug === 'string' && ap.slug.trim() ? ap.slug.trim() : `product-${tmplId}`;
    if (gasSlugs.has(rawSlug)) continue;

    const dedupKey = tmplId ? `id-${tmplId}` : `slug-${rawSlug}`;
    if (!resultMap.has(dedupKey)) {
      const uom = ap.uom || 'cái';
      const cleanDesc = stripHtml(ap.description);
      const isStove = ap.category === 'bepgas' || normalizeVi(ap.name).startsWith('bếp ');
      resultMap.set(dedupKey, {
        id: rawSlug,
        numericId: tmplId || undefined,
        slug: rawSlug,
        name: ap.name,
        brand: ap.brand || 'Phụ kiện - Thiết bị Gas',
        category: 'phu-kien',
        weight: uom,
        uom,
        valveType: `Đơn vị: ${uom} • Miễn phí lắp đặt & đo rò rỉ`,
        price: formatVND(priceVal),
        priceVal,
        image: ap.image || `${API_BASE_URL}/api/v1/public_image/product.template/${tmplId}/image_1024`,
        tag: inferAccessoryTag(ap.name, ap.category, ap.tags),
        desc:
          cleanDesc ||
          `${ap.name} chính hãng thuộc nhóm Phụ kiện - Thiết bị Gas, kỹ thuật viên Gas Nhà Mình giao tận căn hộ/nhà phố, miễn phí lắp đặt và đo máy dò khí gas.`,
        isPrimaryDisplay: false,
        isAccessory: true,
        _sortGroup: isStove ? 2 : 1,
      });
    }
  }

  return Array.from(resultMap.values())
    .sort((a, b) => a._sortGroup - b._sortGroup || a.priceVal - b.priceVal)
    .map(({ _sortGroup, ...rest }) => rest);
}

export async function fetchProducts(domain: string = ''): Promise<any[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/products?domain=${domain}`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json.status === 'success' ? json.data : [];
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const SLUG_ALIASES: Record<string, string> = {
    'gas-v-gas-do-12kg': 'gas-v-gas-do-12-kg',
    'gas-bo-45kg': 'gas-bo-45-kg',
  };

  const seoProd = SEO_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
  const targetSlug = SLUG_ALIASES[slug] || slug;

  try {
    let res = await fetch(`${API_BASE_URL}/api/v1/products/${targetSlug}?domain=${SITE_DOMAIN}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok && targetSlug !== slug) {
      res = await fetch(`${API_BASE_URL}/api/v1/products/${slug}?domain=${SITE_DOMAIN}`, {
        next: { revalidate: 60 },
      });
    }
    if (res.ok) {
      const json = await res.json();
      if (json.status === 'success' && json.data) {
        const livePrice =
          typeof json.data.price === 'number' && json.data.price > 0
            ? json.data.price
            : seoProd?.priceVal || 0;
        const isAcc =
          !seoProd &&
          isAccessoryBackendCategory(json.data.categName, json.data.categCompleteName, json.data.category);
        return {
          ...json.data,
          name: seoProd?.name || json.data.name,
          price: livePrice,
          description: seoProd?.desc || stripHtml(json.data.description),
          imageUrl: json.data.image || json.data.imageUrl || seoProd?.image,
          isAccessory: isAcc,
          uom: json.data.uom,
          categName: json.data.categName || (isAcc ? 'Phụ kiện - Thiết bị Gas' : undefined),
        };
      }
    }
  } catch (error) {
    console.error('Failed to fetch product:', error);
  }

  if (seoProd) {
    return {
      id: seoProd.id,
      name: seoProd.name,
      slug: seoProd.slug,
      price: seoProd.priceVal,
      description: seoProd.desc,
      imageUrl: seoProd.image,
      isAccessory: false,
    };
  }

  const allProducts = await fetchDynamicGasPrices();
  const accMatch = allProducts.find((a) => a.isAccessory && (a.slug === slug || a.id === slug));
  if (accMatch) {
    return {
      id: String(accMatch.numericId || accMatch.id),
      name: accMatch.name,
      slug: accMatch.slug,
      price: accMatch.priceVal,
      description: accMatch.desc,
      imageUrl: accMatch.image,
      isAccessory: true,
      uom: accMatch.uom,
      categName: 'Phụ kiện - Thiết bị Gas',
    };
  }

  return null;
}

function getTrackingData(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const searchParams = new URLSearchParams(window.location.search);
    const tracking: Record<string, string> = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'fbc', 'fbp', 'ttclid'].forEach((param) => {
      const val = searchParams.get(param);
      if (val) tracking[param] = val;
    });

    if (document.referrer) {
      tracking['referrer'] = document.referrer;
    }

    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift();
      return null;
    };

    const gaCookie = getCookie('_ga');
    if (gaCookie) {
      const parts = gaCookie.split('.');
      tracking['ga_client_id'] = parts.length >= 4 ? `${parts[2]}.${parts[3]}` : gaCookie;
    }
    const fbcCookie = getCookie('_fbc');
    if (fbcCookie) tracking['fbc'] = fbcCookie;
    const gclCookie = getCookie('_gcl_aw');
    if (gclCookie) tracking['gclid'] = gclCookie;

    if (!tracking['utm_source']) {
      if (tracking['gclid']) {
        tracking['utm_source'] = 'google';
        tracking['utm_medium'] = 'cpc';
        tracking['utm_campaign'] = tracking['utm_campaign'] || 'Chiến dịch Google Ads';
      } else if (tracking['fbclid'] || tracking['fbc']) {
        tracking['utm_source'] = 'facebook';
        tracking['utm_medium'] = 'cpc';
        tracking['utm_campaign'] = tracking['utm_campaign'] || 'Chiến dịch Facebook Ads';
      } else if (tracking['ttclid']) {
        tracking['utm_source'] = 'tiktok';
        tracking['utm_medium'] = 'cpc';
        tracking['utm_campaign'] = tracking['utm_campaign'] || 'Chiến dịch TikTok Ads';
      } else if (document.referrer) {
        const ref = document.referrer.toLowerCase();
        if (ref.includes('google.com') || ref.includes('google.com.vn')) {
          tracking['utm_source'] = 'google';
          tracking['utm_medium'] = 'organic';
          tracking['utm_campaign'] = 'SEO Tự Nhiên (Google)';
        } else if (ref.includes('coccoc.com')) {
          tracking['utm_source'] = 'coccoc';
          tracking['utm_medium'] = 'organic';
          tracking['utm_campaign'] = 'SEO Tự Nhiên (Cốc Cốc)';
        } else if (ref.includes('bing.com')) {
          tracking['utm_source'] = 'bing';
          tracking['utm_medium'] = 'organic';
          tracking['utm_campaign'] = 'SEO Tự Nhiên (Bing)';
        } else if (ref.includes('facebook.com') || ref.includes('fb.com')) {
          tracking['utm_source'] = 'facebook';
          tracking['utm_medium'] = 'social';
          tracking['utm_campaign'] = 'Mạng xã hội (Facebook)';
        } else if (ref.includes('zalo.me')) {
          tracking['utm_source'] = 'zalo';
          tracking['utm_medium'] = 'social';
          tracking['utm_campaign'] = 'Mạng xã hội (Zalo)';
        } else if (!ref.includes(window.location.hostname)) {
          try {
            const host = new URL(document.referrer).hostname;
            tracking['utm_source'] = host;
            tracking['utm_medium'] = 'referral';
            tracking['utm_campaign'] = 'Web giới thiệu';
          } catch (_) {}
        }
      } else {
        tracking['utm_source'] = 'direct';
        tracking['utm_medium'] = 'direct';
        tracking['utm_campaign'] = 'Truy cập trực tiếp';
      }
    }

    const saved = localStorage.getItem('gas_tracking_data');
    const merged = saved ? { ...JSON.parse(saved), ...tracking } : tracking;
    if (Object.keys(merged).length > 0) {
      localStorage.setItem('gas_tracking_data', JSON.stringify(merged));
    }
    return merged;
  } catch {
    return {};
  }
}

let isOrderSubmitting = false;
let lastOrderPayloadHash = '';
let lastOrderTimestamp = 0;
let lastOrderCachedResponse: OrderResponse | null = null;

export async function createOrder(payload: OrderPayload): Promise<OrderResponse> {
  const currentHash = `${payload.customerPhone}_${payload.slug || payload.productId}_${payload.customerAddress || ''}_${payload.cylinderAction || ''}`;
  const now = Date.now();

  if (isOrderSubmitting) {
    if (lastOrderCachedResponse) return lastOrderCachedResponse;
    return { success: false, message: 'Đơn hàng đang được xử lý, vui lòng không gửi lại liên tục.' };
  }

  if (currentHash === lastOrderPayloadHash && now - lastOrderTimestamp < 5000) {
    if (lastOrderCachedResponse) return lastOrderCachedResponse;
    return { success: true, message: 'Đơn hàng của bạn đã được tiếp nhận thành công.' };
  }

  isOrderSubmitting = true;
  lastOrderPayloadHash = currentHash;
  lastOrderTimestamp = now;

  if (typeof window !== 'undefined') {
    try {
      if (payload.customerPhone) localStorage.setItem('gas_customer_phone', payload.customerPhone);
      if (payload.customerName) localStorage.setItem('gas_customer_name', payload.customerName);
    } catch (_) {}
  }

  try {
    const baseOrderData = {
      customer_name: (payload.customerName && payload.customerName.trim()) || 'Gia đình đặt nhanh 1 chạm',
      customer_phone: payload.customerPhone,
      address: (payload.customerAddress && payload.customerAddress.trim()) || 'Xác nhận địa chỉ qua SĐT trong 30 giây',
      district_code: payload.districtCode || '',
      notes: payload.note || '',
      source_domain: typeof window !== 'undefined' ? window.location.hostname : SITE_DOMAIN,
      lines: [
        {
          product_slug: payload.slug || `product-${payload.productId}`,
          product_id: payload.productId,
          qty: payload.quantity,
          cylinder_action: payload.cylinderAction || 'exchange',
        },
      ],
      referral_code: payload.referralCode || '',
      tracking: getTrackingData(),
    };

    let res = await fetch(`${API_BASE_URL}/api/v1/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(baseOrderData),
    });

    if (res.status === 404) {
      const fallbackOrderData = {
        ...baseOrderData,
        notes: `[ĐẶT PHỤ KIỆN GAS: ${payload.productName || payload.slug || payload.productId} | SL: ${payload.quantity}] ${baseOrderData.notes}`.trim(),
        lines: [],
      };
      res = await fetch(`${API_BASE_URL}/api/v1/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fallbackOrderData),
      });
    }

    if (!res.ok) throw new Error('Network response was not ok');
    const json = await res.json();

    const result: OrderResponse = {
      success: json.status === 'success',
      orderId: json.order_id?.toString() || '',
      orderName: json.order_name || json.order_id?.toString() || '',
      message: json.message,
    };
    lastOrderCachedResponse = result;
    return result;
  } catch (error) {
    console.error('Error submitting order:', error);
    return { success: false, message: 'Đã có lỗi xảy ra khi đặt hàng. Vui lòng thử lại.' };
  } finally {
    isOrderSubmitting = false;
  }
}

const interactionCooldownMap = new Map<string, number>();

export async function trackInteractionApi(
  event: 'click_zalo' | 'click_call',
  extra?: {
    district?: string;
    phone?: string;
    customerPhone?: string;
    customerName?: string;
    notes?: string;
  }
): Promise<void> {
  if (typeof window === 'undefined') return;

  const now = Date.now();
  const dedupKey = `${event}_${extra?.phone || ''}`;
  const lastTime = interactionCooldownMap.get(dedupKey) || 0;

  if (now - lastTime < 2500) return;
  interactionCooldownMap.set(dedupKey, now);

  try {
    const domain = window.location.hostname || SITE_DOMAIN;
    let tracking = {};
    try {
      tracking = getTrackingData();
    } catch (_) {}

    let customerPhone = extra?.customerPhone || '';
    let customerName = extra?.customerName || '';
    try {
      if (!customerPhone) customerPhone = localStorage.getItem('gas_customer_phone') || '';
      if (!customerName) customerName = localStorage.getItem('gas_customer_name') || '';
    } catch (_) {}

    const payload = {
      event,
      domain,
      phone: extra?.phone || '0888 113 831',
      district: extra?.district || '',
      customer_phone: customerPhone,
      customer_name: customerName,
      notes: extra?.notes || '',
      url: window.location.href,
      tracking,
    };

    const endpoint = `${API_BASE_URL}/api/v1/tracking/interaction`;
    const jsonStr = JSON.stringify(payload);

    if (typeof fetch === 'function') {
      try {
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: jsonStr,
          keepalive: true,
          mode: 'cors',
        }).catch(() => {});
      } catch {
        if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
          navigator.sendBeacon(endpoint, new Blob([jsonStr], { type: 'text/plain' }));
        }
      }
    }
  } catch (err) {
    console.error('[API] Error tracking interaction:', err);
  }
}

/**
 * Lấy động bảng giá gas + nhóm sản phẩm "Phụ kiện - Thiết bị Gas" từ Backend CRM (crm.gasnhaminh.com).
 */
export async function fetchDynamicGasPrices(): Promise<SeoProductItem[]> {
  try {
    const [productsRes, crmProductsRes] = await Promise.all([
      fetch(`${API_BASE_URL}/api/v1/products?domain=${SITE_DOMAIN}`, { next: { revalidate: 60 } })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${API_BASE_URL}/api/v1/crm/products`, { next: { revalidate: 60 } })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]);

    const apiProducts: any[] =
      productsRes?.status === 'success' && Array.isArray(productsRes.data) ? productsRes.data : [];
    const crmProducts: any[] =
      crmProductsRes?.status === 'success' && Array.isArray(crmProductsRes.data) ? crmProductsRes.data : [];

    const byId = new Map<number, any>();
    apiProducts.forEach((p) => {
      if (p?.id) byId.set(p.id, p);
    });

    const ID_BY_SLUG: Record<string, number> = {
      'gas-v-gas-xam-12kg': 168,
      'gas-v-gas-do-12kg': 172,
      'gas-v-gas-vang-12kg': 174,
      'gas-v-gas-xanh-den-12kg': 173,
      'gas-v-gas-pe-12kg': 178,
      'gas-v-gas-shell-12kg': 177,
      'gas-petrolimex-dung-12kg': 175,
      'gas-petrolimex-shell-12kg': 176,
      'gas-tuan-khang-vang-12kg': 169,
      'gas-tuan-khang-xanh-12kg': 171,
      'gas-bo-45kg': 170,
    };

    const stdVGasPrice = byId.get(172)?.price || 0;

    const syncedGasProducts: SeoProductItem[] =
      apiProducts.length === 0
        ? SEO_PRODUCTS
        : SEO_PRODUCTS.map((prod) => {
            const crmId = ID_BY_SLUG[prod.slug];
            const apiItem = crmId ? byId.get(crmId) : null;
            if (!apiItem || !(apiItem.price > 0)) return prod;

            const exchangeVal = Number(apiItem.price);
            const depositVal =
              Number(apiItem.deposit_price) > 0
                ? Number(apiItem.deposit_price)
                : prod.category === 'cong-nghiep'
                  ? 1000000
                  : 250000;
            const newVal = exchangeVal + depositVal;

            let originalPrice = prod.originalPrice;
            let originalPriceVal = prod.originalPriceVal;
            if (prod.slug === 'gas-v-gas-xam-12kg' && stdVGasPrice > exchangeVal) {
              originalPriceVal = stdVGasPrice;
              originalPrice = formatVND(stdVGasPrice);
            } else if (!originalPriceVal || originalPriceVal <= exchangeVal) {
              originalPrice = undefined;
              originalPriceVal = undefined;
            }

            return {
              ...prod,
              priceVal: exchangeVal,
              price: formatVND(exchangeVal),
              originalPrice,
              originalPriceVal,
              newPriceVal: newVal,
              newPrice: formatVND(newVal),
            };
          });

    const accessories = buildAccessoryItems(apiProducts, crmProducts);
    return [...syncedGasProducts, ...accessories];
  } catch (error) {
    console.error('Lỗi khi lấy bảng giá động từ BE:', error);
    return SEO_PRODUCTS;
  }
}
