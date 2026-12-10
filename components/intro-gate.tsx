"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

const IntroReadyContext = createContext(false);
const IntroMarkContext = createContext<() => void>(() => {});

export function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);

  return (
    <IntroMarkContext.Provider value={markReady}>
      <IntroReadyContext.Provider value={ready}>{children}</IntroReadyContext.Provider>
    </IntroMarkContext.Provider>
  );
}

export function useIntroReady() {
  return useContext(IntroReadyContext);
}

export function useMarkIntroReady() {
  return useContext(IntroMarkContext);
}
