"use client";

import { useEffect, useMemo, useState } from "react";
import type { CollectionName } from "@/lib/types";
import { getStore } from "./store";

export function useCollection<T>(
  name: CollectionName,
  fallback: T[] = [],
): { rows: T[]; loading: boolean; error: string | null } {
  const [rows, setRows] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const unsubscribe = getStore().subscribe<T>(
      name,
      (next) => {
        if (!alive) return;
        setRows(next);
        setLoading(false);
        setError(null);
      },
      (cause) => {
        if (!alive) return;
        setError(cause.message);
        setLoading(false);
      },
    );
    return () => {
      alive = false;
      unsubscribe();
    };
  }, [name]);

  return { rows, loading, error };
}

export function useDoc<T>(
  name: CollectionName,
  id: string | null,
): { data: T | null; loading: boolean } {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return;
    let alive = true;
    const store = getStore();
    const read = () => {
      store
        .getOne<T>(name, id)
        .then((value) => {
          if (!alive) return;
          setData(value);
          setLoading(false);
        })
        .catch(() => alive && setLoading(false));
    };
    read();
    const unsubscribe = store.subscribe<T>(name, () => read());
    return () => {
      alive = false;
      unsubscribe();
    };
  }, [name, id]);

  return { data: id ? data : null, loading: id ? loading : false };
}

/** Sorted, filtered view of a collection — memoised to keep renders cheap. */
export function useSorted<T extends { id: string }>(
  rows: T[],
  compare: (a: T, b: T) => number,
): T[] {
  return useMemo(() => [...rows].sort(compare), [rows, compare]);
}
