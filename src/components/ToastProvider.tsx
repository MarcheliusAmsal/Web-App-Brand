"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { ShieldAlert, X } from "lucide-react";

interface ToastContextValue {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

export default function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setVisible(false);
    timerRef.current = window.setTimeout(() => setMessage(null), 300);
  }, []);

  const showToast = useCallback(
    (nextMessage: string) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      setMessage(nextMessage);
      setVisible(true);
      timerRef.current = window.setTimeout(dismiss, 3500);
    },
    [dismiss]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          role="alert"
          aria-live="assertive"
          className={`fixed top-20 left-4 right-4 sm:left-auto sm:right-6 z-[100] max-w-sm rounded-xl border border-red-400 bg-red-600 p-4 text-white shadow-2xl transition-all duration-300 ${
            visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          }`}
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="flex-1 text-sm font-bold leading-relaxed">{message}</p>
            <button
              type="button"
              aria-label="Tutup peringatan"
              onClick={dismiss}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-red-700 active:scale-[0.98] transition-colors duration-200"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}
