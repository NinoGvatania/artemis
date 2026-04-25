"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/Icon";

type Row = {
  id: string;
  name: string;
  type: "google_sheets" | "csv";
  active: boolean;
  syncedAt?: string;
};

export default function TablesPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [filter, setFilter] = useState("");

  const filtered = rows.filter((r) =>
    filter ? r.name.toLowerCase().includes(filter.toLowerCase()) : true,
  );
  const activeCount = rows.filter((r) => r.active).length;

  const toggle = (id: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));

  return (
    <>
      <PageHead
        index="A.05 / Tables"
        title={`Таблицы (${rows.length})`}
        subtitle="Google Sheets и CSV — данные, которые AI‑агент использует при ответах."
        actions={
          <>
            <button
              className="btn btn-primary"
              onClick={() =>
                setRows((rs) => [
                  ...rs,
                  {
                    id: crypto.randomUUID(),
                    name: "Прайс‑лист 2026",
                    type: "google_sheets",
                    active: true,
                    syncedAt: new Date().toISOString(),
                  },
                ])
              }
            >
              <Icon.Plus size={14} /> Загрузить Google Таблицу
            </button>
            <button
              className="btn btn-secondary"
              onClick={() =>
                setRows((rs) => [
                  ...rs,
                  {
                    id: crypto.randomUUID(),
                    name: "stock.csv",
                    type: "csv",
                    active: true,
                    syncedAt: new Date().toISOString(),
                  },
                ])
              }
            >
              <Icon.Upload size={14} /> Загрузить CSV
            </button>
          </>
        }
      />

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <div className="search" style={{ width: 320 }}>
          <Icon.Search size={12} />
          <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Поиск таблиц" />
        </div>
        <span className="t-dim" style={{ alignSelf: "center" }}>
          Активных: {activeCount} / {rows.length}
        </span>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          glyph="▦"
          title="Таблиц пока нет"
          description="Загрузите Google Sheets по ссылке или CSV‑файл — AI начнёт использовать их в ответах."
        />
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>Активная</th>
                <th>Название таблицы</th>
                <th style={{ width: 140 }}>Тип файла</th>
                <th style={{ width: 200 }}>Синхронизация</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <input
                      type="checkbox"
                      className="toggle"
                      checked={r.active}
                      onChange={() => toggle(r.id)}
                    />
                  </td>
                  <td style={{ fontWeight: 500 }}>{r.name}</td>
                  <td>
                    <span className="badge">
                      <span className="badge-dot" />
                      {r.type === "google_sheets" ? "Google Sheets" : "CSV"}
                    </span>
                  </td>
                  <td className="tabular" style={{ color: "var(--fg-muted)", fontSize: 12 }}>
                    {r.syncedAt ? new Date(r.syncedAt).toLocaleString("ru-RU") : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
