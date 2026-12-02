"use client";

import { useSyncExternalStore } from "react";

type TalentState = { shortlist: string[] };

const key = "black-scarab:talent:v1";
const empty: TalentState = { shortlist: [] };
let lastRaw: string | null = null;
let cached = empty;

function readTalent() {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === lastRaw) return cached;
    lastRaw = raw;
    const value = raw ? JSON.parse(raw) : null;
    cached = Array.isArray(value?.shortlist) ? { shortlist: value.shortlist } : empty;
    return cached;
  } catch {
    cached = empty;
    return cached;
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

function writeTalent(state: TalentState) {
  window.localStorage.setItem(key, JSON.stringify(state));
  window.dispatchEvent(new Event(key));
}

export function useLocalTalent() {
  return useSyncExternalStore(subscribe, readTalent, () => empty);
}

export function toggleShortlist(id: string) {
  const state = readTalent();
  const shortlist = state.shortlist.includes(id)
    ? state.shortlist.filter((saved) => saved !== id)
    : [...state.shortlist, id];
  writeTalent({ ...state, shortlist });
}
