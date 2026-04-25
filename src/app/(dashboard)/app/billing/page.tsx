"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { Modal } from "@/components/ui/Modal";
import { Icon } from "@/components/Icon";
import { formatDateRange } from "@/lib/utils";

const PLANS = [
  { id: "free", name: "Бесплатный", price: "$0", quota: "100 сообщений", note: "для теста" },
  { id: "start", name: "Start", price: "$60 / мес", quota: "1500 сообщений", note: "малый бизнес" },
  { id: "business", name: "Business", price: "$99 / мес", quota: "3000 сообщений", note: "рекомендовано" },
  { id: "enterprise", name: "Enterprise", price: "Custom", quota: "3000+", note: "обсудим" },
];

export default function BillingPage() {
  const [open, setOpen] = useState(false);

  const used = 0;
  const total = 100;
  const periodStart = new Date(2026, 3, 25);
  const periodEnd = new Date(2026, 4, 25);

  return (
    <>
      <PageHead
        index="A.10 / Billing"
        title="Платежи."
        subtitle="Тариф, использование и история. Чек на каждый период скачивается в один клик."
      />

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24 }}>
          <div>
            <div className="t-dim" style={{ marginBottom: 8 }}>[ A.10.A / current ]</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, margin: 0 }}>Бесплатный</h2>
              <span className="badge badge-active">
                <span className="badge-dot" /> Активный
              </span>
            </div>
            <div className="muted" style={{ fontSize: 14 }}>
              $0 — следующий платёж {periodEnd.toLocaleDateString("ru-RU")}
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => setOpen(true)}>
            <Icon.Sparkle size={14} /> Обновить тариф
          </button>
        </div>

        <hr className="rule-faint" style={{ margin: "20px 0" }} />

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span className="kicker">Запросы по тарифу</span>
            <span className="t-mono" style={{ fontSize: 12 }}>
              <span className="tabular">{used}</span> / <span className="tabular">{total}</span>
            </span>
          </div>
          <div style={{ height: 6, background: "var(--bg-sunken)", borderRadius: "var(--radius-1)", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                width: `${(used / total) * 100}%`,
                background: "var(--ferro-500)",
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <button style={{ background: "none", border: 0, padding: 0, color: "var(--rust-500)", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
            Отменить подписку
          </button>
        </div>
      </div>

      <section className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: 20, borderBottom: "1px solid var(--border)" }}>
          <div className="t-dim">[ A.10.B / history ]</div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, margin: "4px 0 0" }}>
            История использования
          </h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Период</th>
              <th>Тариф</th>
              <th className="tabular">Разрешено</th>
              <th className="tabular">Использовано</th>
              <th className="tabular">Осталось</th>
              <th className="tabular">Свыше</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="tabular">{formatDateRange(periodStart, periodEnd)}</td>
              <td>Бесплатный</td>
              <td className="tabular">100</td>
              <td className="tabular">0</td>
              <td className="tabular">100</td>
              <td className="tabular">0</td>
            </tr>
          </tbody>
        </table>
      </section>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Тарифные планы"
        index="A.10.upgrade"
        width={760}
      >
        <div className="pricing">
          <div className="pricing-row head">
            <div className="pricing-cell">План</div>
            <div className="pricing-cell">Стоимость</div>
            <div className="pricing-cell">Лимит</div>
            <div className="pricing-cell">Действие</div>
          </div>
          {PLANS.map((p) => (
            <div className="pricing-row feat" key={p.id}>
              <div className="pricing-cell">
                {p.name}
                <div className="t-dim" style={{ marginTop: 4 }}>{p.note}</div>
              </div>
              <div className="pricing-cell tabular" style={{ fontFamily: "var(--font-mono)" }}>{p.price}</div>
              <div className="pricing-cell">{p.quota}</div>
              <div className="pricing-cell">
                <button className={`btn ${p.id === "business" ? "btn-accent" : "btn-secondary"} btn-sm`}>
                  Перейти
                </button>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
