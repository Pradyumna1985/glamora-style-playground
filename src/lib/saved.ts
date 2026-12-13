import { brand } from "@/config/brand";
import type { StoreId } from "@/config/links";

export type SavedKind = "vibe" | "outfit" | "store";
export type SavedItem = { kind: SavedKind; id: string; savedAt: number };

const storageKey = `${brand.name.toLowerCase()}-saved`;
export const savedChangeEvent = `${brand.name.toLowerCase()}:saved-changed`;
const recentStoresKey = `${brand.name.toLowerCase()}-recent-stores`;
export const recentStoresChangeEvent = `${brand.name.toLowerCase()}:recent-stores-changed`;

export function readSavedItems(): SavedItem[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is SavedItem =>
      item !== null && typeof item === "object" &&
      (item.kind === "vibe" || item.kind === "outfit" || item.kind === "store") &&
      typeof item.id === "string" && typeof item.savedAt === "number",
    );
  } catch {
    return [];
  }
}

export function hasSavedItem(kind: SavedKind, id: string): boolean {
  return readSavedItems().some((item) => item.kind === kind && item.id === id);
}

export function toggleSavedItem(kind: SavedKind, id: string): boolean {
  const items = readSavedItems();
  const exists = items.some((item) => item.kind === kind && item.id === id);
  const next = exists
    ? items.filter((item) => item.kind !== kind || item.id !== id)
    : [...items, { kind, id, savedAt: Date.now() }];
  window.localStorage.setItem(storageKey, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(savedChangeEvent, { detail: next }));
  return !exists;
}

export function readRecentStores(): StoreId[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(recentStoresKey) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is StoreId => typeof id === "string").slice(0, 6) : [];
  } catch {
    return [];
  }
}

export function recordRecentStore(id: StoreId): StoreId[] {
  const next = [id, ...readRecentStores().filter((recent) => recent !== id)].slice(0, 6);
  window.localStorage.setItem(recentStoresKey, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(recentStoresChangeEvent, { detail: next }));
  return next;
}
