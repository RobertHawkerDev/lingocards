"use client";

import { useEffect } from "react";

type UseOutsideCloseOptions = {
  enabled?: boolean;
  onOutside: () => void;
  onEscape?: () => void;
  /** default: true */
  closeOnEscape?: boolean;
  /** default: "mousedown" */
  eventType?: "mousedown" | "mouseup" | "click" | "pointerdown";
};

export function useOutsideClose<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  {
    enabled = true,
    onOutside,
    onEscape,
    closeOnEscape = true,
    eventType = "mousedown",
  }: UseOutsideCloseOptions
) {
  useEffect(() => {
    if (!enabled) return;

    const handlePointer = (event: MouseEvent | PointerEvent) => {
      const el = ref.current;
      if (!el) return;

      // If click target is outside the element, close
      if (!el.contains(event.target as Node)) {
        onOutside();
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (!closeOnEscape) return;

      if (onEscape) onEscape();
      else onOutside();
    };

    document.addEventListener(eventType, handlePointer as EventListener);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener(eventType, handlePointer as EventListener);
      document.removeEventListener("keydown", handleKey);
    };
  }, [enabled, ref, onOutside, onEscape, closeOnEscape, eventType]);
}
