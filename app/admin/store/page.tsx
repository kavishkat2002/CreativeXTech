"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  ImagePlus,
  Layers,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import {
  createEmptyCategory,
  createEmptyProduct,
  isXCardProduct,
  loadAdminCategories,
  loadAdminOrders,
  loadAdminProducts,
  loadAdminPromos,
  resetAdminCategories,
  resetAdminProducts,
  saveAdminCategories,
  saveAdminOrders,
  saveAdminProducts,
  saveAdminPromos,
  type OrderChannel,
  type OrderStatus,
  type PromoCode,
  type PromoType,
  type StoreOrder,
} from "@/lib/store/admin-store";
import { STORE_CATEGORIES } from "@/lib/store/catalog";
import { syncCatalogFromServer } from "@/lib/store/use-catalog-sync";
import { formatStorePrice } from "@/lib/store/currency";
import type {
  FeaturedFilterGroup,
  ProductBadge,
  StockStatus,
  StoreCategory,
  StoreProduct,
} from "@/lib/store/types";

const ORDER_STATUS_OPTIONS: Array<{
  value: OrderStatus;
  label: string;
  bg: string;
  color: string;
}> = [
  { value: "pending", label: "Pending", bg: "#FEF3C7", color: "#92400E" },
  { value: "confirmed", label: "Confirmed", bg: "#DBEAFE", color: "#1E40AF" },
  { value: "processing", label: "Processing", bg: "#EDE9FE", color: "#5B21B6" },
  { value: "shipped", label: "Shipped", bg: "#FFEDD5", color: "#9A3412" },
  { value: "delivered", label: "Delivered", bg: "#DCFCE7", color: "#166534" },
  { value: "cancelled", label: "Cancelled", bg: "#FEE2E2", color: "#991B1B" },
];

export default function AdminStorePage() {
  const [activeTab, setActiveTab] = useState<
    "orders" | "products" | "categories" | "promos"
  >("orders");
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [categories, setCategories] = useState<StoreCategory[]>([]);
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [editingCategory, setEditingCategory] = useState<StoreCategory | null>(
    null
  );
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [editingPromo, setEditingPromo] = useState<PromoCode | null>(null);
  const [isNewPromo, setIsNewPromo] = useState(false);
  const [channelFilter, setChannelFilter] = useState<"all" | OrderChannel>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState<StoreProduct | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<StoreOrder | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const localProducts = loadAdminProducts();
    const localCategories = loadAdminCategories();
    setOrders(loadAdminOrders());
    setProducts(localProducts);
    setCategories(localCategories);
    setPromos(loadAdminPromos());

    void syncCatalogFromServer(true).then((synced) => {
      if (synced) {
        setProducts(loadAdminProducts());
        setCategories(loadAdminCategories());
      } else {
        // Table was just created and is empty — push existing local admin state to Supabase
        saveAdminProducts(localProducts);
        saveAdminCategories(localCategories);
      }
    });
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 3000);
  };

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((ord) => {
      if (channelFilter !== "all" && ord.channel !== channelFilter) return false;
      if (statusFilter !== "all" && ord.status !== statusFilter) return false;
      if (!q) return true;
      return (
        ord.orderRef.toLowerCase().includes(q) ||
        ord.fullName.toLowerCase().includes(q) ||
        ord.email.toLowerCase().includes(q) ||
        ord.phone.toLowerCase().includes(q) ||
        (ord.companyName || "").toLowerCase().includes(q)
      );
    });
  }, [orders, channelFilter, statusFilter, searchQuery]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((prod) => {
      const prodChannel: OrderChannel = isXCardProduct(prod) ? "xcard" : "store";
      if (channelFilter !== "all" && prodChannel !== channelFilter) return false;
      if (!q) return true;
      return (
        prod.name.toLowerCase().includes(q) ||
        prod.sku.toLowerCase().includes(q) ||
        prod.categorySlug.toLowerCase().includes(q) ||
        prod.brand.toLowerCase().includes(q)
      );
    });
  }, [products, channelFilter, searchQuery]);

  // KPI Metrics
  const kpis = useMemo(() => {
    const pendingCount = orders.filter((o) => o.status === "pending").length;
    const revenueLkr = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + (o.totalLkr || 0), 0);
    const xcardCount = products.filter((p) => isXCardProduct(p)).length;
    const storeCount = products.length - xcardCount;
    return { pendingCount, revenueLkr, xcardCount, storeCount };
  }, [orders, products]);

  // Order Actions
  const handleStatusChange = (orderId: string, nextStatus: OrderStatus) => {
    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, status: nextStatus } : o
    );
    setOrders(updated);
    saveAdminOrders(updated);
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: nextStatus });
    }
    showToast(`Order status updated to ${nextStatus}`);
  };

  const handleDeleteOrder = (orderId: string) => {
    if (!window.confirm("Delete this order record from the admin panel?")) return;
    const updated = orders.filter((o) => o.id !== orderId);
    setOrders(updated);
    saveAdminOrders(updated);
    if (selectedOrder?.id === orderId) setSelectedOrder(null);
    showToast("Order deleted");
  };

  // Product Actions
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    let updated: StoreProduct[];
    if (isNewProduct) {
      updated = [editingProduct, ...products];
    } else {
      updated = products.map((p) =>
        p.id === editingProduct.id ? editingProduct : p
      );
    }
    setProducts(updated);
    saveAdminProducts(updated);
    setEditingProduct(null);
    setIsNewProduct(false);
    showToast(isNewProduct ? "New product added" : "Product updated");
  };

  const handleDeleteProduct = (productId: string) => {
    if (!window.confirm("Remove this product from the catalog?")) return;
    const updated = products.filter((p) => p.id !== productId);
    setProducts(updated);
    saveAdminProducts(updated);
    showToast("Product removed");
  };

  const handleToggleProductHidden = (productId: string) => {
    const target = products.find((p) => p.id === productId);
    const nextHidden = !target?.hidden;
    const updated = products.map((p) =>
      p.id === productId ? { ...p, hidden: nextHidden } : p
    );
    setProducts(updated);
    saveAdminProducts(updated);
    showToast(
      nextHidden
        ? "Product hidden from Store & XCard"
        : "Product visible on Store & XCard"
    );
  };

  const handleResetCatalog = () => {
    if (!window.confirm("Reset all product edits back to the default catalog?")) return;
    const defaults = resetAdminProducts();
    setProducts(defaults);
    showToast("Catalog reset to defaults");
  };

  // Category Actions
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    const cleanSlug = editingCategory.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-");
    const normalized: StoreCategory = { ...editingCategory, slug: cleanSlug };
    const updated = isNewCategory
      ? [normalized, ...categories]
      : categories.map((c) => (c.slug === normalized.slug ? normalized : c));
    setCategories(updated);
    saveAdminCategories(updated);
    setEditingCategory(null);
    setIsNewCategory(false);
    showToast(isNewCategory ? "Category added" : "Category updated");
  };

  const handleToggleCategoryHidden = (slug: string) => {
    const target = categories.find((c) => c.slug === slug);
    const nextHidden = !target?.hidden;
    const updated = categories.map((c) =>
      c.slug === slug ? { ...c, hidden: nextHidden } : c
    );
    setCategories(updated);
    saveAdminCategories(updated);
    showToast(nextHidden ? "Category hidden from Store" : "Category visible on Store");
  };

  const handleDeleteCategory = (slug: string) => {
    if (!window.confirm("Delete this category from the Store?")) return;
    const updated = categories.filter((c) => c.slug !== slug);
    setCategories(updated);
    saveAdminCategories(updated);
    showToast("Category deleted");
  };

  const handleResetCategories = () => {
    if (!window.confirm("Reset categories back to default?")) return;
    const defaults = resetAdminCategories();
    setCategories(defaults);
    showToast("Categories reset to defaults");
  };

  // Promo Actions
  const handleSavePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPromo) return;
    const normalized: PromoCode = {
      ...editingPromo,
      code: editingPromo.code.trim().toUpperCase(),
    };
    const updated = isNewPromo
      ? [normalized, ...promos]
      : promos.map((p) => (p.id === normalized.id ? normalized : p));
    setPromos(updated);
    saveAdminPromos(updated);
    setEditingPromo(null);
    setIsNewPromo(false);
    showToast(isNewPromo ? "Promotion code created" : "Promotion code updated");
  };

  const handleTogglePromoActive = (promoId: string) => {
    const updated = promos.map((p) =>
      p.id === promoId ? { ...p, active: !p.active } : p
    );
    setPromos(updated);
    saveAdminPromos(updated);
  };

  const handleDeletePromo = (promoId: string) => {
    if (!window.confirm("Delete this promotion code?")) return;
    const updated = promos.filter((p) => p.id !== promoId);
    setPromos(updated);
    saveAdminPromos(updated);
    showToast("Promotion code deleted");
  };

  // Product Media Helpers (up to 5 images + 1 short video)
  const getEditingImages = (prod: StoreProduct): string[] => {
    const combined = [prod.image, ...(prod.gallery || [])].filter(Boolean);
    return Array.from(new Set(combined)).slice(0, 5);
  };

  const setEditingImages = (images: string[]) => {
    if (!editingProduct) return;
    const clean = images.filter(Boolean).slice(0, 5);
    setEditingProduct({
      ...editingProduct,
      image: clean[0] || "",
      gallery: clean.slice(1),
    });
  };

  const handleProductImagesUpload = (files: FileList | null) => {
    if (!files || !editingProduct) return;
    const current = getEditingImages(editingProduct);
    const remainingSlots = 5 - current.length;
    if (remainingSlots <= 0) {
      showToast("Maximum 5 images allowed per product");
      return;
    }
    const selected = Array.from(files).slice(0, remainingSlots);
    Promise.all(
      selected.map(
        (file) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ""));
            reader.onerror = () => reject(new Error("Failed to read image"));
            reader.readAsDataURL(file);
          })
      )
    )
      .then((dataUrls) => {
        setEditingImages([...current, ...dataUrls]);
        showToast(`Added ${dataUrls.length} image(s)`);
      })
      .catch(() => showToast("Failed to upload one or more images"));
  };

  const handleProductVideoUpload = (file: File | null) => {
    if (!file || !editingProduct) return;
    if (file.size > 25 * 1024 * 1024) {
      showToast("Short video must be under 25 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setEditingProduct({
        ...editingProduct,
        videoUrl: String(reader.result || ""),
      });
      showToast("Short product video attached");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ maxWidth: "1240px" }}>
      {/* Toast Notification */}
      {toastMsg && (
        <div
          style={{
            position: "fixed",
            right: "24px",
            bottom: "24px",
            zIndex: 60,
            background: "#111",
            color: "#fff",
            padding: "12px 18px",
            borderRadius: "10px",
            fontSize: "13px",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
          }}
        >
          <CheckCircle2 size={16} color="#22C55E" />
          {toastMsg}
        </div>
      )}

      {/* Header */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          marginBottom: "28px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: 700,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            CreativeStore &amp; XCard Management
          </h1>
          <p style={{ color: "#666", margin: "6px 0 0", fontSize: "14px" }}>
            Unified order processing, pricing, stock updates, and catalog control
            for CreativeX Store and XCard NFC products.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <a
            href="/store"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "9px 14px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              background: "#fff",
              color: "#111",
              fontSize: "13px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            View Store <ExternalLink size={14} />
          </a>
          <a
            href="/xcard"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "9px 14px",
              borderRadius: "8px",
              border: "1px solid #111",
              background: "#111",
              color: "#fff",
              fontSize: "13px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            View XCard <ExternalLink size={14} />
          </a>
          {activeTab === "categories" && (
            <>
              <button
                type="button"
                onClick={() => {
                  setIsNewCategory(true);
                  setEditingCategory(createEmptyCategory());
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#EA580C",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Plus size={15} />
                Add Category
              </button>
              <button
                type="button"
                onClick={handleResetCategories}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "#fff",
                  color: "#555",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <RefreshCw size={14} />
                Reset
              </button>
            </>
          )}

          {activeTab === "promos" && (
            <button
              type="button"
              onClick={() => {
                setIsNewPromo(true);
                setEditingPromo({
                  id: `promo-${Date.now()}`,
                  code: "",
                  type: "percentage",
                  value: 10,
                  minOrderLkr: 0,
                  maxUses: 100,
                  usedCount: 0,
                  startsAt: new Date().toISOString().slice(0, 10),
                  expiresAt: new Date(Date.now() + 30 * 86400000)
                    .toISOString()
                    .slice(0, 10),
                  active: true,
                });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                background: "#EA580C",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Plus size={15} />
              Add Promo Code
            </button>
          )}
        </div>
      </div>

      {/* KPI Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            padding: "18px",
          }}
        >
          <span style={{ fontSize: "12px", color: "#666", fontWeight: 600 }}>
            Total Orders &amp; Quotes
          </span>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px" }}>
            {orders.length}
          </div>
          <span style={{ fontSize: "12px", color: "#EA580C", fontWeight: 600 }}>
            {kpis.pendingCount} pending review
          </span>
        </div>
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            padding: "18px",
          }}
        >
          <span style={{ fontSize: "12px", color: "#666", fontWeight: 600 }}>
            Pipeline Value (LKR)
          </span>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px" }}>
            {formatStorePrice(kpis.revenueLkr, "LKR")}
          </div>
          <span style={{ fontSize: "12px", color: "#15803D", fontWeight: 600 }}>
            Active orders &amp; B2B quotes
          </span>
        </div>
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            padding: "18px",
          }}
        >
          <span style={{ fontSize: "12px", color: "#666", fontWeight: 600 }}>
            CreativeStore Products
          </span>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px" }}>
            {kpis.storeCount}
          </div>
          <span style={{ fontSize: "12px", color: "#666" }}>
            Hardware, IoT, Robotics &amp; Software
          </span>
        </div>
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            padding: "18px",
          }}
        >
          <span style={{ fontSize: "12px", color: "#666", fontWeight: 600 }}>
            XCard NFC Products
          </span>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px" }}>
            {kpis.xcardCount}
          </div>
          <span style={{ fontSize: "12px", color: "#666" }}>
            Smart Cards, Stands &amp; Team Packs
          </span>
          {activeTab === "categories" && (
            <>
              <button
                type="button"
                onClick={() => {
                  setIsNewCategory(true);
                  setEditingCategory(createEmptyCategory());
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#EA580C",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Plus size={15} />
                Add Category
              </button>
              <button
                type="button"
                onClick={handleResetCategories}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "#fff",
                  color: "#555",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <RefreshCw size={14} />
                Reset
              </button>
            </>
          )}

          {activeTab === "promos" && (
            <button
              type="button"
              onClick={() => {
                setIsNewPromo(true);
                setEditingPromo({
                  id: `promo-${Date.now()}`,
                  code: "",
                  type: "percentage",
                  value: 10,
                  minOrderLkr: 0,
                  maxUses: 100,
                  usedCount: 0,
                  startsAt: new Date().toISOString().slice(0, 10),
                  expiresAt: new Date(Date.now() + 30 * 86400000)
                    .toISOString()
                    .slice(0, 10),
                  active: true,
                });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                background: "#EA580C",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Plus size={15} />
              Add Promo Code
            </button>
          )}
        </div>
      </div>

      {/* Main Tabs + Toolbar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "18px",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            background: "#ececec",
            padding: "4px",
            borderRadius: "10px",
            gap: "4px",
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 16px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              background: activeTab === "orders" ? "#fff" : "transparent",
              color: activeTab === "orders" ? "#111" : "#555",
              boxShadow:
                activeTab === "orders" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
            }}
          >
            <ShoppingBag size={16} />
            Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("products")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 16px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              background: activeTab === "products" ? "#fff" : "transparent",
              color: activeTab === "products" ? "#111" : "#555",
              boxShadow:
                activeTab === "products" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
            }}
          >
            <Package size={16} />
            Products ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("categories")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 16px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              background: activeTab === "categories" ? "#fff" : "transparent",
              color: activeTab === "categories" ? "#111" : "#555",
              boxShadow:
                activeTab === "categories" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
            }}
          >
            <Layers size={16} />
            Categories ({categories.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("promos")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 16px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              background: activeTab === "promos" ? "#fff" : "transparent",
              color: activeTab === "promos" ? "#111" : "#555",
              boxShadow:
                activeTab === "promos" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
            }}
          >
            <Tag size={16} />
            Promotions ({promos.length})
          </button>
        </div>

        {/* Search & Channel Filters */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <Search
              size={15}
              style={{
                position: "absolute",
                left: "11px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#888",
              }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === "orders"
                  ? "Search order ref, name, phone..."
                  : "Search product name, SKU..."
              }
              style={{
                padding: "8px 12px 8px 34px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                background: "#fff",
                fontSize: "13px",
                minWidth: "220px",
              }}
            />
          </div>

          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value as "all" | OrderChannel)}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              background: "#fff",
              fontSize: "13px",
            }}
          >
            <option value="all">All Channels</option>
            <option value="store">CreativeStore</option>
            <option value="xcard">XCard NFC</option>
          </select>

          {activeTab === "orders" && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | OrderStatus)}
              style={{
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                background: "#fff",
                fontSize: "13px",
              }}
            >
              <option value="all">All Statuses</option>
              {ORDER_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}

          {activeTab === "products" && (
            <>
              <button
                type="button"
                onClick={() => {
                  setIsNewProduct(true);
                  setEditingProduct(
                    createEmptyProduct(channelFilter === "xcard" ? "xcard" : "store")
                  );
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#EA580C",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Plus size={15} />
                Add Product
              </button>
              <button
                type="button"
                onClick={handleResetCatalog}
                title="Reset catalog to defaults"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "#fff",
                  color: "#555",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <RefreshCw size={14} />
                Reset
              </button>
            </>
          )}
          {activeTab === "categories" && (
            <>
              <button
                type="button"
                onClick={() => {
                  setIsNewCategory(true);
                  setEditingCategory(createEmptyCategory());
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#EA580C",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Plus size={15} />
                Add Category
              </button>
              <button
                type="button"
                onClick={handleResetCategories}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "#fff",
                  color: "#555",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <RefreshCw size={14} />
                Reset
              </button>
            </>
          )}

          {activeTab === "promos" && (
            <button
              type="button"
              onClick={() => {
                setIsNewPromo(true);
                setEditingPromo({
                  id: `promo-${Date.now()}`,
                  code: "",
                  type: "percentage",
                  value: 10,
                  minOrderLkr: 0,
                  maxUses: 100,
                  usedCount: 0,
                  startsAt: new Date().toISOString().slice(0, 10),
                  expiresAt: new Date(Date.now() + 30 * 86400000)
                    .toISOString()
                    .slice(0, 10),
                  active: true,
                });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                background: "#EA580C",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Plus size={15} />
              Add Promo Code
            </button>
          )}
        </div>
      </div>

      {/* ORDERS TABLE */}
      {activeTab === "orders" && (
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            overflowX: "auto",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr
                style={{
                  borderBottom: "1px solid #eaeaea",
                  background: "#fafafa",
                  textAlign: "left",
                  color: "#555",
                }}
              >
                <th style={{ padding: "12px 16px" }}>Order Ref</th>
                <th style={{ padding: "12px 16px" }}>Channel</th>
                <th style={{ padding: "12px 16px" }}>Customer</th>
                <th style={{ padding: "12px 16px" }}>Items</th>
                <th style={{ padding: "12px 16px" }}>Total</th>
                <th style={{ padding: "12px 16px" }}>Status</th>
                <th style={{ padding: "12px 16px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{ padding: "36px", textAlign: "center", color: "#888" }}
                  >
                    No orders match your current filter.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => {
                  const statusMeta =
                    ORDER_STATUS_OPTIONS.find((s) => s.value === ord.status) ||
                    ORDER_STATUS_OPTIONS[0];
                  return (
                    <tr
                      key={ord.id}
                      style={{ borderBottom: "1px solid #f0f0f0" }}
                    >
                      <td style={{ padding: "14px 16px", fontWeight: 700 }}>
                        <div>{ord.orderRef}</div>
                        <div style={{ fontSize: "11px", color: "#888", fontWeight: 400 }}>
                          {new Date(ord.createdAt).toLocaleDateString()} &middot;{" "}
                          {ord.mode.toUpperCase()}
                        </div>
                        {ord.paymentSlipUrl && (
                          <span
                            style={{
                              display: "inline-block",
                              marginTop: "4px",
                              padding: "2px 7px",
                              borderRadius: "999px",
                              fontSize: "10px",
                              fontWeight: 700,
                              background: "#DCFCE7",
                              color: "#166534",
                            }}
                          >
                            Slip Uploaded
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "3px 9px",
                            borderRadius: "999px",
                            fontSize: "11px",
                            fontWeight: 700,
                            background:
                              ord.channel === "xcard" ? "#111" : "#FFF1E6",
                            color:
                              ord.channel === "xcard" ? "#fff" : "#EA580C",
                          }}
                        >
                          {ord.channel === "xcard" ? "XCard" : "Store"}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ fontWeight: 600 }}>{ord.fullName}</div>
                        <div style={{ fontSize: "12px", color: "#666" }}>
                          {ord.phone}
                        </div>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        {ord.items.length} item(s)
                        <div
                          style={{
                            fontSize: "11px",
                            color: "#666",
                            maxWidth: "220px",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                        </div>
                      </td>
                      <td style={{ padding: "14px 16px", fontWeight: 700 }}>
                        {formatStorePrice(ord.totalLkr, ord.currency)}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <select
                          value={ord.status}
                          onChange={(e) =>
                            handleStatusChange(ord.id, e.target.value as OrderStatus)
                          }
                          style={{
                            padding: "5px 10px",
                            borderRadius: "999px",
                            border: "none",
                            fontSize: "12px",
                            fontWeight: 600,
                            background: statusMeta.bg,
                            color: statusMeta.color,
                            cursor: "pointer",
                          }}
                        >
                          {ORDER_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td
                        style={{
                          padding: "14px 16px",
                          textAlign: "right",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(ord)}
                          style={{
                            padding: "6px 10px",
                            borderRadius: "6px",
                            border: "1px solid #ddd",
                            background: "#fff",
                            fontSize: "12px",
                            fontWeight: 600,
                            cursor: "pointer",
                            marginRight: "6px",
                          }}
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteOrder(ord.id)}
                          aria-label="Delete order"
                          style={{
                            padding: "6px 8px",
                            borderRadius: "6px",
                            border: "1px solid #fee2e2",
                            background: "#fff",
                            color: "#dc2626",
                            cursor: "pointer",
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* PRODUCTS TABLE */}
      {activeTab === "products" && (
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            overflowX: "auto",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr
                style={{
                  borderBottom: "1px solid #eaeaea",
                  background: "#fafafa",
                  textAlign: "left",
                  color: "#555",
                }}
              >
                <th style={{ padding: "12px 16px" }}>Product</th>
                <th style={{ padding: "12px 16px" }}>Channel</th>
                <th style={{ padding: "12px 16px" }}>SKU</th>
                <th style={{ padding: "12px 16px" }}>Price (LKR)</th>
                <th style={{ padding: "12px 16px" }}>Stock</th>
                <th style={{ padding: "12px 16px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((prod) => {
                const isXCard = isXCardProduct(prod);
                return (
                  <tr
                    key={prod.id}
                    style={{
                      borderBottom: "1px solid #f0f0f0",
                      opacity: prod.hidden ? 0.55 : 1,
                      background: prod.hidden ? "#fafafa" : "#fff",
                    }}
                  >
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <img
                          src={prod.image}
                          alt={prod.name}
                          style={{
                            width: "42px",
                            height: "42px",
                            borderRadius: "8px",
                            objectFit: "cover",
                            border: "1px solid #eee",
                            background: "#f9f9f9",
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: 600 }}>{prod.name}</div>
                          <div style={{ fontSize: "11px", color: "#888" }}>
                            {prod.brand} &middot; {prod.categorySlug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "3px 9px",
                          borderRadius: "999px",
                          fontSize: "11px",
                          fontWeight: 700,
                          background: isXCard ? "#111" : "#FFF1E6",
                          color: isXCard ? "#fff" : "#EA580C",
                        }}
                      >
                        {isXCard ? "XCard" : "Store"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px", color: "#555", fontFamily: "monospace" }}>
                      {prod.sku}
                    </td>
                    <td style={{ padding: "12px 16px", fontWeight: 700 }}>
                      <div>{formatStorePrice(prod.priceLkr, "LKR")}</div>
                      {prod.compareAtPriceLkr &&
                        prod.compareAtPriceLkr > prod.priceLkr && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              marginTop: "2px",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "11px",
                                color: "#999",
                                textDecoration: "line-through",
                                fontWeight: 500,
                              }}
                            >
                              {formatStorePrice(prod.compareAtPriceLkr, "LKR")}
                            </span>
                            <span
                              style={{
                                fontSize: "10px",
                                fontWeight: 700,
                                padding: "1px 5px",
                                borderRadius: "4px",
                                background: "#FEE2E2",
                                color: "#DC2626",
                              }}
                            >
                              -
                              {Math.round(
                                ((prod.compareAtPriceLkr - prod.priceLkr) /
                                  prod.compareAtPriceLkr) *
                                  100
                              )}
                              %
                            </span>
                          </div>
                        )}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          padding: "3px 8px",
                          borderRadius: "6px",
                          fontSize: "11px",
                          fontWeight: 600,
                          background:
                            prod.stockStatus === "in_stock"
                              ? "#DCFCE7"
                              : prod.stockStatus === "low_stock"
                                ? "#FEF3C7"
                                : "#E0E7FF",
                          color:
                            prod.stockStatus === "in_stock"
                              ? "#166534"
                              : prod.stockStatus === "low_stock"
                                ? "#92400E"
                                : "#3730A3",
                        }}
                      >
                        {prod.stockStatus.replace("_", " ")}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "12px 16px",
                        textAlign: "right",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleProductHidden(prod.id)}
                        title={prod.hidden ? "Show product on Store & XCard" : "Hide product from Store & XCard"}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          padding: "6px 10px",
                          borderRadius: "6px",
                          border: prod.hidden ? "1px solid #EA580C" : "1px solid #ddd",
                          background: prod.hidden ? "#FFF7ED" : "#fff",
                          color: prod.hidden ? "#EA580C" : "#555",
                          fontSize: "12px",
                          fontWeight: 600,
                          cursor: "pointer",
                          marginRight: "6px",
                        }}
                      >
                        {prod.hidden ? <Eye size={13} /> : <EyeOff size={13} />}
                        {prod.hidden ? "Unhide" : "Hide"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsNewProduct(false);
                          setEditingProduct({ ...prod });
                        }}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          padding: "6px 10px",
                          borderRadius: "6px",
                          border: "1px solid #ddd",
                          background: "#fff",
                          fontSize: "12px",
                          fontWeight: 600,
                          cursor: "pointer",
                          marginRight: "6px",
                        }}
                      >
                        <Edit3 size={13} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(prod.id)}
                        aria-label="Delete product"
                        style={{
                          padding: "6px 8px",
                          borderRadius: "6px",
                          border: "1px solid #fee2e2",
                          background: "#fff",
                          color: "#dc2626",
                          cursor: "pointer",
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* CATEGORIES TABLE */}
      {activeTab === "categories" && (
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            overflowX: "auto",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr
                style={{
                  borderBottom: "1px solid #eaeaea",
                  background: "#fafafa",
                  textAlign: "left",
                  color: "#555",
                }}
              >
                <th style={{ padding: "12px 16px" }}>Category</th>
                <th style={{ padding: "12px 16px" }}>Slug</th>
                <th style={{ padding: "12px 16px" }}>Group</th>
                <th style={{ padding: "12px 16px" }}>Visibility</th>
                <th style={{ padding: "12px 16px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr
                  key={cat.slug}
                  style={{
                    borderBottom: "1px solid #f0f0f0",
                    opacity: cat.hidden ? 0.55 : 1,
                    background: cat.hidden ? "#fafafa" : "#fff",
                  }}
                >
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img
                        src={cat.image}
                        alt={cat.name}
                        style={{
                          width: "38px",
                          height: "38px",
                          borderRadius: "8px",
                          objectFit: "cover",
                          border: "1px solid #eee",
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 600 }}>{cat.name}</div>
                        <div style={{ fontSize: "11px", color: "#888" }}>
                          {cat.shortName}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "#555" }}>
                    {cat.slug}
                  </td>
                  <td style={{ padding: "12px 16px", textTransform: "capitalize" }}>
                    {cat.featuredGroup}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span
                      style={{
                        padding: "3px 8px",
                        borderRadius: "999px",
                        fontSize: "11px",
                        fontWeight: 700,
                        background: cat.hidden ? "#F3F4F6" : "#DCFCE7",
                        color: cat.hidden ? "#6B7280" : "#166534",
                      }}
                    >
                      {cat.hidden ? "Hidden" : "Visible"}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "right", whiteSpace: "nowrap" }}>
                    <button
                      type="button"
                      onClick={() => handleToggleCategoryHidden(cat.slug)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        border: cat.hidden ? "1px solid #EA580C" : "1px solid #ddd",
                        background: cat.hidden ? "#FFF7ED" : "#fff",
                        color: cat.hidden ? "#EA580C" : "#555",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        marginRight: "6px",
                      }}
                    >
                      {cat.hidden ? <Eye size={13} /> : <EyeOff size={13} />}
                      {cat.hidden ? "Unhide" : "Hide"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewCategory(false);
                        setEditingCategory({ ...cat });
                      }}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        border: "1px solid #ddd",
                        background: "#fff",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        marginRight: "6px",
                      }}
                    >
                      <Edit3 size={13} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat.slug)}
                      aria-label="Delete category"
                      style={{
                        padding: "6px 8px",
                        borderRadius: "6px",
                        border: "1px solid #fee2e2",
                        background: "#fff",
                        color: "#dc2626",
                        cursor: "pointer",
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CATEGORY ADD / EDIT MODAL */}
      {editingCategory && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <form
            onSubmit={handleSaveCategory}
            style={{
              background: "#fff",
              borderRadius: "16px",
              maxWidth: "500px",
              width: "100%",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>
                {isNewCategory ? "Add Category" : `Edit ${editingCategory.name}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                style={{ border: "none", background: "#f3f3f3", borderRadius: "8px", padding: "6px", cursor: "pointer" }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Category Name</label>
                <input
                  required
                  value={editingCategory.name}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, name: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Short Label</label>
                <input
                  required
                  value={editingCategory.shortName}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, shortName: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Slug</label>
                <input
                  required
                  disabled={!isNewCategory}
                  value={editingCategory.slug}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, slug: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px", background: isNewCategory ? "#fff" : "#f5f5f5" }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Filter Group</label>
                <select
                  value={editingCategory.featuredGroup}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      featuredGroup: e.target.value as Exclude<FeaturedFilterGroup, "all">,
                    })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px", background: "#fff" }}
                >
                  <option value="robotics">Robotics</option>
                  <option value="iot">IoT</option>
                  <option value="it-hardware">IT Hardware</option>
                  <option value="nfc">NFC / XCard</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Image URL</label>
              <input
                value={editingCategory.image}
                onChange={(e) =>
                  setEditingCategory({ ...editingCategory, image: e.target.value })
                }
                style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Description</label>
              <textarea
                rows={2}
                value={editingCategory.description}
                onChange={(e) =>
                  setEditingCategory({ ...editingCategory, description: e.target.value })
                }
                style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                style={{ padding: "9px 16px", borderRadius: "8px", border: "1px solid #ddd", background: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ padding: "9px 18px", borderRadius: "8px", border: "none", background: "#EA580C", color: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
              >
                {isNewCategory ? "Create Category" : "Save Category"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PROMOTIONS TABLE */}
      {activeTab === "promos" && (
        <div
          style={{
            background: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "12px",
            overflowX: "auto",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr
                style={{
                  borderBottom: "1px solid #eaeaea",
                  background: "#fafafa",
                  textAlign: "left",
                  color: "#555",
                }}
              >
                <th style={{ padding: "12px 16px" }}>Code</th>
                <th style={{ padding: "12px 16px" }}>Type &amp; Value</th>
                <th style={{ padding: "12px 16px" }}>Duration</th>
                <th style={{ padding: "12px 16px" }}>Valid Orders</th>
                <th style={{ padding: "12px 16px" }}>Min Order</th>
                <th style={{ padding: "12px 16px" }}>Status</th>
                <th style={{ padding: "12px 16px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {promos.map((promo) => (
                <tr key={promo.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                  <td style={{ padding: "14px 16px", fontFamily: "monospace", fontWeight: 700 }}>
                    {promo.code}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    {promo.type === "percentage"
                      ? `${promo.value}% Off Order`
                      : promo.type === "fixed_amount"
                        ? `LKR ${promo.value.toLocaleString()} Off Order`
                        : `LKR ${promo.value.toLocaleString()} Off Delivery`}
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: "12px", color: "#555" }}>
                    {promo.startsAt} &rarr; {promo.expiresAt}
                  </td>
                  <td style={{ padding: "14px 16px", fontWeight: 600 }}>
                    {promo.usedCount} / {promo.maxUses}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    {promo.minOrderLkr > 0
                      ? `LKR ${promo.minOrderLkr.toLocaleString()}`
                      : "None"}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <button
                      type="button"
                      onClick={() => handleTogglePromoActive(promo.id)}
                      style={{
                        padding: "4px 10px",
                        borderRadius: "999px",
                        border: "none",
                        fontSize: "11px",
                        fontWeight: 700,
                        cursor: "pointer",
                        background: promo.active ? "#DCFCE7" : "#F3F4F6",
                        color: promo.active ? "#166534" : "#6B7280",
                      }}
                    >
                      {promo.active ? "Active" : "Paused"}
                    </button>
                  </td>
                  <td style={{ padding: "14px 16px", textAlign: "right", whiteSpace: "nowrap" }}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewPromo(false);
                        setEditingPromo({ ...promo });
                      }}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        border: "1px solid #ddd",
                        background: "#fff",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        marginRight: "6px",
                      }}
                    >
                      <Edit3 size={13} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePromo(promo.id)}
                      aria-label="Delete promo"
                      style={{
                        padding: "6px 8px",
                        borderRadius: "6px",
                        border: "1px solid #fee2e2",
                        background: "#fff",
                        color: "#dc2626",
                        cursor: "pointer",
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PROMO EDIT / ADD MODAL */}
      {editingPromo && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <form
            onSubmit={handleSavePromo}
            style={{
              background: "#fff",
              borderRadius: "16px",
              maxWidth: "520px",
              width: "100%",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>
                {isNewPromo ? "Add Promotion Code" : `Edit ${editingPromo.code}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditingPromo(null)}
                style={{ border: "none", background: "#f3f3f3", borderRadius: "8px", padding: "6px", cursor: "pointer" }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Promo Code</label>
                <input
                  required
                  value={editingPromo.code}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, code: e.target.value.toUpperCase() })
                  }
                  placeholder="e.g. CREATIVEX15"
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px", textTransform: "uppercase" }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Promotion Type</label>
                <select
                  value={editingPromo.type}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, type: e.target.value as PromoType })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px", background: "#fff" }}
                >
                  <option value="percentage">Percentage Off Order (%)</option>
                  <option value="fixed_amount">Fixed Amount Off Order (LKR)</option>
                  <option value="delivery_discount">Delivery Promotion Amount (LKR)</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>
                  {editingPromo.type === "percentage" ? "Discount (%)" : "Discount Amount (LKR)"}
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={editingPromo.value}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, value: Number(e.target.value) || 0 })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Valid Order Count (Max Uses)</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={editingPromo.maxUses}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, maxUses: Number(e.target.value) || 1 })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Start Date</label>
                <input
                  type="date"
                  required
                  value={editingPromo.startsAt}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, startsAt: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Expiry Date</label>
                <input
                  type="date"
                  required
                  value={editingPromo.expiresAt}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, expiresAt: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
                />
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Minimum Order Amount (LKR)</label>
                <input
                  type="number"
                  min={0}
                  value={editingPromo.minOrderLkr}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, minOrderLkr: Number(e.target.value) || 0 })
                  }
                  style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "4px", fontSize: "13px" }}
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
              <button
                type="button"
                onClick={() => setEditingPromo(null)}
                style={{ padding: "9px 16px", borderRadius: "8px", border: "1px solid #ddd", background: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ padding: "9px 18px", borderRadius: "8px", border: "none", background: "#EA580C", color: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
              >
                {isNewPromo ? "Create Promo" : "Save Promo"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ORDER DETAIL MODAL */}
      {selectedOrder && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "16px",
              maxWidth: "560px",
              width: "100%",
              maxHeight: "88vh",
              overflowY: "auto",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>
                  Order {selectedOrder.orderRef}
                </h2>
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#666" }}>
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                style={{
                  border: "none",
                  background: "#f3f3f3",
                  borderRadius: "8px",
                  padding: "6px",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                background: "#fafafa",
                borderRadius: "10px",
                padding: "14px",
                fontSize: "13px",
                lineHeight: 1.6,
                marginBottom: "16px",
              }}
            >
              <div>
                <strong>Customer:</strong> {selectedOrder.fullName}
              </div>
              {selectedOrder.companyName && (
                <div>
                  <strong>Company:</strong> {selectedOrder.companyName}
                </div>
              )}
              <div>
                <strong>Phone:</strong> {selectedOrder.phone} &middot;{" "}
                <strong>Email:</strong> {selectedOrder.email}
              </div>
              <div>
                <strong>Delivery:</strong> {selectedOrder.address},{" "}
                {selectedOrder.city}, {selectedOrder.district}
              </div>
              <div>
                <strong>Payment:</strong>{" "}
                {selectedOrder.paymentMethod.replace("_", " ").toUpperCase()}
              </div>
              {selectedOrder.notes && (
                <div>
                  <strong>Notes:</strong> {selectedOrder.notes}
                </div>
              )}
            </div>

            {/* Uploaded Bank Transfer Slip */}
            {selectedOrder.paymentSlipUrl && (
              <div
                style={{
                  border: "1px solid #BBF7D0",
                  background: "#F0FDF4",
                  borderRadius: "10px",
                  padding: "14px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginBottom: "10px",
                  }}
                >
                  <strong style={{ fontSize: "13px", color: "#166534" }}>
                    Bank / QR Payment Slip ({selectedOrder.paymentSlipName})
                  </strong>
                  {selectedOrder.status !== "confirmed" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(selectedOrder.id, "confirmed")}
                      style={{
                        padding: "5px 10px",
                        borderRadius: "6px",
                        border: "none",
                        background: "#16A34A",
                        color: "#fff",
                        fontSize: "11px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Approve Slip &amp; Confirm
                    </button>
                  )}
                </div>
                {selectedOrder.paymentSlipUrl.startsWith("data:image/") ? (
                  <img
                    src={selectedOrder.paymentSlipUrl}
                    alt="Customer payment slip"
                    style={{
                      width: "100%",
                      maxHeight: "240px",
                      objectFit: "contain",
                      borderRadius: "8px",
                      background: "#fff",
                      border: "1px solid #ddd",
                    }}
                  />
                ) : (
                  <a
                    href={selectedOrder.paymentSlipUrl}
                    download={selectedOrder.paymentSlipName || "payment-slip.pdf"}
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#EA580C",
                      textDecoration: "underline",
                    }}
                  >
                    Download Uploaded Slip ({selectedOrder.paymentSlipName})
                  </a>
                )}
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <strong style={{ fontSize: "13px", display: "block", marginBottom: "8px" }}>
                Ordered Items
              </strong>
              {selectedOrder.items.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: "1px solid #f0f0f0",
                    fontSize: "13px",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>
                      {item.quantity} &times; {item.name}
                    </div>
                    {item.options && (
                      <div style={{ fontSize: "11px", color: "#666" }}>
                        {item.options}
                      </div>
                    )}
                  </div>
                  <div style={{ fontWeight: 600 }}>
                    {formatStorePrice(item.lineTotalLkr, selectedOrder.currency)}
                  </div>
                </div>
              ))}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: "12px",
                  fontSize: "15px",
                  fontWeight: 700,
                }}
              >
                <span>Total</span>
                <span>
                  {formatStorePrice(selectedOrder.totalLkr, selectedOrder.currency)}
                </span>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <a
                href={`https://wa.me/${selectedOrder.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                  `Hello ${selectedOrder.fullName}, regarding your CreativeX order ${selectedOrder.orderRef}...`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "9px 14px",
                  borderRadius: "8px",
                  background: "#16A34A",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT EDIT / ADD MODAL */}
      {editingProduct && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <form
            onSubmit={handleSaveProduct}
            style={{
              background: "#fff",
              borderRadius: "16px",
              maxWidth: "580px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>
                {isNewProduct ? "Add New Product" : `Edit ${editingProduct.name}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                style={{
                  border: "none",
                  background: "#f3f3f3",
                  borderRadius: "8px",
                  padding: "6px",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Product Name</label>
                <input
                  required
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, name: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "4px",
                    fontSize: "13px",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>SKU</label>
                <input
                  required
                  value={editingProduct.sku}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, sku: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "4px",
                    fontSize: "13px",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>
                  Selling Price (LKR)
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={editingProduct.priceLkr}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      priceLkr: Number(e.target.value) || 0,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "4px",
                    fontSize: "13px",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>
                  Original / Compare-At Price (LKR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={editingProduct.compareAtPriceLkr ?? ""}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setEditingProduct({
                      ...editingProduct,
                      compareAtPriceLkr: val > 0 ? val : undefined,
                    });
                  }}
                  placeholder="Optional (shows strikethrough & % off)"
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "4px",
                    fontSize: "13px",
                  }}
                />
                {editingProduct.compareAtPriceLkr &&
                  editingProduct.compareAtPriceLkr > editingProduct.priceLkr && (
                    <span
                      style={{
                        display: "inline-block",
                        marginTop: "4px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#DC2626",
                      }}
                    >
                      Discount preview: -
                      {Math.round(
                        ((editingProduct.compareAtPriceLkr -
                          editingProduct.priceLkr) /
                          editingProduct.compareAtPriceLkr) *
                          100
                      )}
                      % OFF
                    </span>
                  )}
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Stock Status</label>
                <select
                  value={editingProduct.stockStatus}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stockStatus: e.target.value as StockStatus,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "4px",
                    fontSize: "13px",
                    background: "#fff",
                  }}
                >
                  <option value="in_stock">In Stock</option>
                  <option value="low_stock">Low Stock</option>
                  <option value="pre_order">Pre-Order</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Category</label>
                <select
                  value={editingProduct.categorySlug}
                  onChange={(e) => {
                    const cat = STORE_CATEGORIES.find(
                      (c) => c.slug === e.target.value
                    );
                    setEditingProduct({
                      ...editingProduct,
                      categorySlug: e.target.value,
                      featuredGroup: cat?.featuredGroup || editingProduct.featuredGroup,
                    });
                  }}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "4px",
                    fontSize: "13px",
                    background: "#fff",
                  }}
                >
                  {STORE_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Badge</label>
                <select
                  value={editingProduct.badge || ""}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      badge: (e.target.value || undefined) as ProductBadge | undefined,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "4px",
                    fontSize: "13px",
                    background: "#fff",
                  }}
                >
                  <option value="">None</option>
                  <option value="New">New</option>
                  <option value="Hot">Hot</option>
                  <option value="Bestseller">Bestseller</option>
                </select>
              </div>
            </div>

            {/* Product Images (Up to 5) */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                }}
              >
                <label style={{ fontSize: "12px", fontWeight: 600 }}>
                  Product Images ({getEditingImages(editingProduct).length}/5)
                </label>
                {getEditingImages(editingProduct).length < 5 && (
                  <label
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "5px 10px",
                      borderRadius: "6px",
                      border: "1px solid #EA580C",
                      background: "#FFF7ED",
                      color: "#EA580C",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    <ImagePlus size={13} />
                    Upload Images
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      multiple
                      onChange={(e) => {
                        handleProductImagesUpload(e.target.files);
                        e.target.value = "";
                      }}
                      style={{ display: "none" }}
                    />
                  </label>
                )}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: "8px",
                }}
              >
                {getEditingImages(editingProduct).map((imgUrl, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: "relative",
                      aspectRatio: "1 / 1",
                      borderRadius: "8px",
                      overflow: "hidden",
                      border: idx === 0 ? "2px solid #EA580C" : "1px solid #ddd",
                      background: "#f8f8f8",
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`Product ${idx + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    {idx === 0 && (
                      <span
                        style={{
                          position: "absolute",
                          left: "4px",
                          bottom: "4px",
                          background: "#EA580C",
                          color: "#fff",
                          fontSize: "9px",
                          fontWeight: 700,
                          padding: "2px 5px",
                          borderRadius: "4px",
                        }}
                      >
                        MAIN
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const list = getEditingImages(editingProduct).filter(
                          (_, i) => i !== idx
                        );
                        setEditingImages(list);
                      }}
                      aria-label={`Remove image ${idx + 1}`}
                      style={{
                        position: "absolute",
                        top: "4px",
                        right: "4px",
                        width: "20px",
                        height: "20px",
                        borderRadius: "999px",
                        border: "none",
                        background: "rgba(0,0,0,0.7)",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}

                {Array.from({
                  length: Math.max(0, 5 - getEditingImages(editingProduct).length),
                }).map((_, emptyIdx) => (
                  <label
                    key={`empty-${emptyIdx}`}
                    style={{
                      aspectRatio: "1 / 1",
                      borderRadius: "8px",
                      border: "1px dashed #ccc",
                      background: "#fafafa",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px",
                      color: "#888",
                      fontSize: "10px",
                      cursor: "pointer",
                    }}
                  >
                    <ImagePlus size={16} />
                    <span>Add</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      multiple
                      onChange={(e) => {
                        handleProductImagesUpload(e.target.files);
                        e.target.value = "";
                      }}
                      style={{ display: "none" }}
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Short Product Video (Optional) */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                }}
              >
                <label style={{ fontSize: "12px", fontWeight: 600 }}>
                  Short Product Video (Optional &middot; MP4 / WebM)
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "5px 10px",
                    borderRadius: "6px",
                    border: "1px solid #ddd",
                    background: "#fff",
                    color: "#111",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <Film size={13} />
                  {editingProduct.videoUrl ? "Replace Video" : "Upload Video"}
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    onChange={(e) => {
                      handleProductVideoUpload(e.target.files?.[0] ?? null);
                      e.target.value = "";
                    }}
                    style={{ display: "none" }}
                  />
                </label>
              </div>

              {editingProduct.videoUrl ? (
                <div
                  style={{
                    position: "relative",
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: "1px solid #ddd",
                    background: "#000",
                  }}
                >
                  <video
                    src={editingProduct.videoUrl}
                    controls
                    muted
                    playsInline
                    style={{ width: "100%", maxHeight: "180px", display: "block" }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProduct({ ...editingProduct, videoUrl: undefined })
                    }
                    style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      border: "none",
                      background: "rgba(0,0,0,0.75)",
                      color: "#fff",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Remove Video
                  </button>
                </div>
              ) : (
                <input
                  value={editingProduct.videoUrl || ""}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      videoUrl: e.target.value || undefined,
                    })
                  }
                  placeholder="Or paste a short video URL (.mp4 / .webm)"
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    fontSize: "12px",
                  }}
                />
              )}
            </div>

            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>
                Short Description
              </label>
              <textarea
                rows={3}
                value={editingProduct.shortDescription}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    shortDescription: e.target.value,
                  })
                }
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  marginTop: "4px",
                  fontSize: "13px",
                }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                style={{
                  padding: "9px 16px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "9px 18px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#EA580C",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <CreditCard size={14} />
                {isNewProduct ? "Create Product" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
