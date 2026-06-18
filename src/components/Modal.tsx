"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

export function Modal({
  open, onClose, title, subtitle, children, footer, size = "md",
}: {
  open: boolean; onClose: () => void; title?: string; subtitle?: string;
  children: ReactNode; footer?: ReactNode; size?: "sm" | "md" | "lg";
}) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;
  const sizes = { sm: "max-w-md", md: "max-w-lg", lg: "max-w-2xl" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-graphite-950/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`relative w-full ${sizes[size]} animate-scale-in rounded-2xl bg-white shadow-premium`}>
        {(title || subtitle) && (
          <div className="flex items-start justify-between gap-4 border-b border-graphite-100 px-6 py-4">
            <div>
              {title && <h3 className="text-base font-semibold text-graphite-900">{title}</h3>}
              {subtitle && <p className="mt-0.5 text-sm text-graphite-500">{subtitle}</p>}
            </div>
            <button onClick={onClose} className="rounded-lg p-1 text-graphite-400 hover:bg-graphite-100 hover:text-graphite-700">
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
        <div className="px-6 py-5">{children}</div>
        {footer && <div className="flex items-center justify-end gap-2 border-t border-graphite-100 px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}

// Toast simple
export function SuccessCheck({ size = 56 }: { size?: number }) {
  return (
    <div className="relative mx-auto flex items-center justify-center" style={{ width: size, height: size }}>
      <span className="absolute inset-0 rounded-full bg-accent-400/30 animate-pulse-ring" />
      <div className="relative flex items-center justify-center rounded-full bg-accent-500 text-white" style={{ width: size, height: size }}>
        <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </div>
    </div>
  );
}
