"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  QrCode,
  RefreshCw,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import {
  expireOrderIfUnpaid,
  getAdminOrderByRef,
  uploadOrderPaymentSlip,
  type StoreOrder,
} from "@/lib/store/admin-store";
import { formatStorePrice } from "@/lib/store/currency";
import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

const BANK_DETAILS = {
  bankName: "Commercial Bank of Ceylon PLC",
  accountName: "CreativeX Technology (Pvt) Ltd",
  accountNumber: "1000 8492 3104",
  branch: "Rajagiriya Branch, Colombo",
  swiftCode: "CCEYLKLX",
};

const STATUS_STEPS = [
  { key: "pending", label: "Order Placed" },
  { key: "confirmed", label: "Payment Verified" },
] as const;

function BankTransferContent() {
  const searchParams = useSearchParams();
  const orderRef = searchParams.get("ref") || "";

  const [order, setOrder] = useState<StoreOrder | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(600);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Load order + real-time sync with Admin updates
  useEffect(() => {
    if (!orderRef) {
      setLoaded(true);
      return;
    }

    const syncOrder = () => {
      const found = getAdminOrderByRef(orderRef);
      if (found) {
        setOrder(found);
        if (found.paymentExpiresAt && !found.paymentSlipUrl) {
          const remaining = Math.max(
            0,
            Math.floor(
              (new Date(found.paymentExpiresAt).getTime() - Date.now()) / 1000
            )
          );
          setSecondsLeft(remaining);
          if (remaining === 0 && found.status !== "cancelled") {
            const expired = expireOrderIfUnpaid(orderRef);
            if (expired) setOrder(expired);
          }
        }
      }
      setLoaded(true);
    };

    syncOrder();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "cx_admin_store_orders_v1") {
        syncOrder();
      }
    };
    window.addEventListener("storage", onStorage);
    const pollId = window.setInterval(syncOrder, 3000);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.clearInterval(pollId);
    };
  }, [orderRef]);

  // 1-second live countdown timer (stops once slip is uploaded or order cancelled)
  useEffect(() => {
    if (
      !order ||
      order.paymentSlipUrl ||
      order.status === "cancelled" ||
      order.status === "confirmed" ||
      order.status === "delivered"
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!order.paymentExpiresAt) return;
      const remaining = Math.max(
        0,
        Math.floor(
          (new Date(order.paymentExpiresAt).getTime() - Date.now()) / 1000
        )
      );
      setSecondsLeft(remaining);
      if (remaining === 0) {
        const expired = expireOrderIfUnpaid(order.orderRef);
        if (expired) setOrder(expired);
        toast.error("10-minute payment window expired. Order has been cancelled.");
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [order]);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    toast.success(`${label} copied`);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSlipUpload = (file: File | null) => {
    if (!file || !order) return;
    if (order.status === "cancelled") {
      toast.error("This order has expired and been cancelled.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Slip file must be under 10 MB.");
      return;
    }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const updated = uploadOrderPaymentSlip(
        order.orderRef,
        String(reader.result || ""),
        file.name
      );
      if (updated) {
        setOrder(updated);
        toast.success("Payment slip uploaded! Admin has been notified.");
      }
      setUploading(false);
    };
    reader.onerror = () => {
      toast.error("Failed to read file. Please try again.");
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  if (!loaded) {
    return (
      <div className="cx-store-container py-20 text-center text-sm text-[#78716C]">
        Loading bank transfer details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="cx-store-container py-20 text-center">
        <h1 className="text-2xl font-bold text-[#141413]">Order Not Found</h1>
        <p className="mt-2 text-sm text-[#57534E]">
          We could not locate reference {orderRef || "—"}.
        </p>
        <Link
          href="/store"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const progressPct = Math.min(100, Math.max(0, (secondsLeft / 600) * 100));
  const isExpired = order.status === "cancelled" || order.paymentStatus === "expired";
  const hasSlip = Boolean(order.paymentSlipUrl);

  const currentStepIdx =
    order.status === "pending"
      ? 0
      : order.status === "cancelled"
        ? -1
        : 1;
  const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");

  return (
    <div className="cx-store-container max-w-4xl py-8 sm:py-10">
      {/* Header Banner */}
      <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Bank Transfer &amp; LankaQR Settlement
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#141413]">
              Complete Your Payment
            </h1>
            <p className="mt-1 text-xs text-[#57534E]">
              Order Reference:{" "}
              <strong className="font-mono text-[#141413]">
                {order.orderRef}
              </strong>
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-[11px] font-semibold text-[#78716C] uppercase">
              Total Amount Due
            </span>
            <p className="text-2xl font-extrabold text-[#EA580C]">
              {formatStorePrice(order.totalLkr, order.currency)}
            </p>
          </div>
        </div>

        {/* Countdown Timer or Status Alert */}
        {isExpired ? (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" />
            <div>
              <p className="font-bold">Order Automatically Cancelled</p>
              <p className="mt-0.5">
                The 10-minute payment window expired without a bank transfer
                slip. Please place a new order if you still wish to purchase.
              </p>
            </div>
          </div>
        ) : hasSlip ? (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-bold">
                Payment Slip Received — Live Status:{" "}
                <span className="uppercase">{order.status}</span>
              </p>
              <p className="mt-0.5">
                Our admin team has received your slip and will verify your
                transfer shortly. This page updates automatically in real time.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9A3412]">
                <Clock className="size-4 text-[#EA580C]" />
                <span>
                  Transfer &amp; upload your slip before the timer ends to avoid
                  auto-cancellation:
                </span>
              </div>
              <span className="font-mono text-lg font-extrabold text-[#EA580C]">
                {mins}:{secs}
              </span>
            </div>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FED7AA]">
              <div
                className="h-full bg-[#EA580C] transition-all duration-1000"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Payment Verification Status */}
      {!isExpired && (
        <div className="mt-5 rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-bold tracking-wider text-[#141413] uppercase">
              Payment Status
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {STATUS_STEPS.map((step, idx) => {
              const reached = currentStepIdx >= idx;
              return (
                <div key={step.key} className="flex flex-col items-center text-center">
                  <div
                    className={`flex size-7 items-center justify-center rounded-full text-xs font-bold ${
                      reached
                        ? "bg-[#EA580C] text-white"
                        : "bg-[#F5F5F4] text-[#A8A29E]"
                    }`}
                  >
                    {reached ? <Check className="size-3.5" /> : idx + 1}
                  </div>
                  <span
                    className={`mt-1.5 text-[10px] font-semibold sm:text-[11px] ${
                      reached ? "text-[#141413]" : "text-[#A8A29E]"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bank Details + QR + Slip Upload */}
      {!isExpired && (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Bank Account & QR Code */}
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs lg:col-span-7">
            <div className="flex items-center gap-2">
              <Building2 className="size-4 text-[#EA580C]" />
              <h2 className="text-base font-bold text-[#141413]">
                Bank Account &amp; LankaQR Details
              </h2>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-[#FAF9F7] px-3.5 py-2.5">
                <span className="text-[#78716C]">Bank</span>
                <span className="font-semibold text-[#141413]">
                  {BANK_DETAILS.bankName}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#FAF9F7] px-3.5 py-2.5">
                <span className="text-[#78716C]">Account Name</span>
                <span className="font-semibold text-[#141413]">
                  {BANK_DETAILS.accountName}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#FAF9F7] px-3.5 py-2.5">
                <span className="text-[#78716C]">Account Number</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-[#141413]">
                    {BANK_DETAILS.accountNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("Account Number", BANK_DETAILS.accountNumber)
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[#E7E5E4] bg-white px-2 py-1 text-[10px] font-semibold text-[#141413] hover:border-[#EA580C]"
                  >
                    {copiedField === "Account Number" ? (
                      <Check className="size-3 text-[#15803D]" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                    Copy
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#FAF9F7] px-3.5 py-2.5">
                <span className="text-[#78716C]">Branch</span>
                <span className="font-semibold text-[#141413]">
                  {BANK_DETAILS.branch}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#FAF9F7] px-3.5 py-2.5">
                <span className="text-[#78716C]">Payment Reference</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#EA580C]">
                    {order.orderRef}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("Order Reference", order.orderRef)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#E7E5E4] bg-white px-2 py-1 text-[10px] font-semibold text-[#141413] hover:border-[#EA580C]"
                  >
                    {copiedField === "Order Reference" ? (
                      <Check className="size-3 text-[#15803D]" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                    Copy
                  </button>
                </div>
              </div>
            </div>

            {/* LankaQR Card */}
            <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-4">
              <div className="flex size-24 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white p-2 shadow-xs">
                <QrCode className="size-16 text-[#141413]" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-[#141413]">
                  Scan &amp; Pay via LankaQR / Mobile Banking
                </p>
                <p className="mt-1 leading-relaxed text-[#57534E]">
                  Use any Sri Lankan banking app (ComBank, Sampath Vishwa, HNB,
                  Frimi, Genie) and include{" "}
                  <strong className="font-mono text-[#141413]">
                    {order.orderRef}
                  </strong>{" "}
                  as the remark.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Upload Transfer Slip */}
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs lg:col-span-5">
            <h2 className="text-base font-bold text-[#141413]">
              Upload Payment Slip
            </h2>
            <p className="mt-1 text-xs text-[#57534E]">
              Upload a screenshot or PDF of your bank / QR transfer receipt to
              confirm your order immediately.
            </p>

            {order.paymentSlipUrl ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                  <FileCheck2 className="size-4 text-emerald-600" />
                  <span className="truncate">{order.paymentSlipName}</span>
                </div>
                {order.paymentSlipUrl.startsWith("data:image/") && (
                  <img
                    src={order.paymentSlipUrl}
                    alt="Uploaded payment slip"
                    className="mt-3 max-h-56 w-full rounded-lg border border-[#E7E5E4] bg-white object-contain"
                  />
                )}
                <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#EA580C] hover:underline">
                  <Upload className="size-3.5" />
                  Replace Slip
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={(e) =>
                      handleSlipUpload(e.target.files?.[0] ?? null)
                    }
                    className="sr-only"
                  />
                </label>
              </div>
            ) : (
              <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#D6D3D1] bg-[#FAF9F7] px-4 py-8 text-center transition-colors hover:border-[#EA580C] hover:bg-[#FFF7ED]">
                <div className="flex size-11 items-center justify-center rounded-full bg-[#FFF1E6] text-[#EA580C]">
                  <Upload className="size-5" />
                </div>
                <p className="mt-3 text-xs font-bold text-[#141413]">
                  {uploading ? "Uploading slip..." : "Click to Upload Transfer Slip"}
                </p>
                <p className="mt-1 text-[11px] text-[#78716C]">
                  PNG, JPG, WebP, or PDF (max 10 MB)
                </p>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  disabled={uploading}
                  onChange={(e) => handleSlipUpload(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
              </label>
            )}

            <div className="mt-5 border-t border-[#E7E5E4] pt-4">
              <a
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                  `Hello CreativeX Store, I have completed the bank transfer for Order ${order.orderRef} (${formatStorePrice(
                    order.totalLkr,
                    order.currency
                  )}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] text-xs font-semibold text-[#141413] transition-colors hover:border-[#25D366]"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                Need help? Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BankTransferPage() {
  return (
    <Suspense
      fallback={
        <div className="cx-store-container py-20 text-center text-sm text-[#78716C]">
          Loading bank transfer portal...
        </div>
      }
    >
      <BankTransferContent />
    </Suspense>
  );
}
