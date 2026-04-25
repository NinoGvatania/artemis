"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Icon } from "@/components/Icon";

type Broadcast = { id: string; channel: string; message: string; active: boolean };

function NumberStepper({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <span className="t-dim" style={{ fontSize: 9 }}>{label}</span>
      <div style={{ display: "flex", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-1)", overflow: "hidden" }}>
        <button
          onClick={() => onChange(Math.max(0, value - 1))}
          style={{ width: 28, height: 30, background: "var(--bg)", border: 0, cursor: "pointer" }}
        >
          −
        </button>
        <span
          className="tabular"
          style={{
            width: 36,
            display: "grid",
            placeItems: "center",
            borderLeft: "1px solid var(--border)",
            borderRight: "1px solid var(--border)",
            fontFamily: "var(--font-mono)",
            fontSize: 13,
          }}
        >
          {value}
        </span>
        <button
          onClick={() => onChange(value + 1)}
          style={{ width: 28, height: 30, background: "var(--bg)", border: 0, cursor: "pointer" }}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function BroadcastsPage() {
  const [list, setList] = useState<Broadcast[]>([]);
  const [open, setOpen] = useState(false);

  // form
  const [active, setActive] = useState(true);
  const [channel, setChannel] = useState("");
  const [tab, setTab] = useState<"manual" | "ai">("manual");
  const [message, setMessage] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [from, setFrom] = useState({ d: 0, h: 1, m: 0 });
  const [to, setTo] = useState({ d: 0, h: 0, m: 0 });
  const [allowedTime, setAllowedTime] = useState(false);

  const create = () => {
    setList((l) => [
      ...l,
      {
        id: crypto.randomUUID(),
        channel: channel || "—",
        message: tab === "manual" ? message : `[AI] ${aiPrompt}`,
        active,
      },
    ]);
    setOpen(false);
    setMessage("");
    setAiPrompt("");
  };

  return (
    <>
      <PageHead
        index="A.08 / Broadcasts"
        title="Рассылки."
        subtitle="Отправляются автоматически — но только если задача агента не выполнена и диалог не на паузе."
        actions={
          <button className="btn btn-primary" onClick={() => setOpen(true)}>
            <Icon.Plus size={14} /> Добавить рассылку
          </button>
        }
      />

      {list.length === 0 ? (
        <EmptyState
          glyph="✉"
          title="У вас пока нет рассылок"
          description="Настройте автоответ или follow‑up, который будет уходить через N минут после последнего сообщения клиента."
          action={
            <button className="btn btn-primary" onClick={() => setOpen(true)}>
              <Icon.Plus size={14} /> Добавить
            </button>
          }
        />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
          {list.map((b) => (
            <div key={b.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span className={`badge badge-${b.active ? "active" : "paused"}`}>
                  <span className="badge-dot" />
                  {b.active ? "Active" : "Paused"}
                </span>
                <span className="t-dim">CHN · {b.channel}</span>
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.5 }}>{b.message}</div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Добавить рассылку"
        index="A.08.new"
        width={640}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setOpen(false)}>Отмена</button>
            <button className="btn btn-accent" onClick={create}>
              <Icon.Check size={14} /> Сохранить
            </button>
          </>
        }
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" className="toggle" checked={active} onChange={(e) => setActive(e.target.checked)} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--fg-muted)" }}>
              {active ? "Активный" : "Выключен"}
            </span>
          </label>
        </div>

        <div className="field" style={{ marginBottom: 16 }}>
          <label className="field-label">Канал</label>
          <select className="select" value={channel} onChange={(e) => setChannel(e.target.value)}>
            <option value="">Выберите канал</option>
            <option value="TG">Telegram · Лидия</option>
            <option value="WA">WhatsApp · Sergei</option>
          </select>
        </div>

        <div className="tabs" style={{ marginBottom: 12 }}>
          <button className={`tab ${tab === "manual" ? "active" : ""}`} onClick={() => setTab("manual")}>
            Написать самому
          </button>
          <button className={`tab ${tab === "ai" ? "active" : ""}`} onClick={() => setTab("ai")}>
            Сгенерировать ИИ
          </button>
        </div>

        {tab === "manual" ? (
          <div className="field" style={{ marginBottom: 16 }}>
            <label className="field-label">Сообщение</label>
            <textarea
              className="textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Здравствуйте, всё ли в порядке с вашим заказом?"
            />
          </div>
        ) : (
          <div className="field" style={{ marginBottom: 16 }}>
            <label className="field-label">Промт для ИИ</label>
            <textarea
              className="textarea"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Сделай follow-up, упомяни промокод PERSIST10."
            />
            <button className="btn btn-secondary btn-sm" style={{ marginTop: 8, alignSelf: "flex-start" }}>
              <Icon.Sparkle size={12} /> Сгенерировать
            </button>
          </div>
        )}

        <button className="btn btn-secondary btn-sm" style={{ marginBottom: 16, color: "var(--ferro-700)" }}>
          <Icon.Paperclip size={12} /> Upload files
        </button>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, marginBottom: 16 }}>
          <div className="t-dim" style={{ marginBottom: 8 }}>Задержка с момента последнего сообщения</div>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 16, alignItems: "center" }}>
            <span className="kicker">От</span>
            <div style={{ display: "flex", gap: 12 }}>
              <NumberStepper label="Дней" value={from.d} onChange={(d) => setFrom({ ...from, d })} />
              <NumberStepper label="Часов" value={from.h} onChange={(h) => setFrom({ ...from, h })} />
              <NumberStepper label="Минут" value={from.m} onChange={(m) => setFrom({ ...from, m })} />
            </div>
            <span className="kicker">До</span>
            <div style={{ display: "flex", gap: 12 }}>
              <NumberStepper label="Дней" value={to.d} onChange={(d) => setTo({ ...to, d })} />
              <NumberStepper label="Часов" value={to.h} onChange={(h) => setTo({ ...to, h })} />
              <NumberStepper label="Минут" value={to.m} onChange={(m) => setTo({ ...to, m })} />
            </div>
          </div>
        </div>

        <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <input
            type="checkbox"
            className="toggle"
            checked={allowedTime}
            onChange={(e) => setAllowedTime(e.target.checked)}
          />
          <span style={{ fontSize: 13 }}>Разрешённое время отправки</span>
          <Icon.Help size={12} className="faint" />
        </label>
      </Modal>
    </>
  );
}
