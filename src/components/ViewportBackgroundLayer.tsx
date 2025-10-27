"use client";

import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface ViewportBackgroundLayerProps {
  children: React.ReactNode;
  zIndex?: number;
}

export default function ViewportBackgroundLayer({ children, zIndex = 0 }: ViewportBackgroundLayerProps) {
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = document.createElement("div");
    el.id = "viewport-background-layer";
    el.style.position = "fixed";
    el.style.inset = "0";
    el.style.zIndex = String(zIndex);
    el.style.pointerEvents = "none";
    el.style.width = "100vw";
    el.style.height = "100vh";
    el.style.overflow = "hidden";
    elRef.current = el;
    document.body.appendChild(el);
    return () => {
      try { document.body.removeChild(el); } catch {}
    };
  }, [zIndex]);

  if (!elRef.current) return null;
  return createPortal(children, elRef.current);
}
