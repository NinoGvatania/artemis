"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { MetricCard } from "@/components/ui/MetricCard";
import { Icon } from "@/components/Icon";
import { formatNumber } from "@/lib/utils";

type Period = "12m" | "30d" | "7d" | "24h";

const PERIOD_LABELS: Record<Period, string> = {
  "12m": "12 месяцев",
  "30d": "30 дней",
  "7d": "7 дней",
  "24h": "24 часа",
};

export default function StatisticsPage() {
  const [period, setPeriod] = useState<Period>("7d");
  const [agent, setAgent] = useState<string>("all");

  // Mock metrics — wire to /api/statistics in production.
  const m = {
    sentTotal: 0,
    sentAi: 0,
    humanDialogs: 0,
    totalDialogs: 0,
    broadcastsSent: 0,
    broadcastsAi: 0,
    completed: 0,
    completedPct: 0,
  };

  return (
    <>
      <PageHead
        index="A.01 / Статистика"
        title="Statistics."
        subtitle="Метрики кампании AI-ассистента. Хайлайны слева, разрезы справа."
        actions={
          <>
            <div className="chip-group">
              {(Object.keys(PERIOD_LABELS) as Period[]).map((p) => (
                <button key={p} className={p === period ? "active" : ""} onClick={() => setPeriod(p)}>
                  {PERIOD_LABELS[p]}
                </button>
              ))}
            </div>
            <button className="btn btn-secondary btn-sm">
              <Icon.Calendar size={14} /> Выбрать даты
            </button>
            <select
              className="select"
              value={agent}
              onChange={(e) => setAgent(e.target.value)}
              style={{ width: 200, height: 32, fontSize: 12 }}
            >
              <option value="all">Все агенты</option>
              <option value="lidiya">AGT.001 · Лидия</option>
              <option value="sergei">AGT.002 · Sergei</option>
            </select>
          </>
        }
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 16 }}>
        <MetricCard label="Сообщений всего" value={formatNumber(m.sentTotal)} foot="за период" />
        <MetricCard label="ИИ‑сгенерировано" value={formatNumber(m.sentAi)} foot="auto" />
        <MetricCard label="С участием человека" value={formatNumber(m.humanDialogs)} foot="manual" />
        <MetricCard label="Всего диалогов" value={formatNumber(m.totalDialogs)} foot="dialogs" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
        <MetricCard label="Рассылок отправлено" value={formatNumber(m.broadcastsSent)} foot="broadcasts" />
        <MetricCard label="ИИ‑рассылок" value={formatNumber(m.broadcastsAi)} foot="auto" />
        <MetricCard label="Задачи выполнены" value={formatNumber(m.completed)} foot="solved" />
        <MetricCard label="Процент выполнения" value={`${m.completedPct}`} unit="%" foot="conversion" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <section className="card">
          <div className="section-head" style={{ marginBottom: 16 }}>
            <span className="index">[ A.01.A ]</span>
            <span className="title" style={{ fontSize: 22 }}>Запросы</span>
          </div>
          <div className="empty" style={{ padding: 32 }}>
            <div className="glyph">?</div>
            <h3 className="title">Нет данных</h3>
            <p className="desc">Запросы пользователей появятся здесь после первых диалогов.</p>
          </div>
        </section>

        <section className="card">
          <div className="section-head" style={{ marginBottom: 16 }}>
            <span className="index">[ A.01.B ]</span>
            <span className="title" style={{ fontSize: 22 }}>Топ каналов</span>
          </div>
          <div className="empty" style={{ padding: 32 }}>
            <div className="glyph">Ø</div>
            <h3 className="title">Нет данных</h3>
            <p className="desc">Подключите канал, чтобы увидеть распределение трафика.</p>
          </div>
        </section>
      </div>
    </>
  );
}
