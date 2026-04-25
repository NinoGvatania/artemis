"use client";
import Link from "next/link";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { Icon } from "@/components/Icon";

type ChannelKey =
  | "widget"
  | "instagram"
  | "telegram"
  | "whatsapp"
  | "facebook"
  | "vk"
  | "bitrix24"
  | "amocrm"
  | "hubspot"
  | "api"
  | "avito"
  | "max"
  | "other";

const CHANNELS: { key: ChannelKey; name: string; glyph: string; id: string }[] = [
  { key: "widget", name: "Athena Chat Widget", glyph: "Ⓦ", id: "CHN.01" },
  { key: "telegram", name: "Telegram", glyph: "tg", id: "CHN.02" },
  { key: "whatsapp", name: "WhatsApp", glyph: "wa", id: "CHN.03" },
  { key: "instagram", name: "Instagram", glyph: "ig", id: "CHN.04" },
  { key: "facebook", name: "Facebook", glyph: "fb", id: "CHN.05" },
  { key: "vk", name: "VK", glyph: "vk", id: "CHN.06" },
  { key: "bitrix24", name: "Bitrix24", glyph: "b24", id: "CHN.07" },
  { key: "amocrm", name: "amoCRM", glyph: "amo", id: "CHN.08" },
  { key: "hubspot", name: "HubSpot", glyph: "hs", id: "CHN.09" },
  { key: "api", name: "API", glyph: "{ }", id: "CHN.10" },
  { key: "avito", name: "Avito", glyph: "a", id: "CHN.11" },
  { key: "max", name: "Max", glyph: "M", id: "CHN.12" },
  { key: "other", name: "Другой канал", glyph: "+", id: "CHN.13" },
];

function Stepper({ step }: { step: 1 | 2 | 3 }) {
  const items = [
    { n: 1, label: "Канал" },
    { n: 2, label: "Подключение" },
    { n: 3, label: "Агент" },
  ];
  return (
    <div className="stepper">
      {items.map((it, i) => (
        <div key={it.n} style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className={`step ${step > it.n ? "done" : step === it.n ? "current" : ""}`}>
            <span className="dot">{step > it.n ? <Icon.Check size={12} /> : it.n}</span>
            <span>{it.label}</span>
          </div>
          {i < items.length - 1 && <span className="bar" />}
        </div>
      ))}
    </div>
  );
}

export default function AddChannelPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [channel, setChannel] = useState<ChannelKey | null>(null);
  const [agentName, setAgentName] = useState("");
  const [systemPrompt, setSystemPrompt] = useState(
    "Ты — менеджер Афины. Отвечай вежливо, строго по существу. Если не знаешь ответ — переключи на оператора.",
  );

  return (
    <>
      <PageHead
        index="A.04.add"
        title={
          <>
            <Link href="/app/channels" style={{ color: "var(--fg-muted)", textDecoration: "none", marginRight: 8 }}>
              ←
            </Link>
            Подключить канал
          </>
        }
        subtitle="Три шага: выбрать канал, подключить, настроить AI‑агента."
      />
      <Stepper step={step} />

      {step === 1 && (
        <section>
          <div className="t-dim" style={{ marginBottom: 12 }}>[ STEP 01 / pick-source ]</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {CHANNELS.map((c) => (
              <button
                key={c.key}
                className="tile"
                onClick={() => {
                  setChannel(c.key);
                  setStep(2);
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="icon">{c.glyph}</span>
                  <span className="id">{c.id}</span>
                </div>
                <div className="title">{c.name}</div>
                <div className="desc">Прямое подключение через webhook</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {step === 2 && channel && (
        <section className="card" style={{ maxWidth: 720 }}>
          <div className="t-dim" style={{ marginBottom: 12 }}>[ STEP 02 / connect · {channel.toUpperCase()} ]</div>

          {channel === "telegram" && (
            <>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "0 0 8px" }}>
                Подключите ваш Telegram аккаунт
              </h2>
              <p className="muted" style={{ marginBottom: 16, fontSize: 14 }}>
                Введите <span className="t-mono">@Botfather</span> в поле поиска и выберите бота.
                Нажмите <span className="kbd">Start</span>, чтобы активировать.
              </p>
              <div className="field">
                <label className="field-label">Bot Token</label>
                <input className="input" placeholder="123456:ABC-DEF…" />
              </div>
            </>
          )}

          {channel === "instagram" && (
            <>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "0 0 8px" }}>
                Подключите свой аккаунт Instagram
              </h2>
              <p className="muted" style={{ marginBottom: 12, fontSize: 14 }}>
                Нужен бизнес‑аккаунт Instagram, привязанный к бизнес‑странице Facebook.
              </p>
              <details className="faq-item" style={{ borderBottom: 0 }}>
                <summary style={{ fontSize: 16 }}>
                  Как создать бизнес‑аккаунт в Instagram <span className="toggle-glyph">+</span>
                </summary>
                <div className="answer" style={{ fontSize: 14 }}>
                  В приложении Instagram — Настройки → Аккаунт → Перейти на профессиональный аккаунт.
                  Затем привяжите страницу Facebook.
                </div>
              </details>
              <button className="btn btn-primary" style={{ marginTop: 12 }}>
                Войти в Facebook
              </button>
            </>
          )}

          {channel === "whatsapp" && (
            <>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "0 0 8px" }}>
                WhatsApp Business API
              </h2>
              <p className="muted" style={{ marginBottom: 16, fontSize: 14 }}>
                Введите Phone ID и токен из Meta Business Cloud API.
              </p>
              <div className="field" style={{ marginBottom: 12 }}>
                <label className="field-label">Phone ID</label>
                <input className="input" placeholder="100000000000000" />
              </div>
              <div className="field">
                <label className="field-label">API Token</label>
                <input className="input" placeholder="EAAGm0PX…" />
              </div>
            </>
          )}

          {!["telegram", "instagram", "whatsapp"].includes(channel) && (
            <>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "0 0 8px" }}>
                Подключение «{CHANNELS.find((c) => c.key === channel)?.name}»
              </h2>
              <p className="muted" style={{ marginBottom: 16, fontSize: 14 }}>
                Заполните параметры подключения. Точные поля зависят от провайдера.
              </p>
              <div className="field" style={{ marginBottom: 12 }}>
                <label className="field-label">Endpoint URL</label>
                <input className="input" placeholder="https://…" />
              </div>
              <div className="field">
                <label className="field-label">API Key</label>
                <input className="input" placeholder="••••" />
              </div>
            </>
          )}

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 24 }}>
            <button className="btn btn-ghost" onClick={() => setStep(1)}>
              <Icon.ArrowLeft size={14} /> Назад
            </button>
            <button className="btn btn-secondary" onClick={() => setStep(3)}>
              Пропустить
            </button>
            <button className="btn btn-primary" onClick={() => setStep(3)}>
              Далее <Icon.ArrowRight size={14} />
            </button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="card" style={{ maxWidth: 720 }}>
          <div className="t-dim" style={{ marginBottom: 12 }}>[ STEP 03 / agent-setup ]</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "0 0 16px" }}>
            Настройка AI‑агента
          </h2>

          <div className="field" style={{ marginBottom: 16 }}>
            <label className="field-label">Имя агента</label>
            <input
              className="input"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              placeholder="Лидия"
            />
            <div className="field-help">Личное имя — Лидия, Sergei, Майя — а не «Агент №1».</div>
          </div>

          <div className="field" style={{ marginBottom: 16 }}>
            <label className="field-label">Системный промт</label>
            <textarea
              className="textarea"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={6}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="field">
              <label className="field-label">База знаний</label>
              <select className="select">
                <option>— нет —</option>
                <option>Каталог продуктов</option>
              </select>
            </div>
            <div className="field">
              <label className="field-label">Активные таблицы</label>
              <select className="select">
                <option>— нет —</option>
                <option>Прайс‑лист</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 24 }}>
            <button className="btn btn-ghost" onClick={() => setStep(2)}>
              <Icon.ArrowLeft size={14} /> Назад
            </button>
            <Link href="/app/channels" className="btn btn-accent">
              <Icon.Check size={14} /> Подключить
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
