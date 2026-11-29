"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useMediaQuery } from "../../hooks/use-media-query";

/** Tailwind `lg` and `xl` (section 6.1). */
const LG_QUERY = "(min-width: 64rem)";
const XL_QUERY = "(min-width: 80rem)";

type DashboardUiValue = {
  /** Left panel is docked from 1024px, a drawer below. */
  isLg: boolean;
  /** Right panel is docked from 1280px, a drawer below. */
  isXl: boolean;
  leftOpen: boolean;
  setLeftOpen: (open: boolean) => void;
  toggleLeft: () => void;
  /** Drawer state of the right panel (below xl). */
  rightOpen: boolean;
  setRightOpen: (open: boolean) => void;
  /** Collapsed state of the docked right panel (xl and up). */
  rightCollapsed: boolean;
  /** Opens the drawer below xl, collapses or expands the docked panel from xl. */
  toggleRight: () => void;
  /** Selected source in the inspector. It survives resizing across breakpoints. */
  activeSourceId: string | null;
  /** Selects a source and makes the right panel visible. */
  openSource: (sourceId: string) => void;
  clearActiveSource: () => void;
};

const DashboardUiContext = createContext<DashboardUiValue | null>(null);

export function useDashboardUi(): DashboardUiValue {
  const value = useContext(DashboardUiContext);
  if (!value) {
    throw new Error("useDashboardUi must be used inside DashboardUiProvider.");
  }
  return value;
}

export function DashboardUiProvider({ children }: { children: ReactNode }) {
  const isLg = useMediaQuery(LG_QUERY);
  const isXl = useMediaQuery(XL_QUERY);

  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [activeSourceId, setActiveSourceId] = useState<string | null>(null);

  // Close a drawer when its panel becomes docked, so it does not pop open again
  // when the window shrinks later. Selected source and chat are left untouched.
  const [wasLg, setWasLg] = useState(isLg);
  if (wasLg !== isLg) {
    setWasLg(isLg);
    if (isLg) setLeftOpen(false);
  }
  const [wasXl, setWasXl] = useState(isXl);
  if (wasXl !== isXl) {
    setWasXl(isXl);
    if (isXl) setRightOpen(false);
  }

  const toggleLeft = useCallback(() => setLeftOpen((open) => !open), []);

  const toggleRight = useCallback(() => {
    if (isXl) {
      setRightCollapsed((collapsed) => !collapsed);
    } else {
      setRightOpen((open) => !open);
    }
  }, [isXl]);

  const openSource = useCallback(
    (sourceId: string) => {
      setActiveSourceId(sourceId);
      if (isXl) {
        setRightCollapsed(false);
      } else {
        setRightOpen(true);
      }
    },
    [isXl],
  );

  const clearActiveSource = useCallback(() => setActiveSourceId(null), []);

  const value = useMemo<DashboardUiValue>(
    () => ({
      isLg,
      isXl,
      leftOpen,
      setLeftOpen,
      toggleLeft,
      rightOpen,
      setRightOpen,
      rightCollapsed,
      toggleRight,
      activeSourceId,
      openSource,
      clearActiveSource,
    }),
    [
      isLg,
      isXl,
      leftOpen,
      toggleLeft,
      rightOpen,
      rightCollapsed,
      toggleRight,
      activeSourceId,
      openSource,
      clearActiveSource,
    ],
  );

  return (
    <DashboardUiContext.Provider value={value}>
      {children}
    </DashboardUiContext.Provider>
  );
}
