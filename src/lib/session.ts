/**
 * Client-side session, inventory, and notification state management for Zaibas
 */
import { PRODUCTS, type Product } from '../data/mock';

export type UserRole = 'customer' | 'vendor';

export interface UserSession {
  isLoggedIn: boolean;
  role: UserRole;
  name: string;
  email: string;
  vendorId?: string;
  businessName?: string;
  city?: 'Vilnius' | 'Kaunas';
  activeReservationsCount: number;
}

export type ProductStatus = 'active' | 'sold_out' | 'expired';

export interface InventoryProduct extends Product {
  status: ProductStatus;
  soldCount: number;
}

export interface VendorNotification {
  id: string;
  vendorId: string;
  productId: string;
  productTitle: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export const DEFAULT_SESSION: UserSession = {
  isLoggedIn: false,
  role: 'customer',
  name: 'Svečias',
  email: '',
  city: 'Vilnius',
  activeReservationsCount: 0,
};

const STORAGE_KEY = 'zaibas_user_session';
const INVENTORY_KEY = 'zaibas_inventory_v1';
const NOTIFICATIONS_KEY = 'zaibas_vendor_notifications_v1';

export function getSession(): UserSession {
  if (typeof window === 'undefined') return DEFAULT_SESSION;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_SESSION;
  } catch {
    return DEFAULT_SESSION;
  }
}

export function saveSession(session: UserSession): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch (e) {
    console.error('Failed to save session to localStorage', e);
  }
}

export function loginUser(
  role: UserRole,
  email: string,
  name?: string,
  businessName?: string
): UserSession {
  const session: UserSession = {
    isLoggedIn: true,
    role,
    email,
    vendorId: role === 'vendor' ? 'v-01' : undefined,
    name: name || (role === 'vendor' ? (businessName || 'Senamiesčio Kepyklėlė') : email.split('@')[0]),
    businessName: role === 'vendor' ? (businessName || 'Senamiesčio Kepyklėlė') : undefined,
    city: 'Vilnius',
    activeReservationsCount: 0,
  };
  saveSession(session);
  return session;
}

export function logoutUser(): void {
  saveSession(DEFAULT_SESSION);
}

/**
 * Route protection checks:
 * - Customers cannot open /vendor/*
 * - Vendors cannot open checkout flow
 */
export function checkRouteAccess(pathname: string): { allowed: boolean; redirectPath?: string; reason?: string } {
  const session = getSession();

  if (pathname.startsWith('/vendor')) {
    if (!session.isLoggedIn) {
      return { allowed: false, redirectPath: '/login?role=vendor&from=vendor_dashboard', reason: 'Prašome prisijungti kaip verslo partneris.' };
    }
    if (session.role !== 'vendor') {
      return { allowed: false, redirectPath: '/login?role=vendor&error=vendor_only', reason: 'Ši skiltis skirta tik registruotiems verslo partneriams.' };
    }
  }

  if (pathname.includes('/checkout') && session.isLoggedIn && session.role === 'vendor') {
    return { allowed: false, redirectPath: '/vendor/dashboard', reason: 'Verslo partneriai negali atlikti maisto pirkėjo užsakymų.' };
  }

  return { allowed: true };
}

/* =========================================================
 * Inventory State Management (Shared between Checkout & Vendor)
 * ========================================================= */

function seedInventory(): InventoryProduct[] {
  return PRODUCTS.map((p, idx) => ({
    ...p,
    status: p.quantityLeft > 0 ? 'active' : 'sold_out',
    soldCount: p.vendorId === 'v-01' ? (idx === 0 ? 12 : idx === 1 ? 8 : 6) : 5,
  }));
}

export function getAllInventory(): InventoryProduct[] {
  if (typeof window === 'undefined') return seedInventory();
  try {
    const raw = localStorage.getItem(INVENTORY_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
    const initial = seedInventory();
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(initial));
    return initial;
  } catch {
    return seedInventory();
  }
}

export function saveAllInventory(items: InventoryProduct[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save inventory', e);
  }
}

export function getVendorInventory(vendorId = 'v-01'): InventoryProduct[] {
  return getAllInventory().filter((item) => item.vendorId === vendorId);
}

export function addVendorProduct(product: Product): InventoryProduct[] {
  const all = getAllInventory();
  const newInv: InventoryProduct = {
    ...product,
    status: product.quantityLeft > 0 ? 'active' : 'sold_out',
    soldCount: 0,
  };
  const updated = [newInv, ...all];
  saveAllInventory(updated);
  return updated;
}

export function updateInventoryProduct(
  productId: string,
  patch: Partial<InventoryProduct>
): InventoryProduct[] {
  const all = getAllInventory();
  const updated = all.map((item) => {
    if (item.id !== productId) return item;
    const merged = { ...item, ...patch };
    if (patch.quantityLeft !== undefined && patch.status === undefined) {
      merged.status = merged.quantityLeft > 0 ? 'active' : 'sold_out';
    }
    return merged;
  });
  saveAllInventory(updated);
  return updated;
}

export function deleteInventoryProduct(productId: string): InventoryProduct[] {
  const updated = getAllInventory().filter((item) => item.id !== productId);
  saveAllInventory(updated);
  return updated;
}

export function decrementProductStock(productId: string, qty: number): {
  soldOutProduct: InventoryProduct | null;
} {
  const all = getAllInventory();
  let soldOutProduct: InventoryProduct | null = null;

  const updated = all.map((item) => {
    if (item.id !== productId) return item;
    const nextQty = Math.max(0, item.quantityLeft - qty);
    const nextStatus: ProductStatus = nextQty === 0 ? 'sold_out' : item.status;
    const updatedItem: InventoryProduct = {
      ...item,
      quantityLeft: nextQty,
      soldCount: (item.soldCount || 0) + qty,
      status: nextStatus,
    };
    if (nextQty === 0 && item.quantityLeft > 0) {
      soldOutProduct = updatedItem;
    }
    return updatedItem;
  });

  saveAllInventory(updated);

  if (soldOutProduct) {
    addSoldOutNotification(soldOutProduct);
  }

  return { soldOutProduct };
}

export function markProductSoldOut(productId: string): InventoryProduct | null {
  const all = getAllInventory();
  let target: InventoryProduct | null = null;

  const updated = all.map((item) => {
    if (item.id !== productId) return item;
    target = { ...item, quantityLeft: 0, status: 'sold_out' };
    return target;
  });

  saveAllInventory(updated);
  if (target) {
    addSoldOutNotification(target);
  }
  return target;
}

export function restockProduct(productId: string, addQty = 5): InventoryProduct[] {
  const all = getAllInventory();
  const updated = all.map((item) => {
    if (item.id !== productId) return item;
    return {
      ...item,
      quantityLeft: item.quantityLeft + addQty,
      status: 'active' as ProductStatus,
    };
  });
  saveAllInventory(updated);
  return updated;
}

/* =========================================================
 * Vendor Sold-Out Notifications
 * ========================================================= */

export function getVendorNotifications(vendorId = 'v-01'): VendorNotification[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_KEY);
    const all: VendorNotification[] = raw ? JSON.parse(raw) : [];
    return all.filter((n) => n.vendorId === vendorId);
  } catch {
    return [];
  }
}

export function addSoldOutNotification(product: InventoryProduct): VendorNotification {
  const allRaw = typeof window !== 'undefined' ? localStorage.getItem(NOTIFICATIONS_KEY) : null;
  const all: VendorNotification[] = allRaw ? JSON.parse(allRaw) : [];

  const notif: VendorNotification = {
    id: 'notif-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    vendorId: product.vendorId,
    productId: product.id,
    productTitle: product.title,
    message: `Your product ${product.title} is sold out`,
    createdAt: new Date().toLocaleTimeString('lt-LT', { hour: '2-digit', minute: '2-digit' }),
    read: false,
  };

  const updated = [notif, ...all].slice(0, 30);
  if (typeof window !== 'undefined') {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
  }
  return notif;
}

export function markAllNotificationsRead(vendorId = 'v-01'): VendorNotification[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_KEY);
    const all: VendorNotification[] = raw ? JSON.parse(raw) : [];
    const updated = all.map((n) => (n.vendorId === vendorId ? { ...n, read: true } : n));
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
    return updated.filter((n) => n.vendorId === vendorId);
  } catch {
    return [];
  }
}
