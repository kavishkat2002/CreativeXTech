"use client";

import { useEffect, useState } from "react";
import { markClientCatalogReady } from "./catalog";

export const CATALOG_SYNC_EVENT = "cx_store_catalog_updated";
const PRODUCTS_KEY = "cx_admin_store_products_v1";
const CATEGORIES_KEY = "cx_admin_store_categories_v1";

let inflightSync: Promise<boolean> | null = null;

export function notifyCatalogUpdated(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CATALOG_SYNC_EVENT));
  }
}

/**
 * Pulls the latest admin-managed products & categories from /api/store/catalog,
 * updates localStorage, and notifies mounted Store / XCard components to re-render.
 */
export async function syncCatalogFromServer(force = false): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (inflightSync && !force) return inflightSync;

  inflightSync = (async () => {
    try {
      const res = await fetch("/api/store/catalog", { cache: "no-store" });
      if (!res.ok) return false;
      const data = (await res.json()) as {
        products?: unknown;
        categories?: unknown;
        synced?: boolean;
      };
      if (!data.synced) return false;

      let changed = false;
      if (Array.isArray(data.products) && data.products.length > 0) {
        const next = JSON.stringify(data.products);
        if (window.localStorage.getItem(PRODUCTS_KEY) !== next) {
          window.localStorage.setItem(PRODUCTS_KEY, next);
          changed = true;
        }
      }
      if (Array.isArray(data.categories) && data.categories.length > 0) {
        const next = JSON.stringify(data.categories);
        if (window.localStorage.getItem(CATEGORIES_KEY) !== next) {
          window.localStorage.setItem(CATEGORIES_KEY, next);
          changed = true;
        }
      }

      if (changed) {
        notifyCatalogUpdated();
      }
      return true;
    } catch {
      return false;
    } finally {
      inflightSync = null;
    }
  })();

  return inflightSync;
}

/**
 * React hook that triggers a re-render whenever the remote catalog finishes syncing
 * or when admin updates localStorage in another tab.
 */
export function useCatalogSync(): number {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    markClientCatalogReady();
    const bump = () => setVersion((v) => v + 1);
    bump();
    const onStorage = (e: StorageEvent) => {
      if (e.key === PRODUCTS_KEY || e.key === CATEGORIES_KEY) {
        bump();
      }
    };

    window.addEventListener(CATALOG_SYNC_EVENT, bump);
    window.addEventListener("storage", onStorage);

    // Kick off a background sync if not already fetched
    void syncCatalogFromServer();

    return () => {
      window.removeEventListener(CATALOG_SYNC_EVENT, bump);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return version;
}
