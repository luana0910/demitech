"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2 } from "lucide-react";

interface ToastState {
  visible: boolean;
  title: string;
  message: string;
}

interface ToastContextType {
  showToast: (title: string, message: string) => void;
}

const ToastContext = createContext<ToastContextType>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastState>({
    visible: false,
    title: "",
    message: "",
  });

  const showToast = useCallback((title: string, message: string) => {
    setToast({ visible: true, title, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 4500);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className={`fixed bottom-6 right-6 z-[90] max-w-sm glass-card rounded-2xl p-4 border border-brandRed/40 shadow-2xl transition-all duration-500 ${
          toast.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-24 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-brandRed/10 border border-brandRed/30 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-brandRed" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900">
              {toast.title}
            </h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {toast.message}
            </p>
          </div>
        </div>
      </div>
    </ToastContext.Provider>
  );
}
