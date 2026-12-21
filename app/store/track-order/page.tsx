"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { getAdminOrderByRef, type StoreOrder } from "@/lib/store/admin-store";
import { formatStorePrice } from "@/lib/store/currency";
import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

const TRACKING_STEPS = [
  { key: "pending", label: "Order Placed", desc: "Order received" },
  { key: "confirmed", label: "Confirmed", desc: "Payment & stock verified" },
  { key: "processing", label: "Processing", desc: "Preparing / engraving" },
  { key: "shipped", label: "Shipped", desc: "Dispatched via courier" },
  { key: "delivered", label: "Delivered", desc: "Completed" },
] as const;

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";

  const [query, setQuery] = useState(initialRef);
  const [activeRef, setActiveRef] = useState(initialRef);
  const [order, setOrder] = useState<StoreOrder | null>(null);
  const [searched, setSearched] = useState(Boolean(initialRef));

  useEffect(() => {
    if (!activeRef.trim()) return;

    const sync = () => {
      const found = getAdminOrderByRef(activeRef.trim().toUpperCase());
      setOrder(found ?? null);
      setSearched(true);
    };

    sync();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "cx_admin_store_orders_v1") {
        sync();
      }
    };
    window.addEventListener("storage", onStorage);
    const interval = window.setInterval(sync, 3000);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.clearInterval(interval);
    };
  }, [activeRef]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    if (!cleaned) return;
    setActiveRef(cleaned);
    const found = getAdminOrderByRef(cleaned);
    setOrder(found ?? null);
    setSearched(true);
  };

  const currentStepIdx = order
    ? TRACKING_STEPS.findIndex((s) => s.key === order.status)
    : -1;
  const isCancelled = order?.status === "cancelled";
  const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");

  return (
    <div className="bg-[#FAF9F7] py-10 text-[#141413] sm:py-14">
      <div className="cx-store-container max-w-3xl">
        {/* Header & Search Box */}
        <div className="rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-xs sm:p-8">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#EA580C] uppercase">
            Creative Store &amp; XCard
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
            Track Your Order
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#57534E] sm:text-sm">
            Enter your Order ID (e.g.{" "}
            <strong className="font-mono text-[#141413]">
              CXS-20261221-4821
            </strong>
            ) to check live production, payment verification, and islandwide
            delivery status.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 flex flex-col gap-2.5 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#78716C]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value.toUpperCase())}
                placeholder="Enter Order ID (e.g. CXS-20261221-4821)"
                aria-label="Order ID"
                className="h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] pr-4 pl-10 font-mono text-sm text-[#141413] uppercase placeholder:font-sans placeholder:normal-case focus:border-[#EA580C] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 text-xs font-bold text-white transition-colors hover:bg-[#C2410C]"
            >
              <Package className="size-4" />
              Track Order
            </button>
          </form>
        </div>

        {/* Result */}
        {searched && !order && (
          <div className="mt-6 rounded-2xl border border-[#E7E5E4] bg-white p-8 text-center shadow-xs">
            <AlertTriangle className="mx-auto size-8 text-[#EA580C]" />
            <h2 className="mt-3 text-base font-bold text-[#141413]">
              Order Not Found
            </h2>
            <p className="mt-1 text-xs text-[#57534E]">
              We couldn&apos;t find an order matching{" "}
              <strong className="font-mono text-[#141413]">{activeRef}</strong>.
              Please check the Order ID from your confirmation email or message
              us on WhatsApp.
            </p>
          </div>
        )}

        {order && (
          <div className="mt-6 space-y-5">
            {/* Status Progress Card */}
            <div className="rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E6] px-3 py-1 text-[11px] font-bold text-[#EA580C]">
                    {order.channel === "xcard" ? "XCard Order" : "Creative Store"}
                  </span>
                  <h2 className="mt-2 font-mono text-xl font-extrabold text-[#141413]">
                    {order.orderRef}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#78716C]">
                    Placed on {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[11px] font-semibold text-[#78716C] uppercase">
                    Current Status
                  </span>
                  <div className="mt-1">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase ${
                        isCancelled
                          ? "bg-red-100 text-red-700"
                          : order.status === "delivered"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-[#FFF1E6] text-[#EA580C]"
                      }`}
                    >
                      {isCancelled ? (
                        <AlertTriangle className="size-3.5" />
                      ) : order.status === "delivered" ? (
                        <CheckCircle2 className="size-3.5" />
                      ) : (
                        <Clock className="size-3.5" />
                      )}
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>

              {isCancelled ? (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
                  This order has been cancelled. If you believe this is a
                  mistake, please contact our support team on WhatsApp with your
                  Order ID.
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-5 gap-2">
                  {TRACKING_STEPS.map((step, idx) => {
                    const reached = currentStepIdx >= idx;
                    return (
                      <div
                        key={step.key}
                        className="flex flex-col items-center text-center"
                      >
                        <div
                          className={`flex size-8 items-center justify-center rounded-full text-xs font-bold ${
                            reached
                              ? "bg-[#EA580C] text-white"
                              : "bg-[#F5F5F4] text-[#A8A29E]"
                          }`}
                        >
                          {reached ? <Check className="size-4" /> : idx + 1}
                        </div>
                        <span
                          className={`mt-2 text-[10.5px] font-bold sm:text-xs ${
                            reached ? "text-[#141413]" : "text-[#A8A29E]"
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="mt-0.5 hidden text-[10px] text-[#78716C] sm:block">
                          {step.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Order Items & Delivery Info */}
            <div className="rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-xs sm:p-8">
              <div className="grid grid-cols-1 gap-4 border-b border-[#E7E5E4] pb-5 text-xs sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-1.5 font-bold text-[#141413]">
                    <MapPin className="size-3.5 text-[#EA580C]" />
                    Delivery Details
                  </p>
                  <p className="mt-1.5 text-[#57534E]">{order.fullName}</p>
                  <p className="text-[#57534E]">
                    {order.address}, {order.city}, {order.district}
                  </p>
                  <p className="text-[#57534E]">{order.phone}</p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 font-bold text-[#141413]">
                    <Truck className="size-3.5 text-[#EA580C]" />
                    Payment &amp; Notes
                  </p>
                  <p className="mt-1.5 text-[#57534E]">
                    Method:{" "}
                    <strong className="text-[#141413] uppercase">
                      {order.paymentMethod.replace("_", " ")}
                    </strong>
                  </p>
                  {order.notes && (
                    <p className="mt-1 text-[#57534E]">{order.notes}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-bold tracking-wider text-[#141413] uppercase">
                  Ordered Items
                </h3>
                <ul className="mt-3 divide-y divide-[#E7E5E4] text-xs">
                  {order.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <div>
                        <p className="font-semibold text-[#141413]">
                          {item.quantity} &times; {item.name}
                        </p>
                        {item.options && (
                          <p className="text-[11px] text-[#78716C]">
                            {item.options}
                          </p>
                        )}
                      </div>
                      <span className="font-bold text-[#141413]">
                        {formatStorePrice(item.lineTotalLkr, order.currency)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-baseline justify-between border-t border-[#E7E5E4] pt-4">
                  <span className="text-sm font-bold text-[#141413]">
                    Total Paid / Payable
                  </span>
                  <span className="text-lg font-extrabold text-[#EA580C]">
                    {formatStorePrice(order.totalLkr, order.currency)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E5E4] pt-5">
                <Link
                  href="/store"
                  className="text-xs font-semibold text-[#57534E] hover:text-[#EA580C]"
                >
                  &larr; Continue Shopping
                </Link>
                <a
                  href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                    `Hello CreativeX Store, I'm checking on my order ${order.orderRef}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#16A34A] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
                >
                  <WhatsAppIcon className="size-4 text-white" />
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="cx-store-container py-20 text-center text-sm text-[#78716C]">
          Loading order tracker...
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
