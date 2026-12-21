import { STORE_PRODUCTS } from "./catalog";
import type {
  CheckoutMode,
  CurrencyCode,
  PaymentMethod,
  ProductBadge,
  StockStatus,
  StoreProduct,
} from "./types";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type OrderChannel = "store" | "xcard";

export interface StoreOrderItem {
  productId: string;
  sku: string;
  name: string;
  unitPriceLkr: number;
  quantity: number;
  lineTotalLkr: number;
  options?: string;
}

export type PaymentStatus =
  | "awaiting_slip"
  | "slip_uploaded"
  | "verified"
  | "expired";

export interface StoreOrder {
  id: string;
  orderRef: string;
  channel: OrderChannel;
  mode: CheckoutMode;
  status: OrderStatus;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  address: string;
  city: string;
  district: string;
  paymentMethod: PaymentMethod;
  paymentStatus?: PaymentStatus;
  paymentExpiresAt?: string;
  paymentSlipUrl?: string;
  paymentSlipName?: string;
  paymentSlipUploadedAt?: string;
  currency: CurrencyCode;
  totalLkr: number;
  items: StoreOrderItem[];
  notes?: string;
  createdAt: string;
}

const ORDERS_STORAGE_KEY = "cx_admin_store_orders_v1";
const PRODUCTS_STORAGE_KEY = "cx_admin_store_products_v1";

const SEED_ORDERS: StoreOrder[] = [
  {
    id: "ord-seed-1",
    orderRef: "CXS-20261221-4821",
    channel: "xcard",
    mode: "order",
    status: "confirmed",
    fullName: "Kavishka Perera",
    email: "kavishka@creativexlab.online",
    phone: "+94 762 345 336",
    companyName: "CreativeX Technology (Pvt) Ltd",
    address: "166 / B Perera Mawatha, Rajagiriya",
    city: "Colombo",
    district: "Colombo",
    paymentMethod: "bank_transfer",
    currency: "LKR",
    totalLkr: 14500,
    items: [
      {
        productId: "cx-nfc-matte-metal",
        sku: "CX-NFC-MTL-01",
        name: "XCard Matte Obsidian Metal",
        unitPriceLkr: 8500,
        quantity: 1,
        lineTotalLkr: 8500,
        options: "Matte Metal · Custom Laser Engraved",
      },
      {
        productId: "cx-nfc-black-stand-custom",
        sku: "CX-NFC-STB-01",
        name: "Custom Matte Black NFC Stand",
        unitPriceLkr: 6000,
        quantity: 1,
        lineTotalLkr: 6000,
        options: "Google Reviews · Custom Logo",
      },
    ],
    notes: "Custom laser engraving approved via WhatsApp.",
    createdAt: "2026-12-21T09:30:00.000Z",
  },
  {
    id: "ord-seed-2",
    orderRef: "CXS-20261220-7392",
    channel: "store",
    mode: "quote",
    status: "pending",
    fullName: "Nimal Jayawardena",
    email: "procurement@lankalogistics.lk",
    phone: "+94 77 451 2290",
    companyName: "Lanka Logistics PLC",
    address: "42 York Street, Colombo 01",
    city: "Colombo",
    district: "Colombo",
    paymentMethod: "corporate_po",
    currency: "LKR",
    totalLkr: 185000,
    items: [
      {
        productId: STORE_PRODUCTS[0]?.id || "cx-iot-edge-gw",
        sku: STORE_PRODUCTS[0]?.sku || "CX-HW-001",
        name: STORE_PRODUCTS[0]?.name || "CreativeX Edge Hardware",
        unitPriceLkr: STORE_PRODUCTS[0]?.priceLkr || 185000,
        quantity: 1,
        lineTotalLkr: STORE_PRODUCTS[0]?.priceLkr || 185000,
      },
    ],
    notes: "Requesting corporate PO & VAT invoice.",
    createdAt: "2026-12-20T14:15:00.000Z",
  },
];

export function isXCardProduct(product: Pick<StoreProduct, "categorySlug" | "featuredGroup">): boolean {
  return (
    product.categorySlug === "nfc-business-cards" ||
    product.featuredGroup === "nfc"
  );
}

export function loadAdminOrders(): StoreOrder[] {
  if (typeof window === "undefined") return SEED_ORDERS;
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(SEED_ORDERS));
      return SEED_ORDERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_ORDERS;
  } catch {
    return SEED_ORDERS;
  }
}

export function saveAdminOrders(orders: StoreOrder[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // ignore storage errors
  }
}

export function recordCheckoutOrder(order: Omit<StoreOrder, "id" | "createdAt">): StoreOrder {
  const created: StoreOrder = {
    ...order,
    id: `ord-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    createdAt: new Date().toISOString(),
  };
  const existing = loadAdminOrders();
  saveAdminOrders([created, ...existing]);
  return created;
}

export function getAdminOrderByRef(orderRef: string): StoreOrder | undefined {
  return loadAdminOrders().find((o) => o.orderRef === orderRef);
}

export function uploadOrderPaymentSlip(
  orderRef: string,
  slipUrl: string,
  slipName: string
): StoreOrder | undefined {
  const orders = loadAdminOrders();
  let updatedOrder: StoreOrder | undefined;
  const next = orders.map((o) => {
    if (o.orderRef !== orderRef) return o;
    updatedOrder = {
      ...o,
      paymentSlipUrl: slipUrl,
      paymentSlipName: slipName,
      paymentSlipUploadedAt: new Date().toISOString(),
      paymentStatus: "slip_uploaded",
    };
    return updatedOrder;
  });
  saveAdminOrders(next);
  return updatedOrder;
}

export function expireOrderIfUnpaid(orderRef: string): StoreOrder | undefined {
  const orders = loadAdminOrders();
  let updatedOrder: StoreOrder | undefined;
  const next = orders.map((o) => {
    if (o.orderRef !== orderRef) return o;
    if (o.paymentSlipUrl || o.status === "confirmed" || o.status === "delivered") {
      updatedOrder = o;
      return o;
    }
    updatedOrder = {
      ...o,
      status: "cancelled",
      paymentStatus: "expired",
    };
    return updatedOrder;
  });
  saveAdminOrders(next);
  return updatedOrder;
}

export function loadAdminProducts(): StoreProduct[] {
  if (typeof window === "undefined") return STORE_PRODUCTS;
  try {
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return STORE_PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return STORE_PRODUCTS;
  } catch {
    return STORE_PRODUCTS;
  }
}

export function saveAdminProducts(products: StoreProduct[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // ignore storage errors
  }
}

export function resetAdminProducts(): StoreProduct[] {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  return STORE_PRODUCTS;
}

export function createEmptyProduct(channel: OrderChannel): StoreProduct {
  const ts = Date.now().toString().slice(-4);
  const isXCard = channel === "xcard";
  return {
    id: isXCard ? `cx-nfc-custom-${ts}` : `cx-store-prod-${ts}`,
    slug: isXCard ? `xcard-custom-${ts}` : `creativex-product-${ts}`,
    sku: isXCard ? `CX-NFC-${ts}` : `CX-ST-${ts}`,
    name: isXCard ? "New XCard Product" : "New CreativeStore Product",
    brand: isXCard ? "XCard" : "CreativeX",
    categorySlug: isXCard ? "nfc-business-cards" : "iot-smart-devices",
    featuredGroup: isXCard ? "nfc" : "iot",
    badge: "New" as ProductBadge,
    priceLkr: isXCard ? 5500 : 25000,
    stockStatus: "in_stock" as StockStatus,
    warranty: isXCard ? "1 Year NFC Chip Warranty" : "1 Year Local Warranty",
    deliveryEstimate: "1–3 Business Days (Islandwide)",
    shortDescription: "High-craft product engineered and supported by CreativeX Technology.",
    description: "Full product description and technical specifications.",
    highlights: ["Official CreativeX Sri Lanka support"],
    specs: [],
    image: isXCard ? "/store/xcard-classic-black.png" : "/store/prod-edge-pc.png",
    gallery: [],
    featured: true,
  };
}
