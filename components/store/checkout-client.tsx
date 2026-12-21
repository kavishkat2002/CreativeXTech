"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  FileText,
  Loader2,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import { CONTACT_PHONE } from "@/lib/seo";
import { getProductBySlug } from "@/lib/store/catalog";
import { formatStorePrice } from "@/lib/store/currency";
import {
  incrementPromoUsage,
  isXCardProduct,
  recordCheckoutOrder,
  validateAndCalculatePromo,
  type PromoCode,
} from "@/lib/store/admin-store";
import type { CheckoutMode, PaymentMethod } from "@/lib/store/types";
import { useStore } from "./store-provider";

const SRI_LANKA_DISTRICTS = [
  "Colombo",
  "Gampaha",
  "Kalutara",
  "Kandy",
  "Matale",
  "Nuwara Eliya",
  "Galle",
  "Matara",
  "Hambantota",
  "Jaffna",
  "Kurunegala",
  "Puttalam",
  "Anuradhapura",
  "Polonnaruwa",
  "Badulla",
  "Monaragala",
  "Ratnapura",
  "Kegalle",
  "Batticaloa",
  "Ampara",
  "Trincomalee",
];

const checkoutSchema = z
  .object({
    mode: z.enum(["order", "quote"]),
    fullName: z.string().trim().min(2, "Full name is required"),
    email: z.string().trim().email("Valid email address is required"),
    phone: z
      .string()
      .trim()
      .min(7, "Valid phone or WhatsApp number is required"),
    companyName: z.string().trim().optional(),
    taxId: z.string().trim().optional(),
    address: z.string().trim().min(5, "Delivery address is required"),
    city: z.string().trim().min(2, "City is required"),
    district: z.string().trim().min(2, "District is required"),
    paymentMethod: z.enum(["cod", "bank_transfer", "corporate_po", "payhere", "koko"]),
    notes: z.string().trim().max(1000).optional(),
  })
  .superRefine((data, ctx) => {
    if (
      data.mode === "quote" &&
      (!data.companyName || data.companyName.trim().length < 2)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Company / Organization name is required for B2B quotes",
        path: ["companyName"],
      });
    }
  });

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

interface OrderSuccessState {
  orderRef: string;
  mode: CheckoutMode;
  paymentMethod: PaymentMethod;
  totalLkr: number;
  itemsSummary: Array<{ name: string; sku: string; quantity: number }>;
  customerName: string;
}

export function CheckoutClient({
  initialMode,
  preselectedSlug,
}: {
  initialMode: CheckoutMode;
  preselectedSlug?: string;
}) {
  const {
    cartDetails,
    subtotalLkr,
    currency,
    addToCart,
    clearCart,
    hydrated,
  } = useStore();

  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "fast">(
    "standard"
  );
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<OrderSuccessState | null>(
    null
  );

  // If user arrives via "Request B2B Quote" on a PDP with an empty cart, seed that item
  useEffect(() => {
    if (!hydrated || !preselectedSlug) return;
    if (cartDetails.length === 0) {
      const product = getProductBySlug(preselectedSlug);
      if (product) {
        addToCart(product.id, 1, false);
      }
    }
  }, [hydrated, preselectedSlug, cartDetails.length, addToCart]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      mode: initialMode,
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      taxId: "",
      address: "",
      city: "",
      district: "Colombo",
      paymentMethod: initialMode === "quote" ? "corporate_po" : "bank_transfer",
      notes: "",
    },
  });

  const activeMode = watch("mode");
  const activePayment = watch("paymentMethod");

  const effectiveItems = useMemo(() => {
    if (cartDetails.length > 0) return cartDetails;
    if (preselectedSlug) {
      const p = getProductBySlug(preselectedSlug);
      if (p) {
        return [
          {
            product: p,
            quantity: 1,
            lineTotalLkr: p.priceLkr,
            options: undefined,
            image: p.darkVisual || p.image,
          },
        ];
      }
    }
    return [];
  }, [cartDetails, preselectedSlug]);

  const effectiveTotalLkr = useMemo(
    () =>
      effectiveItems.length > 0
        ? effectiveItems.reduce((sum, item) => sum + item.lineTotalLkr, 0)
        : subtotalLkr,
    [effectiveItems, subtotalLkr]
  );

  const deliveryFeeLkr = deliveryMethod === "fast" ? 700 : 400;
  const promoCalc = useMemo(() => {
    if (!appliedPromo) {
      return { orderDiscountLkr: 0, deliveryDiscountLkr: 0, totalDiscountLkr: 0 };
    }
    const res = validateAndCalculatePromo(
      appliedPromo.code,
      effectiveTotalLkr,
      deliveryFeeLkr
    );
    return res.valid
      ? res
      : { orderDiscountLkr: 0, deliveryDiscountLkr: 0, totalDiscountLkr: 0 };
  }, [appliedPromo, effectiveTotalLkr, deliveryFeeLkr]);

  const finalTotalLkr = Math.max(
    0,
    effectiveTotalLkr + deliveryFeeLkr - promoCalc.totalDiscountLkr
  );

  const handleApplyPromo = () => {
    setPromoError(null);
    const res = validateAndCalculatePromo(
      promoInput,
      effectiveTotalLkr,
      deliveryFeeLkr
    );
    if (!res.valid || !res.promo) {
      setAppliedPromo(null);
      setPromoError(res.error || "Invalid promotion code.");
      return;
    }
    setAppliedPromo(res.promo);
    toast.success(`Promotion ${res.promo.code} applied!`);
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    if (effectiveItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/store/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          currency,
          deliveryMethod,
          items: effectiveItems.map((entry) => ({
            productId: entry.product.id,
            quantity: entry.quantity,
          })),
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        orderRef?: string;
        totalLkr?: number;
        error?: string;
      };

      if (!res.ok || !data.success || !data.orderRef) {
        toast.error(data.error || "Unable to submit order. Please try again.");
        return;
      }

      const hasXCardItem = effectiveItems.some((entry) =>
        isXCardProduct(entry.product)
      );
      const isBankTransfer = values.paymentMethod === "bank_transfer";
      recordCheckoutOrder({
        orderRef: data.orderRef,
        channel: hasXCardItem ? "xcard" : "store",
        mode: values.mode,
        status: "pending",
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        companyName: values.companyName,
        address: values.address,
        city: values.city,
        district: values.district,
        paymentMethod: values.paymentMethod,
        paymentStatus: isBankTransfer ? "awaiting_slip" : undefined,
        paymentExpiresAt: isBankTransfer
          ? new Date(Date.now() + 10 * 60 * 1000).toISOString()
          : undefined,
        currency,
        totalLkr: finalTotalLkr,
        notes: [
          `Delivery: ${deliveryMethod === "fast" ? "Fast (LKR 700)" : "Standard (LKR 400)"}`,
          appliedPromo
            ? `Promo: ${appliedPromo.code} (-LKR ${promoCalc.totalDiscountLkr.toLocaleString()})`
            : "",
          values.notes?.trim() || "",
        ]
          .filter(Boolean)
          .join(" · "),
        items: effectiveItems.map((entry) => ({
          productId: entry.product.id,
          sku: entry.product.sku,
          name: entry.product.name,
          unitPriceLkr: entry.product.priceLkr,
          quantity: entry.quantity,
          lineTotalLkr: entry.product.priceLkr * entry.quantity,
          options: entry.options,
        })),
      });

      if (appliedPromo) {
        incrementPromoUsage(appliedPromo.code);
      }

      if (isBankTransfer) {
        clearCart();
        toast.success("Order placed! Redirecting to bank transfer & slip upload...");
        router.push(
          `/store/checkout/bank-transfer?ref=${encodeURIComponent(data.orderRef)}`
        );
        return;
      }

      setOrderSuccess({
        orderRef: data.orderRef,
        mode: values.mode,
        paymentMethod: values.paymentMethod,
        totalLkr: data.totalLkr ?? finalTotalLkr,
        itemsSummary: effectiveItems.map((entry) => ({
          name: entry.product.name,
          sku: entry.product.sku,
          quantity: entry.quantity,
        })),
        customerName: values.fullName,
      });

      clearCart();
      toast.success(
        values.mode === "quote"
          ? "B2B Quote request submitted!"
          : "Order placed successfully!"
      );
    } catch {
      toast.error("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderSuccess) {
    const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");
    const itemsText = orderSuccess.itemsSummary
      .map((i) => `• ${i.name} (${i.sku}) × ${i.quantity}`)
      .join("\n");
    const waMessage = `Hello CreativeX Store,\nI just submitted ${
      orderSuccess.mode === "quote" ? "a B2B Quote Request" : "an Order"
    }.\nReference: ${orderSuccess.orderRef}\nName: ${
      orderSuccess.customerName
    }\nEstimated Total: ${formatStorePrice(
      orderSuccess.totalLkr,
      currency
    )}\n\nItems:\n${itemsText}`;
    const waHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
      waMessage
    )}`;

    return (
      <div className="cx-store-container py-12">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#E7E5E4] bg-white p-8 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
            <CheckCircle2 className="size-7" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#EA580C] uppercase">
            {orderSuccess.mode === "quote"
              ? "Quote Request Received"
              : "Order Confirmed"}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#141413]">
            Reference: {orderSuccess.orderRef}
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            Thank you, {orderSuccess.customerName}. Our Colombo hardware &amp;
            fulfillment team has received your{" "}
            {orderSuccess.mode === "quote" ? "proforma quote request" : "order"}.
          </p>

          <div className="mt-6 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-4 text-left text-xs">
            <p className="font-bold text-[#141413]">Items Summary</p>
            <ul className="mt-2 space-y-1.5 text-[#57534E]">
              {orderSuccess.itemsSummary.map((item) => (
                <li key={item.sku} className="flex justify-between gap-2">
                  <span>
                    {item.name} ({item.sku})
                  </span>
                  <span className="font-semibold text-[#141413]">
                    × {item.quantity}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-between border-t border-[#E7E5E4] pt-2.5 text-sm font-bold text-[#141413]">
              <span>Estimated Total</span>
              <span>{formatStorePrice(orderSuccess.totalLkr, currency)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
            >
              <WhatsAppIcon className="size-4" />
              Confirm via WhatsApp
            </a>
            <Link
              href="/store/products"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#D6D3D1] bg-white px-6 text-xs font-semibold text-[#141413] hover:border-[#141413]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cx-store-container py-8">
      <div className="mb-6">
        <nav className="mb-2 flex items-center gap-2 text-xs text-[#78716C]">
          <Link href="/store" className="hover:text-[#EA580C]">
            Store
          </Link>
          <span>/</span>
          <Link href="/store/cart" className="hover:text-[#EA580C]">
            Cart
          </Link>
          <span>/</span>
          <span className="font-medium text-[#141413]">Checkout</span>
        </nav>
        <h1 className="text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          {activeMode === "quote"
            ? "Request Formal B2B Quote"
            : "Complete Your Order"}
        </h1>
      </div>

      {hydrated && effectiveItems.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#F4F3F1] text-[#78716C]">
            <ShoppingBag className="size-6" />
          </div>
          <p className="text-base font-bold text-[#141413]">
            No items selected for checkout
          </p>
          <p className="mt-1 text-xs text-[#57534E]">
            Add hardware to your cart first before checking out or requesting a
            quote.
          </p>
          <Link
            href="/store/products"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white hover:bg-[#C2410C]"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left Form */}
          <div className="space-y-6 lg:col-span-8">
            {/* Checkout Mode Switcher */}
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
              <p className="mb-3 text-xs font-bold tracking-wider text-[#141413] uppercase">
                Order Type
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setValue("mode", "order");
                    if (activePayment === "corporate_po") {
                      setValue("paymentMethod", "bank_transfer");
                    }
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                    activeMode === "order"
                      ? "border-[#EA580C] bg-[#FFF2EB]"
                      : "border-[#E7E5E4] bg-[#FAF9F7] hover:border-[#D6D3D1]"
                  }`}
                >
                  <Truck className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                  <div>
                    <p className="text-xs font-bold text-[#141413]">
                      Direct Hardware Order
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Cash on Delivery or Bank Transfer across Sri Lanka.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setValue("mode", "quote");
                    setValue("paymentMethod", "corporate_po");
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                    activeMode === "quote"
                      ? "border-[#EA580C] bg-[#FFF2EB]"
                      : "border-[#E7E5E4] bg-[#FAF9F7] hover:border-[#D6D3D1]"
                  }`}
                >
                  <FileText className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                  <div>
                    <p className="text-xs font-bold text-[#141413]">
                      B2B / Corporate Quote
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Proforma invoice, VAT billing &amp; Purchase Order terms.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Contact & Company Details */}
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6">
              <h2 className="text-base font-bold text-[#141413]">
                Contact &amp; Delivery Details
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                    Full Name *
                  </label>
                  <input
                    {...register("fullName")}
                    placeholder="Kasun Perera"
                    className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-[11px] text-[#DC2626]">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="kasun@company.lk"
                    className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-[#DC2626]">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    {...register("phone")}
                    placeholder="+94 77 123 4567"
                    className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[11px] text-[#DC2626]">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                    Company / Organization{" "}
                    {activeMode === "quote" ? "*" : "(Optional)"}
                  </label>
                  <input
                    {...register("companyName")}
                    placeholder="Lanka Automation (Pvt) Ltd"
                    className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-[11px] text-[#DC2626]">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>

                {activeMode === "quote" && (
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                      BR / VAT Registration Number (Optional)
                    </label>
                    <input
                      {...register("taxId")}
                      placeholder="PV 00123456 / VAT-..."
                      className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                    Delivery Address *
                  </label>
                  <input
                    {...register("address")}
                    placeholder="Street address, building, floor"
                    className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-[11px] text-[#DC2626]">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                    City *
                  </label>
                  <input
                    {...register("city")}
                    placeholder="Rajagiriya"
                    className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1 text-[11px] text-[#DC2626]">
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                    District *
                  </label>
                  <select
                    {...register("district")}
                    className="h-10 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  >
                    {SRI_LANKA_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6">
              <h2 className="text-base font-bold text-[#141413]">
                Delivery Method
              </h2>
              <div className="mt-4 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E7E5E4] sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("standard")}
                  className={`flex items-start gap-3.5 p-4 text-left transition-colors sm:border-r sm:border-[#E7E5E4] ${
                    deliveryMethod === "standard"
                      ? "bg-[#FFF2EB] ring-1 ring-[#EA580C] ring-inset"
                      : "bg-[#FAF9F7] hover:bg-white"
                  }`}
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#EA580C] shadow-xs">
                    <Truck className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#141413]">
                        Standard
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#44403C]">
                      5–10 Business Days
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#78716C]">
                      (Production within 5 Business Days)
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("fast")}
                  className={`flex items-start gap-3.5 border-t border-[#E7E5E4] p-4 text-left transition-colors sm:border-t-0 ${
                    deliveryMethod === "fast"
                      ? "bg-[#FFF2EB] ring-1 ring-[#EA580C] ring-inset"
                      : "bg-[#FAF9F7] hover:bg-white"
                  }`}
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#EA580C] shadow-xs">
                    <Truck className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#141413]">
                        Fast
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#44403C]">
                      3–6 Business Days
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#78716C]">
                      (Production within 3 Business Days)
                    </p>
                  </div>
                </button>
              </div>

              <div className="mt-3 space-y-1 text-[11px] leading-relaxed text-[#78716C] italic">
                <p>
                  *Delivery times are estimates and may vary due to factors
                  beyond our control.
                </p>
                <p>
                  All delivery times are in{" "}
                  <strong className="font-semibold text-[#57534E] not-italic">
                    business days
                  </strong>{" "}
                  and exclude weekends, public holidays, and mercantile holidays
                  observed in Sri Lanka.
                </p>
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6">
              <h2 className="text-base font-bold text-[#141413]">
                Payment &amp; Settlement Method
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label
                  className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    activePayment === "bank_transfer"
                      ? "border-[#EA580C] bg-[#FFF2EB]"
                      : "border-[#E7E5E4] bg-[#FAF9F7]"
                  }`}
                >
                  <input
                    type="radio"
                    value="bank_transfer"
                    {...register("paymentMethod")}
                    className="mt-0.5 accent-[#EA580C]"
                  />
                  <div>
                    <p className="font-bold text-[#141413]">Bank Transfer</p>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Direct LKR / USD bank settlement.
                    </p>
                  </div>
                </label>

                <label
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-[#F5F5F4] p-3.5 text-xs opacity-65 select-none"
                >
                  <input
                    type="radio"
                    value="cod"
                    disabled
                    className="mt-0.5 accent-[#EA580C]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="font-bold text-[#141413]">
                        Cash on Delivery
                      </p>
                      <span className="rounded bg-[#141413]/10 px-1.5 py-0.5 text-[9.5px] font-bold tracking-wide text-[#57534E] uppercase">
                        Coming Soon
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Available for Western Province &amp; eligible items.
                    </p>
                  </div>
                </label>

                <label
                  className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    activePayment === "corporate_po"
                      ? "border-[#EA580C] bg-[#FFF2EB]"
                      : "border-[#E7E5E4] bg-[#FAF9F7]"
                  }`}
                >
                  <input
                    type="radio"
                    value="corporate_po"
                    {...register("paymentMethod")}
                    className="mt-0.5 accent-[#EA580C]"
                  />
                  <div>
                    <p className="font-bold text-[#141413]">Corporate PO</p>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Proforma invoice &amp; Purchase Order billing.
                    </p>
                  </div>
                </label>

                <label
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-[#F5F5F4] p-3.5 text-xs opacity-65 select-none"
                >
                  <input
                    type="radio"
                    value="payhere"
                    disabled
                    className="mt-1 accent-[#EA580C]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* PayHere Brand Badge */}
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#1D4ED8] px-2 py-0.5 text-[11px] font-extrabold tracking-tight text-white">
                        <span>Pay</span>
                        <span className="text-[#FACC15]">Here</span>
                      </span>
                      <span className="rounded bg-[#141413]/10 px-1.5 py-0.5 text-[9.5px] font-bold tracking-wide text-[#57534E] uppercase">
                        Coming Soon
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#57534E]">
                      Visa, Mastercard, Amex, LankaQR, Frimi &amp; Genie.
                    </p>
                  </div>
                </label>

                <label
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-[#F5F5F4] p-3.5 text-xs opacity-65 select-none sm:col-span-2"
                >
                  <input
                    type="radio"
                    value="koko"
                    disabled
                    className="mt-1 accent-[#0284C7]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <img
                        src="/store/koko-paylater.png"
                        alt="Daraz Paylater by Koko | 0% Interest"
                        className="h-7 w-auto object-contain mix-blend-multiply"
                      />
                      <span className="rounded bg-[#141413]/10 px-1.5 py-0.5 text-[9.5px] font-bold tracking-wide text-[#57534E] uppercase">
                        Coming Soon
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#57534E]">
                      Pay in 3 interest-free monthly installments of{" "}
                      <strong className="text-[#141413]">
                        {formatStorePrice(Math.ceil(finalTotalLkr / 3), currency)}
                      </strong>{" "}
                      with Koko.
                    </p>
                  </div>
                </label>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                  Installation / Delivery Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  {...register("notes")}
                  placeholder="Specify delivery window, commissioning requirements, or bulk quantities..."
                  className="w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-3 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-[92px] rounded-2xl border border-[#E7E5E4] bg-white p-6">
              <h2 className="text-base font-bold text-[#141413]">
                Order Summary
              </h2>
              <ul className="mt-4 divide-y divide-[#E7E5E4]">
                {effectiveItems.map(
                  ({ product, quantity, lineTotalLkr, options, image }) => {
                    const isNfc = product.categorySlug === "nfc-business-cards";
                    return (
                      <li
                        key={product.id}
                        className="flex items-center justify-between gap-3 py-3 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <img
                            src={image}
                            alt={product.name}
                            className={`size-10 shrink-0 rounded-lg border ${
                              isNfc
                                ? "border-[#27272A] bg-[#111214] object-cover p-0"
                                : "border-[#E7E5E4] bg-white object-contain p-1"
                            }`}
                          />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#141413]">
                          {product.name}
                        </p>
                        {options && (
                          <p className="truncate text-[11px] text-[#57534E]">
                            {options}
                          </p>
                        )}
                        <p className="text-[11px] text-[#78716C]">
                          Qty: {quantity}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-bold text-[#141413]">
                      {formatStorePrice(lineTotalLkr, currency)}
                    </span>
                  </li>
                    );
                  }
                )}
              </ul>

              {/* Promotion Code Section */}
              <div className="mt-4 border-t border-[#E7E5E4] pt-4">
                <p className="mb-2 text-xs font-bold text-[#141413]">
                  Promotion
                </p>
                {appliedPromo ? (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs">
                    <div>
                      <span className="font-mono font-bold text-emerald-800">
                        {appliedPromo.code}
                      </span>
                      <span className="ml-1.5 text-emerald-700">
                        (-{formatStorePrice(promoCalc.totalDiscountLkr, currency)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedPromo(null);
                        setPromoInput("");
                        setPromoError(null);
                      }}
                      className="text-[11px] font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value.toUpperCase());
                          if (promoError) setPromoError(null);
                        }}
                        placeholder="Enter Promotion Code"
                        aria-label="Enter Promotion Code"
                        className="h-10 min-w-0 flex-1 rounded-lg border border-[#D6D3D1] bg-[#FAF9F7] px-3 text-xs font-medium text-[#141413] uppercase placeholder:normal-case focus:border-[#EA580C] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="h-10 shrink-0 rounded-lg bg-[#0EA5E9] px-4 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#0284C7]"
                      >
                        APPLY
                      </button>
                    </div>
                    {promoError && (
                      <p className="mt-1.5 text-[11px] font-medium text-[#DC2626]">
                        {promoError}
                      </p>
                    )}
                  </>
                )}
              </div>

              <div className="mt-4 space-y-2 border-t border-[#E7E5E4] pt-4 text-xs">
                <div className="flex items-center justify-between text-[#57534E]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#141413]">
                    {formatStorePrice(effectiveTotalLkr, currency)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#57534E]">
                  <span>
                    Delivery ({deliveryMethod === "fast" ? "Fast" : "Standard"})
                  </span>
                  <span className="font-semibold text-[#141413]">
                    {formatStorePrice(deliveryFeeLkr, currency)}
                  </span>
                </div>
                {promoCalc.totalDiscountLkr > 0 && (
                  <div className="flex items-center justify-between text-[#15803D]">
                    <span>Promotion ({appliedPromo?.code})</span>
                    <span className="font-bold">
                      -{formatStorePrice(promoCalc.totalDiscountLkr, currency)}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline justify-between border-t border-[#E7E5E4] pt-3">
                  <span className="text-sm font-semibold text-[#141413]">
                    Final Total
                  </span>
                  <span className="text-xl font-bold text-[#141413]">
                    {formatStorePrice(finalTotalLkr, currency)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#EA580C] text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] disabled:opacity-60"
              >
                {submitting && <Loader2 className="size-4 animate-spin" />}
                {activeMode === "quote"
                  ? "Submit Quote Request"
                  : "Place Order"}
              </button>

              <p className="mt-3 text-center text-[11px] text-[#78716C]">
                No online card charge now. Our team confirms availability and
                final delivery before settlement.
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
