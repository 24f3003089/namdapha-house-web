"use client";

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { getFirebase } from "@/lib/firebase/client";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import type { CollectionName } from "@/lib/types";
import { SEED_COLLECTIONS, buildSeed } from "./seed";

export type Unsubscribe = () => void;

export interface Store {
  mode: "firebase" | "local";
  list<T>(name: CollectionName): Promise<T[]>;
  subscribe<T>(
    name: CollectionName,
    next: (rows: T[]) => void,
    onError?: (error: Error) => void,
  ): Unsubscribe;
  getOne<T>(name: CollectionName, id: string): Promise<T | null>;
  add(name: CollectionName, data: Record<string, unknown>): Promise<string>;
  put(name: CollectionName, id: string, data: Record<string, unknown>): Promise<void>;
  patch(name: CollectionName, id: string, data: Record<string, unknown>): Promise<void>;
  remove(name: CollectionName, id: string): Promise<void>;
  seed(): Promise<number>;
}

const STORE_KEY = "namdapha:store:v2";
const listeners = new Map<CollectionName, Set<() => void>>();

type LocalData = Record<string, Record<string, Record<string, unknown>>>;

function readLocal(): LocalData {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw) as LocalData;
  } catch {
    // ignore malformed storage
  }
  return {};
}

function writeLocal(data: LocalData) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

function notify(name: CollectionName) {
  listeners.get(name)?.forEach((fn) => fn());
}

function sortRows<T>(rows: T[]): T[] {
  return [...rows].sort((a, b) => {
    const left = a as Record<string, unknown>;
    const right = b as Record<string, unknown>;
    const order = (left.order as number | undefined) ?? 0;
    const other = (right.order as number | undefined) ?? 0;
    if (order !== other) return order - other;
    const created = String(left.createdAt ?? "");
    const createdOther = String(right.createdAt ?? "");
    if (created && createdOther) return createdOther.localeCompare(created);
    return 0;
  });
}

function createLocalStore(): Store {
  const ensure = () => {
    const data = readLocal();
    if (!data.content?.site) {
      const seed = buildSeed();
      for (const name of SEED_COLLECTIONS) {
        data[name] = {};
        for (const row of seed[name] ?? []) {
          const { id, ...rest } = row;
          data[name][id] = rest;
        }
      }
      writeLocal(data);
    }
    return data;
  };

  const read = <T,>(name: CollectionName): T[] => {
    const data = ensure();
    const bucket = data[name] ?? {};
    return sortRows(
      Object.entries(bucket).map(([id, value]) => ({ id, ...value }) as T),
    );
  };

  return {
    mode: "local",
    async list<T>(name: CollectionName) {
      return read<T>(name);
    },
    subscribe<T>(name: CollectionName, next: (rows: T[]) => void) {
      const run = () => next(read<T>(name));
      run();
      const set = listeners.get(name) ?? new Set();
      set.add(run);
      listeners.set(name, set);
      return () => {
        set.delete(run);
      };
    },
    async getOne<T>(name: CollectionName, id: string) {
      const data = ensure();
      const value = data[name]?.[id];
      return value ? ({ id, ...value } as T) : null;
    },
    async add(name: CollectionName, data: Record<string, unknown>) {
      const store = ensure();
      const id =
        (data.id as string | undefined) ??
        `${name}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      const rest = { ...data };
      delete rest.id;
      store[name] = store[name] ?? {};
      store[name][id] = rest as Record<string, unknown>;
      writeLocal(store);
      notify(name);
      return id;
    },
    async put(name: CollectionName, id: string, data: Record<string, unknown>) {
      const store = ensure();
      store[name] = store[name] ?? {};
      store[name][id] = data;
      writeLocal(store);
      notify(name);
    },
    async patch(name: CollectionName, id: string, data: Record<string, unknown>) {
      const store = ensure();
      store[name] = store[name] ?? {};
      store[name][id] = { ...(store[name][id] ?? {}), ...data };
      writeLocal(store);
      notify(name);
    },
    async remove(name: CollectionName, id: string) {
      const store = ensure();
      if (store[name]) delete store[name][id];
      writeLocal(store);
      notify(name);
    },
    async seed() {
      const data: LocalData = {};
      const seed = buildSeed();
      let count = 0;
      for (const name of SEED_COLLECTIONS) {
        data[name] = {};
        for (const row of seed[name] ?? []) {
          const { id, ...rest } = row;
          data[name][id] = rest;
          count += 1;
        }
      }
      writeLocal(data);
      for (const name of SEED_COLLECTIONS) notify(name);
      return count;
    },
  };
}

function createFirestoreStore(): Store {
  const bundle = getFirebase();
  if (!bundle) throw new Error("Firebase is not configured");
  const { db } = bundle;

  return {
    mode: "firebase",
    async list<T>(name: CollectionName) {
      const snap = await getDocs(collection(db, name));
      return sortRows(
        snap.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as T),
      );
    },
    subscribe<T>(
      name: CollectionName,
      next: (rows: T[]) => void,
      onError?: (error: Error) => void,
    ) {
      return onSnapshot(
        collection(db, name),
        (snap) => {
          next(
            sortRows(
              snap.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as T),
            ),
          );
        },
        (error) => onError?.(error),
      );
    },
    async getOne<T>(name: CollectionName, id: string) {
      const snap = await getDoc(doc(db, name, id));
      return snap.exists() ? ({ id: snap.id, ...snap.data() } as T) : null;
    },
    async add(name: CollectionName, data: Record<string, unknown>) {
      const id =
        (data.id as string | undefined) ??
        `${name}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      const rest = { ...data };
      delete rest.id;
      await setDoc(doc(db, name, id), rest as Record<string, unknown>);
      return id;
    },
    async put(name: CollectionName, id: string, data: Record<string, unknown>) {
      await setDoc(doc(db, name, id), data);
    },
    async patch(name: CollectionName, id: string, data: Record<string, unknown>) {
      await updateDoc(doc(db, name, id), data);
    },
    async remove(name: CollectionName, id: string) {
      await deleteDoc(doc(db, name, id));
    },
    async seed() {
      const seed = buildSeed();
      let count = 0;
      for (const name of SEED_COLLECTIONS) {
        const rows = seed[name] ?? [];
        for (let index = 0; index < rows.length; index += 400) {
          const batch = writeBatch(db);
          for (const row of rows.slice(index, index + 400)) {
            const { id, ...rest } = row;
            batch.set(doc(db, name, id), rest as Record<string, unknown>);
            count += 1;
          }
          await batch.commit();
        }
      }
      return count;
    },
  };
}

let cached: Store | null = null;

export function getStore(): Store {
  if (cached) return cached;
  cached = isFirebaseConfigured ? createFirestoreStore() : createLocalStore();
  return cached;
}

export function storeMode(): "firebase" | "local" {
  return isFirebaseConfigured ? "firebase" : "local";
}
