"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const KEY = "evernue-wishlist-v1";
interface Ctx { ids: string[]; has: (id: string) => boolean; toggle: (id: string) => void; remove: (id: string) => void; hydrated: boolean }
const WishlistContext = createContext<Ctx | null>(null);

// Saved in this browser for now. Once accounts exist the list is synced to the user's account.
export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setIds(JSON.parse(raw) as string[]); } catch { /* ignore */ }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* ignore */ } }, [ids, hydrated]);
  const toggle = useCallback((id: string) => setIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])), []);
  const remove = useCallback((id: string) => setIds((p) => p.filter((x) => x !== id)), []);
  const value = useMemo(() => ({ ids, has: (id: string) => ids.includes(id), toggle, remove, hydrated }), [ids, toggle, remove, hydrated]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const c = useContext(WishlistContext);
  if (!c) throw new Error("useWishlist must be used inside WishlistProvider");
  return c;
}
