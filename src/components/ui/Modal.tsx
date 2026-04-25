"use client";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { Icon } from "@/components/Icon";

export function Modal({
  open,
  onClose,
  title,
  index,
  children,
  footer,
  width = 520,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  index?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="modal" style={{ maxWidth: width }}>
        <div className="modal-head">
          <div>
            {index && <div className="t-dim" style={{ marginBottom: 4 }}>[ {index} ]</div>}
            <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: "-0.01em", lineHeight: 1.05 }}>
              {title}
            </h2>
          </div>
          <button onClick={onClose} className="icon-btn" aria-label="Закрыть">
            <Icon.X size={14} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}
