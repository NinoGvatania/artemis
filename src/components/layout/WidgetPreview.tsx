"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";

export function WidgetPreview() {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        className="widget-preview"
        onClick={() => setOpen(true)}
        aria-label="Открыть превью виджета"
      >
        А
      </button>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        right: 24,
        bottom: 24,
        width: 320,
        background: "var(--bg)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-3)",
        boxShadow: "var(--shadow-lg)",
        zIndex: 30,
        overflow: "hidden",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        style={{
          padding: "12px 14px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "var(--paper-2)",
        }}
      >
        <span
          style={{
            width: 28,
            height: 28,
            borderRadius: "var(--radius-full)",
            background: "var(--ink-1000)",
            color: "var(--paper)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 14,
          }}
        >
          А
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Афина</div>
          <div className="t-dim" style={{ fontSize: 9 }}>WIDGET PREVIEW</div>
        </div>
        <button onClick={() => setOpen(false)} className="icon-btn" aria-label="Закрыть">
          <Icon.X size={12} />
        </button>
      </div>
      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8, minHeight: 160 }}>
        <div className="bubble user" style={{ maxWidth: "85%", fontSize: 13 }}>
          Здравствуйте! Чем можем помочь?
        </div>
      </div>
      <div style={{ padding: "8px 12px", borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}>
        <input
          className="input"
          placeholder="Сообщение…"
          style={{ height: 32, fontSize: 12 }}
        />
        <button className="btn btn-primary btn-sm" style={{ height: 32 }}>
          <Icon.ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
