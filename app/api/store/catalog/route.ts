import { NextRequest, NextResponse } from "next/server";
import { supabaseSelect, supabaseUpsert } from "@/lib/supabase";
import type { StoreCategory, StoreProduct } from "@/lib/store/types";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
};

interface StoreCatalogRow {
  id: string;
  products: StoreProduct[] | null;
  categories: StoreCategory[] | null;
  updated_at?: string;
}

export async function GET() {
  try {
    const rows = await supabaseSelect<StoreCatalogRow>("store_catalog_state", {
      id: "eq.default",
      limit: "1",
    });

    const row = rows?.[0];
    if (!row) {
      return NextResponse.json(
        { products: null, categories: null, synced: false },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        products: Array.isArray(row.products) ? row.products : null,
        categories: Array.isArray(row.categories) ? row.categories : null,
        updatedAt: row.updated_at ?? null,
        synced: true,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.warn("[store/catalog] GET failed (table may not be created yet):", err);
    return NextResponse.json(
      { products: null, categories: null, synced: false },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      products?: StoreProduct[];
      categories?: StoreCategory[];
    };

    if (!body || (body.products === undefined && body.categories === undefined)) {
      return NextResponse.json(
        { ok: false, error: "Expected products or categories payload." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Read existing row so partial updates (only products or only categories) preserve the other field.
    let existingProducts: StoreProduct[] = [];
    let existingCategories: StoreCategory[] = [];
    try {
      const rows = await supabaseSelect<StoreCatalogRow>("store_catalog_state", {
        id: "eq.default",
        limit: "1",
      });
      if (rows?.[0]) {
        if (Array.isArray(rows[0].products)) existingProducts = rows[0].products;
        if (Array.isArray(rows[0].categories)) existingCategories = rows[0].categories;
      }
    } catch {
      // ignore read failure before upsert
    }

    const payload = {
      id: "default",
      products: Array.isArray(body.products) ? body.products : existingProducts,
      categories: Array.isArray(body.categories) ? body.categories : existingCategories,
      updated_at: new Date().toISOString(),
    };

    const err = await supabaseUpsert("store_catalog_state", payload, "id");
    if (err) {
      return NextResponse.json(
        { ok: false, error: err },
        { status: 500, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, updatedAt: payload.updated_at },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save catalog." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
