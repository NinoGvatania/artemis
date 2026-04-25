"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";

const Q1 = [
  { id: "tg", label: "Telegram" },
  { id: "wa", label: "WhatsApp" },
  { id: "ig", label: "Instagram" },
  { id: "site", label: "Сайт‑чат" },
  { id: "multi", label: "Несколько каналов" },
];
const Q2 = ["До 10", "10–30", "30–100", "100+"];
const Q3 = [
  "Просто протестировать",
  "Настроить обработку заявок самостоятельно",
  "Встроить ИИ в текущие процессы",
  "Передать настройку специалистам",
];
const Q4 = ["amoCRM", "Битрикс24", "GetCourse", "HubSpot", "Нет CRM", "Другая CRM"];

export function OnboardingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [a, setA] = useState({ q1: "", q2: "", q3: "", q4: "" });
  const [c, setC] = useState({ name: "", email: "", phone: "+7", policy: false, marketing: true });

  if (!open) return null;

  return (
    <div className="overlay">
      <div className="modal" style={{ maxWidth: 640 }}>
        <div className="modal-head">
          <div>
            <div className="t-dim" style={{ marginBottom: 4 }}>
              [ ONB.0{step} / step {step} of 2 ]
            </div>
            <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 32, lineHeight: 1.05 }}>
              {step === 1 ? "Настроим ИИ‑сотрудника в ваш бизнес" : "Контактные данные"}
            </h2>
          </div>
          <button onClick={onClose} className="icon-btn" aria-label="Закрыть">
            <Icon.X size={14} />
          </button>
        </div>

        {/* progress */}
        <div style={{ display: "flex", gap: 4, padding: "0 24px", margin: "12px 0" }}>
          <div style={{ flex: 1, height: 2, background: "var(--ferro-500)" }} />
          <div style={{ flex: 1, height: 2, background: step === 2 ? "var(--ferro-500)" : "var(--border)" }} />
        </div>

        <div className="modal-body" style={{ paddingTop: 12 }}>
          {step === 1 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Question
                index="01"
                label="Где вы сейчас общаетесь с клиентами?"
                options={Q1.map((q) => q.label)}
                value={a.q1}
                onChange={(v) => setA({ ...a, q1: v })}
              />
              <Question
                index="02"
                label="Сколько обращений приходит ежедневно?"
                options={Q2}
                value={a.q2}
                onChange={(v) => setA({ ...a, q2: v })}
              />
              <Question
                index="03"
                label="Что хотите получить от Афины?"
                options={Q3}
                value={a.q3}
                onChange={(v) => setA({ ...a, q3: v })}
              />
              <Question
                index="04"
                label="Используете ли CRM?"
                options={Q4}
                value={a.q4}
                onChange={(v) => setA({ ...a, q4: v })}
              />
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="field">
                <label className="field-label">Имя</label>
                <input className="input" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} />
              </div>
              <div className="field">
                <label className="field-label">Почта</label>
                <input className="input" type="email" value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} />
              </div>
              <div className="field">
                <label className="field-label">Номер телефона</label>
                <input className="input" value={c.phone} onChange={(e) => setC({ ...c, phone: e.target.value })} />
              </div>
              <label style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 13 }}>
                <input type="checkbox" className="check" checked={c.policy} onChange={(e) => setC({ ...c, policy: e.target.checked })} />
                <span>Принимаю политику конфиденциальности</span>
              </label>
              <label style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 13 }}>
                <input type="checkbox" className="check" checked={c.marketing} onChange={(e) => setC({ ...c, marketing: e.target.checked })} />
                <span>Согласие на рассылки и материалы Афины</span>
              </label>
            </div>
          )}
        </div>

        <div className="modal-foot">
          {step === 2 && (
            <button className="btn btn-ghost" onClick={() => setStep(1)}>
              <Icon.ArrowLeft size={14} /> Назад
            </button>
          )}
          {step === 1 ? (
            <button className="btn btn-accent" onClick={() => setStep(2)}>
              Далее <Icon.ArrowRight size={14} />
            </button>
          ) : (
            <button className="btn btn-accent" onClick={onClose} disabled={!c.policy || !c.email}>
              <Icon.Check size={14} /> Записаться
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Question({
  index,
  label,
  options,
  value,
  onChange,
}: {
  index: string;
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="t-dim" style={{ marginBottom: 4 }}>{index}</div>
      <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((o) => (
          <label
            key={o}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 10px",
              border: `1px solid ${value === o ? "var(--ferro-500)" : "var(--border-strong)"}`,
              borderRadius: "var(--radius-1)",
              background: value === o ? "var(--ferro-50)" : "var(--bg)",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            <input type="radio" className="radio" checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
    </div>
  );
}
