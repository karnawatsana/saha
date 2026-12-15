import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

export type SheetState =
  | null
  | { type: 'leave'; id: string }
  | { type: 'person' }
  | { type: 'household' };
export interface ToastState { key: number; message: string; undo?: () => void }

interface UI {
  sheet: SheetState;
  openSheet: (s: Exclude<SheetState, null>) => void;
  closeSheet: () => void;
  toast: ToastState | null;
  showToast: (message: string, undo?: () => void) => void;
  hideToast: () => void;
}
const Ctx = createContext<UI | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [sheet, setSheet] = useState<SheetState>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideToast = useCallback(() => setToast(null), []);
  const showToast = useCallback((message: string, undo?: () => void) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ key: Date.now(), message, undo });
    timer.current = setTimeout(() => setToast(null), undo ? 6500 : 4000);
  }, []);
  const v = useMemo<UI>(() => ({
    sheet, openSheet: setSheet, closeSheet: () => setSheet(null), toast, showToast, hideToast,
  }), [sheet, toast, showToast, hideToast]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export const useUI = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('UIProvider missing');
  return v;
};
