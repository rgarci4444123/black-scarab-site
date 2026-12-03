"use client";

import { useSyncExternalStore } from "react";
import type { ShopPreview } from "./shop-intake";

const key = "black-scarab:shop-previews:v1";
const empty: ShopPreview[] = [];
let lastRaw: string | null = null;
let cached = empty;

function readPreviews() {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === lastRaw) return cached;
    lastRaw = raw;
    const value: unknown = raw ? JSON.parse(raw) : [];
    cached = Array.isArray(value) ? value : empty;
    return cached;
  } catch {
    cached = empty;
    return empty;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(key, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(key, callback);
  };
}

export function useShopPreviews() {
  return useSyncExternalStore(subscribe, readPreviews, () => empty);
}

export function saveShopPreview(preview: ShopPreview) {
  const records = readPreviews().filter((record) => record.company.slug !== preview.company.slug);
  window.localStorage.setItem(key, JSON.stringify([...records, preview]));
  window.dispatchEvent(new Event(key));
}
