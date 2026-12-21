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
  paymentMethod: z.enum(["cod", "bank_transfer", "corporate_po", "payhere", "koko"]),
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

    // Send email notifications via Resend when configured (Admin + Customer Confirmation)
    let emailSent = false;
    let customerEmailSent = false;
    const resendApiKey =
      process.env.RESEND_API_KEY ||
      (env as Record<string, string | undefined>)?.RESEND_API_KEY;
    const resendFrom =
      process.env.RESEND_FROM_EMAIL ||
      (env as Record<string, string | undefined>)?.RESEND_FROM_EMAIL ||
      "CreativeX Store <onboarding@resend.dev>";

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const deliveryLabel =
          data.deliveryMethod === "fast"
            ? "Fast Delivery (3–6 Business Days)"
            : "Standard Delivery (5–10 Business Days)";

        const itemLines = resolvedItems
          .map(
            (i) =>
              `- ${i.name} [${i.sku}] x ${i.quantity} = ${formatStorePrice(
                i.lineTotalLkr,
                data.currency
              )}`
          )
          .join("\n");

        const itemRowsHtml = resolvedItems
          .map(
            (i) => `
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #ececec;font-size:13px;color:#141413;">
                  <strong>${i.name}</strong><br/>
                  <span style="font-size:11px;color:#78716C;">SKU: ${i.sku} &middot; Qty: ${i.quantity}</span>
                </td>
                <td style="padding:10px 0;border-bottom:1px solid #ececec;text-align:right;font-size:13px;font-weight:700;color:#141413;">
                  ${formatStorePrice(i.lineTotalLkr, data.currency)}
                </td>
              </tr>`
          )
          .join("");

        // 1. Admin Notification Email
        const { error: adminError } = await resend.emails.send({
          from: resendFrom,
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
            `Delivery Address: ${data.address}, ${data.city}, ${data.district}`,
            `Delivery Method: ${deliveryLabel} (LKR ${deliveryFeeLkr})`,
            `Payment Method: ${data.paymentMethod}`,
            `Currency Viewed: ${data.currency}`,
            `Subtotal (LKR): LKR ${subtotalLkr.toLocaleString("en-US")}`,
            `Delivery Fee (LKR): LKR ${deliveryFeeLkr.toLocaleString("en-US")}`,
            `Final Total (LKR): LKR ${totalLkr.toLocaleString("en-US")}`,
            "",
            "Items:",
            itemLines,
            "",
            `Notes: ${data.notes || "None"}`,
          ].join("\n"),
        });

        if (adminError) {
          console.error("[store/orders] Admin Resend error:", adminError);
        } else {
          emailSent = true;
        }

        // 2. Automatic Customer Order Confirmation Email
        const bankTransferBlockHtml =
          data.paymentMethod === "bank_transfer"
            ? `
              <div style="margin-top:20px;padding:16px;border-radius:10px;background:#FFF7ED;border:1px solid #FED7AA;">
                <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#9A3412;">
                  Bank Transfer Instructions (Complete within 10 minutes)
                </p>
                <p style="margin:0;font-size:12px;line-height:1.6;color:#44403C;">
                  <strong>Bank:</strong> Commercial Bank of Ceylon PLC<br/>
                  <strong>Account Name:</strong> CreativeX Technology (Pvt) Ltd<br/>
                  <strong>Account Number:</strong> 1000 8492 3104<br/>
                  <strong>Branch:</strong> Rajagiriya Branch, Colombo<br/>
                  <strong>Reference:</strong> ${orderRef}
                </p>
                <p style="margin:10px 0 0;font-size:12px;color:#57534E;">
                  Please upload your bank/QR transfer slip on the payment confirmation page so our team can verify and process your order immediately.
                </p>
              </div>`
            : "";

        const customerHtml = `
          <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#FAF9F7;color:#141413;">
            <div style="background:#ffffff;border:1px solid #E7E5E4;border-radius:14px;padding:28px;">
              <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.14em;color:#EA580C;text-transform:uppercase;">
                CreativeX Store &amp; XCard
              </p>
              <h1 style="margin:8px 0 6px;font-size:22px;font-weight:800;color:#141413;">
                ${
                  data.mode === "quote"
                    ? "We received your Quote Request"
                    : "Thank you — Your Order is Placed!"
                }
              </h1>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#57534E;">
                Hi ${data.fullName}, we have received your ${
                  data.mode === "quote" ? "quote request" : "order"
                } under reference <strong style="color:#141413;">${orderRef}</strong>.
              </p>

              <table style="width:100%;border-collapse:collapse;margin-top:20px;">
                <tbody>
                  ${itemRowsHtml}
                  <tr>
                    <td style="padding:10px 0 4px;font-size:12px;color:#57534E;">Subtotal</td>
                    <td style="padding:10px 0 4px;text-align:right;font-size:12px;font-weight:600;color:#141413;">
                      ${formatStorePrice(subtotalLkr, data.currency)}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:4px 0 10px;font-size:12px;color:#57534E;">${deliveryLabel}</td>
                    <td style="padding:4px 0 10px;text-align:right;font-size:12px;font-weight:600;color:#141413;">
                      ${formatStorePrice(deliveryFeeLkr, data.currency)}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0 0;border-top:1px solid #E7E5E4;font-size:14px;font-weight:700;color:#141413;">Final Total</td>
                    <td style="padding:12px 0 0;border-top:1px solid #E7E5E4;text-align:right;font-size:16px;font-weight:800;color:#EA580C;">
                      ${formatStorePrice(totalLkr, data.currency)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div style="margin-top:18px;padding:14px;border-radius:10px;background:#FAF9F7;font-size:12px;line-height:1.6;color:#57534E;">
                <strong>Payment Method:</strong> ${data.paymentMethod.replace("_", " ").toUpperCase()}<br/>
                <strong>Delivery Address:</strong> ${data.address}, ${data.city}, ${data.district}
              </div>

              ${bankTransferBlockHtml}

              <p style="margin:22px 0 0;font-size:12px;color:#78716C;line-height:1.6;">
                Need assistance? Reply to this email or WhatsApp us at <strong>+94 762 345 336</strong>.<br/>
                CreativeX Technology (Pvt) Ltd &middot; 166/B Perera Mawatha, Rajagiriya, Colombo, Sri Lanka
              </p>
            </div>
          </div>`;

        const { error: customerError } = await resend.emails.send({
          from: resendFrom,
          to: data.email.toLowerCase(),
          replyTo: "info@creativexlab.online",
          subject: `Order Confirmation [${orderRef}] — CreativeX Store`,
          html: customerHtml,
          text: [
            `Hi ${data.fullName},`,
            "",
            `Thank you! Your ${
              data.mode === "quote" ? "quote request" : "order"
            } has been placed with CreativeX Store.`,
            `Order Reference: ${orderRef}`,
            `Payment Method: ${data.paymentMethod.replace("_", " ").toUpperCase()}`,
            `Delivery: ${deliveryLabel} (${formatStorePrice(deliveryFeeLkr, data.currency)})`,
            `Final Total: ${formatStorePrice(totalLkr, data.currency)}`,
            "",
            "Items:",
            itemLines,
            "",
            data.paymentMethod === "bank_transfer"
              ? "Bank Transfer Details:\nBank: Commercial Bank of Ceylon PLC\nAccount Name: CreativeX Technology (Pvt) Ltd\nAccount Number: 1000 8492 3104\nBranch: Rajagiriya Branch, Colombo\nReference: " +
                orderRef
              : "Our team will confirm your order and delivery schedule shortly.",
            "",
            "Support: info@creativexlab.online | WhatsApp: +94 762 345 336",
          ].join("\n"),
        });

        if (customerError) {
          console.error("[store/orders] Customer Resend error:", customerError);
        } else {
          customerEmailSent = true;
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
        customerEmailSent,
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
