"use client";

import React, { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";

const PRELOADER_SESSION_KEY = "demitech_preloader_seen";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Skip blocking preloader on subsequent navigations/reloads within same session for instant load speed
    try {
      if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1") {
        setHidden(true);
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    let current = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 18) + 18;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        try {
          window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
        } catch {
          // Ignore storage access errors
        }
        fadeTimer = setTimeout(() => setFading(true), 120);
        hideTimer = setTimeout(() => setHidden(true), 520);
      } else {
        setProgress(current);
      }
    }, 35);

    return () => {
      clearInterval(interval);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      id="preloader"
      aria-hidden={fading}
      className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center px-6 transition-opacity duration-500 will-change-[opacity] ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative mb-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center p-3 shadow-lg">
          <BrandLogo idSuffix="preloader" />
        </div>
        <div className="absolute -inset-2 rounded-3xl bg-brandRed opacity-15 blur-xl" />
      </div>

      <div className="font-display text-2xl sm:text-3xl font-bold tracking-[0.22em] text-slate-900 mb-1.5">
        DEMITECH
      </div>
      <p className="font-mono text-[11px] text-slate-500 tracking-widest uppercase mb-5">
        Web Nhanh 24h–48h &amp; Marketing AI
      </p>

      <div className="w-full max-w-xs bg-slate-100 h-1.5 rounded-full overflow-hidden border border-slate-200 mb-2">
        <div
          className="h-full bg-gradient-to-r from-slate-800 via-brandCrimson to-brandRed transition-[width] duration-75 will-change-[width]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="font-mono text-xs text-brandRed font-semibold">
        {progress}%
      </div>
    </div>
  );
}
