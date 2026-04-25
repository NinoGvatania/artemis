"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";

export function PromoBanner() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="app-banner">
      <span className="t-dim" style={{ color: "var(--paper)", letterSpacing: "0.18em" }}>
        [ FIG.00 / Канал · Telegram ]
      </span>
      <span>
        Подключите бот в Telegram за 60 секунд —{" "}
        <a href="/app/channels/add">пошаговый гид</a>.
      </span>
      <button onClick={() => setOpen(false)} aria-label="Скрыть">
        <Icon.X size={12} />
      </button>
    </div>
  );
}
