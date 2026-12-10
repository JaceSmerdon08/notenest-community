import { useEffect, useState } from "react";

export type Priority = "none" | "low" | "medium" | "high";
export type Note = { id: string; title: string; body: string; date: string; due?: string; priority?: Priority };
export type State = {
  agreed: boolean;
  purchased: boolean;
  notes: Note[];
  font: string;
  fontSize: number;
  theme: string;
  comments: { who: string; text: string }[];
};

const KEY = "notes-simple-v1";
const initial: State = {
  agreed: false,
  purchased: false,
  notes: [],
  font: "sans",
  fontSize: 16,
  theme: "paper",
  comments: [
    { who: "Gerben", text: "Hi, I'm Gerben!" },
    { who: "Maya", text: "You're so useful, this app!" },
    { who: "Theo", text: "I feel so organized." },
  ],
};

let state: State = initial;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...initial, ...(JSON.parse(raw) as Partial<State>) };
  } catch {
    /* ignore */
  }
}

export function update(fn: (s: State) => State) {
  load();
  state = fn(state);
  localStorage.setItem(KEY, JSON.stringify(state));
  subs.forEach((f) => f());
}

export function useStore(): [State, boolean] {
  const [s, setS] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    load();
    setS(state);
    setReady(true);
    const f = () => setS(state);
    subs.add(f);
    return () => {
      subs.delete(f);
    };
  }, []);
  return [s, ready];
}

export const fonts: Record<string, string> = {
  sans: "var(--font-sans)",
  serif: "var(--font-serif)",
  mono: "var(--font-mono)",
};
