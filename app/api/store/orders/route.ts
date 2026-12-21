import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { getProductById } from "@/lib/store/catalog";
import { formatStorePrice } from "@/lib/store/currency";
import { supabaseInsert } from "@/lib/supabase";

// @ts-expect-error cloudflare:workers is provided at runtime in Cloudflare Workers builds
import { env } from "cloudflare:workers";

const orderItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
});

const orderRequestSchema = z.object({
  mode: z.enum(["order", "quote"]),
  fullName: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().min(7),
  companyName: z.string().trim().optional(),
  taxId: z.string().trim().optional(),
  address: z.string().trim().min(5),
  city: z.string().trim().min(2),
  district: z.string().trim().min(2),
  paymentMethod: z.enum(["cod", "bank_transfer", "corporate_po"]),
  deliveryMethod: z.enum(["standard", "fast"]).default("standard"),
  currency: z.enum(["LKR", "USD"]).default("LKR"),
  notes: z.string().trim().max(1000).optional(),
  items: z.array(orderItemSchema).min(1).max(50),
});

function generateOrderRef(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(
    now.getUTCMonth() + 1
  ).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `CXS-${datePart}-${randomPart}`;
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.json();
    const parsed = orderRequestSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Invalid checkout request payload.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Authoritative server-side catalog lookup and price calculation
    const resolvedItems: Array<{
      productId: string;
      sku: string;
      name: string;
      unitPriceLkr: number;
      quantity: number;
      lineTotalLkr: number;
    }> = [];

    for (const item of data.items) {
      const product = getProductById(item.productId);
      if (!product) {
        return NextResponse.json(
          { error: `Invalid product reference: ${item.productId}` },
          { status: 400 }
        );
      }
      resolvedItems.push({
        productId: product.id,
        sku: product.sku,
        name: product.name,
        unitPriceLkr: product.priceLkr,
        quantity: item.quantity,
        lineTotalLkr: product.priceLkr * item.quantity,
      });
    }

    const subtotalLkr = resolvedItems.reduce(
      (sum, item) => sum + item.lineTotalLkr,
      0
    );
    const deliveryFeeLkr = data.deliveryMethod === "fast" ? 700 : 400;
    const totalLkr = subtotalLkr + deliveryFeeLkr;
    const orderRef = generateOrderRef();

    // Non-blocking persistence attempt (Phase 3 will add dedicated store_orders table)
    try {
      await supabaseInsert("store_orders", {
        order_ref: orderRef,
        mode: data.mode,
        full_name: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        company_name: data.companyName || null,
        tax_id: data.taxId || null,
        address: data.address,
        city: data.city,
        district: data.district,
        payment_method: data.paymentMethod,
        currency: data.currency,
        total_lkr: totalLkr,
        items: resolvedItems,
        notes: data.notes || null,
      });
    } catch (dbErr) {
      console.warn(
        "[store/orders] Skipping DB persistence (table may not be migrated yet):",
        dbErr
      );
    }

    // Send email notification via Resend when configured
    let emailSent = false;
    const resendApiKey =
      process.env.RESEND_API_KEY ||
      (env as Record<string, string | undefined>)?.RESEND_API_KEY;

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const itemLines = resolvedItems
          .map(
            (i) =>
              `- ${i.name} [${i.sku}] x ${i.quantity} = ${formatStorePrice(
                i.lineTotalLkr,
                data.currency
              )}`
          )
          .join("\n");

        const { error } = await resend.emails.send({
          from: "CreativeX Store <onboarding@resend.dev>",
          to: "tkavishka101@gmail.com",
          subject: `[${orderRef}] New ${
            data.mode === "quote" ? "B2B Quote Request" : "Store Order"
          } from ${data.fullName}`,
          text: [
            `Reference: ${orderRef}`,
            `Mode: ${data.mode.toUpperCase()}`,
            `Customer: ${data.fullName}`,
            `Email: ${data.email}`,
            `Phone: ${data.phone}`,
            `Company: ${data.companyName || "N/A"}`,
            `BR/VAT: ${data.taxId || "N/A"}`,
            `Delivery: ${data.address}, ${data.city}, ${data.district}`,
            `Payment Method: ${data.paymentMethod}`,
            `Currency Viewed: ${data.currency}`,
            `Total (LKR): LKR ${totalLkr.toLocaleString("en-US")}`,
            "",
            "Items:",
            itemLines,
            "",
            `Notes: ${data.notes || "None"}`,
          ].join("\n"),
        });

        if (error) {
          console.error("[store/orders] Resend error:", error);
        } else {
          emailSent = true;
        }
      } catch (emailErr) {
        console.error("[store/orders] Resend exception:", emailErr);
      }
    } else {
      console.warn(
        "[store/orders] RESEND_API_KEY not configured; order accepted without email."
      );
    }

    return NextResponse.json(
      {
        success: true,
        orderRef,
        totalLkr,
        currency: data.currency,
        emailSent,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[store/orders] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unable to process checkout request." },
      { status: 500 }
    );
  }
}
