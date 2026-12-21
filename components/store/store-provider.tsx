"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import { getProductById } from "@/lib/store/catalog";
import type { CartItem, CurrencyCode, StoreProduct } from "@/lib/store/types";

const CART_KEY = "cx_store_cart_v1";
const WISHLIST_KEY = "cx_store_wishlist_v1";
const CURRENCY_KEY = "cx_store_currency_v1";

export interface CartDetailItem {
  product: StoreProduct;
  quantity: number;
  lineTotalLkr: number;
  options?: string;
  image: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartDetails: CartDetailItem[];
  cartCount: number;
  subtotalLkr: number;
  wishlist: string[];
  wishlistCount: number;
  currency: CurrencyCode;
  isCartOpen: boolean;
  hydrated: boolean;
  setCurrency: (currency: CurrencyCode) => void;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    productId: string,
    quantity?: number,
    openDrawer?: boolean,
    options?: string,
    image?: string
  ) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const globalForStore = globalThis as unknown as {
  __cxStoreContext?: React.Context<StoreContextValue | null>;
};

const StoreContext =
  globalForStore.__cxStoreContext ??
  (globalForStore.__cxStoreContext = createContext<StoreContextValue | null>(
    null
  ));

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [currency, setCurrencyState] = useState<CurrencyCode>("LKR");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const rawCart = localStorage.getItem(CART_KEY);
        if (rawCart) {
          const parsed = JSON.parse(rawCart);
          if (Array.isArray(parsed)) {
            setCart(
              parsed.filter(
                (item): item is CartItem =>
                  Boolean(item) &&
                  typeof item.productId === "string" &&
                  typeof item.quantity === "number" &&
                  item.quantity > 0 &&
                  Boolean(getProductById(item.productId))
              )
            );
          }
        }

        const rawWishlist = localStorage.getItem(WISHLIST_KEY);
        if (rawWishlist) {
          const parsed = JSON.parse(rawWishlist);
          if (Array.isArray(parsed)) {
            setWishlist(
              parsed.filter(
                (id): id is string =>
                  typeof id === "string" && Boolean(getProductById(id))
              )
            );
          }
        }

        const savedCurrency = localStorage.getItem(CURRENCY_KEY);
        if (savedCurrency === "LKR" || savedCurrency === "USD") {
          setCurrencyState(savedCurrency);
        }
      } catch {
        // Ignore storage errors
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist, hydrated]);

  const setCurrency = useCallback((nextCurrency: CurrencyCode) => {
    setCurrencyState(nextCurrency);
    try {
      localStorage.setItem(CURRENCY_KEY, nextCurrency);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addToCart = useCallback(
    (
      productId: string,
      quantity = 1,
      openDrawer = false,
      options?: string,
      image?: string
    ) => {
      const product = getProductById(productId);
      if (!product) return;

      const qty = Math.max(1, Math.min(99, Math.floor(quantity)));
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? {
                  ...item,
                  quantity: Math.min(99, item.quantity + qty),
                  options: options ?? item.options,
                  image: image ?? item.image,
                }
              : item
          );
        }
        return [
          ...prev,
          {
            productId,
            quantity: qty,
            ...(options ? { options } : {}),
            ...(image ? { image } : {}),
          },
        ];
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        toast.success(`Added ${product.name} to cart`);
      }
    },
    []
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.max(1, Math.min(99, Math.floor(quantity)));
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    const product = getProductById(productId);
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    if (product) {
      toast.info(`Removed ${product.name} from cart`);
    }
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    const product = getProductById(productId);
    if (!product) return;

    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        toast.info(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      toast.success(`Saved ${product.name} to wishlist`);
      return [...prev, productId];
    });
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartDetails = useMemo<CartDetailItem[]>(() => {
    return cart
      .map((item): CartDetailItem | null => {
        const product = getProductById(item.productId);
        if (!product) return null;
        const safeSavedImage =
          item.image && !item.image.endsWith(".svg") ? item.image : undefined;
        return {
          product,
          quantity: item.quantity,
          lineTotalLkr: product.priceLkr * item.quantity,
          options: item.options,
          image: safeSavedImage || product.darkVisual || product.image,
        };
      })
      .filter((entry): entry is CartDetailItem => entry !== null);
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotalLkr = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.lineTotalLkr, 0),
    [cartDetails]
  );

  const value: StoreContextValue = {
    cart,
    cartDetails,
    cartCount,
    subtotalLkr,
    wishlist,
    wishlistCount: wishlist.length,
    currency,
    isCartOpen,
    hydrated,
    setCurrency,
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
