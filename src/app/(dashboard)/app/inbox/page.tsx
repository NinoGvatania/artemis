"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { Icon } from "@/components/Icon";

type Dialog = {
  id: string;
  name: string;
  channel: string;
  preview: string;
  time: string;
  aiPaused: boolean;
  taskCompleted: boolean;
  messages: { role: "user" | "ai" | "operator"; text: string; time: string }[];
};

const SAMPLE_DIALOGS: Dialog[] = [
  {
    id: "d1",
    name: "Анна Петрова",
    channel: "TG",
    preview: "Здравствуйте, хочу записаться на консультацию",
    time: "14:32",
    aiPaused: false,
    taskCompleted: false,
    messages: [
      { role: "user", text: "Здравствуйте, хочу записаться на консультацию.", time: "14:30" },
      { role: "ai", text: "Здравствуйте, Анна! Подскажите, какой день вам удобен?", time: "14:32" },
    ],
  },
  {
    id: "d2",
    name: "Игорь",
    channel: "WA",
    preview: "Цена за месяц подписки?",
    time: "13:11",
    aiPaused: true,
    taskCompleted: false,
    messages: [
      { role: "user", text: "Цена за месяц подписки?", time: "13:10" },
      { role: "operator", text: "Передаю на оператора, момент.", time: "13:11" },
    ],
  },
  {
    id: "d3",
    name: "Site Visitor #4071",
    channel: "WGT",
    preview: "Спасибо!",
    time: "12:48",
    aiPaused: false,
    taskCompleted: true,
    messages: [
      { role: "user", text: "Где скачать прайс?", time: "12:45" },
      { role: "ai", text: "Прайс отправил в личные сообщения. Готов помочь дальше.", time: "12:46" },
      { role: "user", text: "Спасибо!", time: "12:48" },
    ],
  },
];

export default function InboxPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  const [composerText, setComposerText] = useState("");

  const filtered = SAMPLE_DIALOGS.filter((d) =>
    filter ? d.name.toLowerCase().includes(filter.toLowerCase()) : true,
  );
  const selected = filtered.find((d) => d.id === selectedId) ?? null;

  return (
    <>
      <PageHead
        index="A.03 / Inbox"
        title="Inbox."
        subtitle="Все диалоги по всем каналам. Авто‑ответы AI, ручные вмешательства, статусы задач."
      />

      <div className="split-3">
        {/* Column 1: dialogs list */}
        <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
          <div style={{ padding: 12, borderBottom: "1px solid var(--border)", display: "flex", gap: 8 }}>
            <div className="search" style={{ flex: 1 }}>
              <Icon.Search size={12} />
              <input
                placeholder="Поиск диалогов"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
              <span className="slash">/</span>
            </div>
            <button className="icon-btn" aria-label="Фильтры">
              <Icon.Filter size={14} />
            </button>
          </div>
          <div style={{ padding: "8px 16px", color: "var(--fg-muted)", fontSize: 12 }}>
            Найдено диалогов: <span className="tabular">{filtered.length}</span>
          </div>
          <div className="list" style={{ overflowY: "auto", flex: 1 }}>
            {filtered.map((d) => (
              <button
                key={d.id}
                className={`list-row${selectedId === d.id ? " active" : ""}`}
                onClick={() => setSelectedId(d.id)}
                style={{ all: "unset", display: "grid", gridTemplateColumns: "36px 1fr auto", gap: 12, padding: "12px 16px", alignItems: "center", borderBottom: "1px solid var(--border-faint)", cursor: "pointer", background: selectedId === d.id ? "var(--ferro-50)" : undefined }}
              >
                <span className="avatar" style={{ width: 36, height: 36, borderRadius: "var(--radius-full)", background: "var(--ink-1000)", color: "var(--paper)", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 16 }}>
                  {d.name.charAt(0)}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div className="name" style={{ display: "flex", gap: 6, alignItems: "baseline" }}>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{d.name}</span>
                    <span className="badge" style={{ height: 16, fontSize: 9 }}>
                      {d.channel}
                    </span>
                  </div>
                  <div className="preview">{d.preview}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
                  <span className="time">{d.time}</span>
                  {d.aiPaused && (
                    <span className="badge badge-paused" style={{ height: 16, fontSize: 9 }}>
                      <span className="badge-dot" /> Pause
                    </span>
                  )}
                  {d.taskCompleted && (
                    <span className="badge badge-active" style={{ height: 16, fontSize: 9 }}>
                      <span className="badge-dot" /> OK
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--border)", padding: 12 }}>
            <button className="btn btn-secondary btn-sm" style={{ width: "100%" }}>
              <Icon.Channel size={14} /> Мультивыбор чатов
            </button>
          </div>
        </div>

        {/* Column 2: chat */}
        <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
          {!selected ? (
            <div style={{ flex: 1, display: "grid", placeItems: "center", color: "var(--fg-faint)" }}>
              <div style={{ textAlign: "center" }}>
                <div className="t-dim" style={{ marginBottom: 8 }}>[ A.03 / no-selection ]</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 28 }}>Выберите диалог</div>
              </div>
            </div>
          ) : (
            <>
              <div
                style={{
                  padding: "12px 16px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span className="avatar" style={{ width: 32, height: 32, borderRadius: "var(--radius-full)", background: "var(--ink-1000)", color: "var(--paper)", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                  {selected.name.charAt(0)}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{selected.name}</div>
                  <div className="t-dim">CHN · {selected.channel} · DLG.{selected.id.toUpperCase()}</div>
                </div>
                <button className="btn btn-ghost btn-sm">
                  {selected.aiPaused ? <Icon.Play size={14} /> : <Icon.Pause size={14} />}
                  {selected.aiPaused ? "Возобновить AI" : "Пауза AI"}
                </button>
                <button className="btn btn-secondary btn-sm">
                  <Icon.Check size={14} /> Задача выполнена
                </button>
              </div>

              <div className="chat-stream">
                {selected.messages.map((m, i) => (
                  <div key={i} className={`bubble ${m.role}`}>
                    <div>{m.text}</div>
                    <div className="meta">
                      <span>{m.role.toUpperCase()}</span>
                      <span>· {m.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="composer">
                <div className="row">
                  <button className="icon-btn" aria-label="Прикрепить">
                    <Icon.Paperclip size={14} />
                  </button>
                  <textarea
                    value={composerText}
                    onChange={(e) => setComposerText(e.target.value)}
                    placeholder="Введите сообщение"
                  />
                  <button className="btn btn-primary" disabled={!composerText.trim()}>
                    <Icon.ArrowRight size={14} /> Отправить
                  </button>
                </div>
                <div className="hint">
                  <span className="kbd">Enter</span> отправить, <span className="kbd">⇧ Enter</span> /{" "}
                  <span className="kbd">⌃ Enter</span> новая строка
                </div>
              </div>
            </>
          )}
        </div>

        {/* Column 3: contact info */}
        <aside style={{ padding: 20, overflowY: "auto" }}>
          <div className="t-dim" style={{ marginBottom: 12 }}>[ A.03.C / contact ]</div>
          {selected ? (
            <>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, margin: "0 0 4px" }}>
                {selected.name}
              </h3>
              <div className="t-dim" style={{ marginBottom: 16 }}>
                {selected.channel} · since 2026‑04‑20
              </div>

              <div className="agent-metrics" style={{ marginBottom: 16 }}>
                <div className="agent-metric">
                  <div className="label">Tasks</div>
                  <div className="value">{selected.messages.filter((m) => m.role === "user").length}</div>
                </div>
                <div className="agent-metric">
                  <div className="label">AI replies</div>
                  <div className="value">{selected.messages.filter((m) => m.role === "ai").length}</div>
                </div>
                <div className="agent-metric">
                  <div className="label">Op</div>
                  <div className="value">{selected.messages.filter((m) => m.role === "operator").length}</div>
                </div>
              </div>

              <hr className="rule-faint" style={{ margin: "16px 0" }} />
              <div className="t-dim" style={{ marginBottom: 8 }}>Tags</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <span className="badge badge-info">
                  <span className="badge-dot" /> Lead
                </span>
                {selected.taskCompleted && (
                  <span className="badge badge-active">
                    <span className="badge-dot" /> Resolved
                  </span>
                )}
              </div>
            </>
          ) : (
            <div className="t-dim">Карточка контакта появится после выбора диалога.</div>
          )}
        </aside>
      </div>
    </>
  );
}
