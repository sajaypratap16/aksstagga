"use client";

import { createContext, useContext, useEffect, useState } from "react";

const SelectionContext = createContext(null);
const STORAGE_KEY = "aksstagga-atelier-selection";

export function AtelierSelectionProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch { /* Storage may be disabled; the shortlist still works for this visit. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) { try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Keep the current in-memory selection. */ } }
  }, [items, ready]);
  const add = (item) => setItems((current) => current.some((entry) => entry.slug === item.slug) ? current : [...current, item]);
  const remove = (slug) => setItems((current) => current.filter((item) => item.slug !== slug));
  const has = (slug) => items.some((item) => item.slug === slug);
  return <SelectionContext.Provider value={{ items, add, remove, has, ready }}>{children}</SelectionContext.Provider>;
}

export function useAtelierSelection() {
  const value = useContext(SelectionContext);
  if (!value) throw new Error("useAtelierSelection must be used inside AtelierSelectionProvider");
  return value;
}
