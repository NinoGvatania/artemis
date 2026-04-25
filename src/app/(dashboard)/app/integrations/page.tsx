"use client";
import { PageHead } from "@/components/ui/PageHead";

type Card = { id: string; name: string; glyph: string; ref: string };

const AVAILABLE: Card[] = [
  { id: "amocrm", name: "amoCRM", glyph: "amo", ref: "INT.01" },
  { id: "getcourse", name: "GetCourse", glyph: "gc", ref: "INT.02" },
  { id: "bitrix24", name: "Битрикс24", glyph: "b24", ref: "INT.03" },
  { id: "hubspot", name: "HubSpot", glyph: "hs", ref: "INT.04" },
  { id: "yclients", name: "yclients", glyph: "yc", ref: "INT.05" },
];

const REQUESTABLE: Card[] = [
  { id: "retailcrm", name: "RetailCRM", glyph: "r", ref: "REQ.01" },
  { id: "megaplan", name: "Мегаплан", glyph: "м", ref: "REQ.02" },
  { id: "planfix", name: "Planfix", glyph: "pf", ref: "REQ.03" },
];

function Tile({ c, action }: { c: Card; action: { label: string; variant: "primary" | "secondary" } }) {
  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span
          style={{
            width: 48,
            height: 48,
            borderRadius: "var(--radius-2)",
            border: "1px solid var(--border-strong)",
            background: "var(--paper-2)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 22,
          }}
        >
          {c.glyph}
        </span>
        <span className="t-dim">{c.ref}</span>
      </div>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, margin: 0 }}>{c.name}</h3>
      <p className="muted" style={{ fontSize: 13, margin: 0, lineHeight: 1.45 }}>
        Интеграция Афина ИИ с {c.name}.
      </p>
      <button className={`btn btn-${action.variant}`} style={{ width: "100%", marginTop: 4 }}>
        {action.label}
      </button>
    </div>
  );
}

export default function IntegrationsPage() {
  return (
    <>
      <PageHead
        index="A.07 / Integrations"
        title="Integrations."
        subtitle="Подключите CRM, чтобы AI‑агент работал с реальными данными."
      />

      <section style={{ marginBottom: 48 }}>
        <div className="t-dim" style={{ marginBottom: 12 }}>[ A.07.A / available ]</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {AVAILABLE.map((c) => (
            <Tile key={c.id} c={c} action={{ label: "Подключить", variant: "primary" }} />
          ))}
        </div>
      </section>

      <section>
        <div className="t-dim" style={{ marginBottom: 4 }}>[ A.07.B / on-request ]</div>
        <p className="muted" style={{ fontSize: 14, marginBottom: 16, maxWidth: 60 + "ch" }}>
          Сейчас этой интеграции нет, но вы можете оставить запрос — мы учтём его при планировании.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {REQUESTABLE.map((c) => (
            <Tile key={c.id} c={c} action={{ label: "Запрос", variant: "secondary" }} />
          ))}
        </div>
      </section>
    </>
  );
}
