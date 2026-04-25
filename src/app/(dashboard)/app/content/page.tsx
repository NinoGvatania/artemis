"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { Icon } from "@/components/Icon";

type Item = { id: string; type: "image" | "video"; prompt: string; createdAt: Date };

export default function ContentPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [type, setType] = useState<"image" | "video">("image");
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!prompt.trim()) return;
    setBusy(true);
    // Stubbed: in real app POST /api/content/generate
    await new Promise((r) => setTimeout(r, 600));
    setItems((it) => [
      { id: crypto.randomUUID(), type, prompt, createdAt: new Date() },
      ...it,
    ]);
    setPrompt("");
    setBusy(false);
  };

  return (
    <>
      <PageHead
        index="A.02 / Контент · BETA"
        title="Content studio."
        subtitle="Генерация изображений и видео по промпту. Все артефакты сохраняются в архив слева."
      />

      <div className="split">
        <aside style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <button className="btn btn-primary" onClick={() => setPrompt("")}>
            <Icon.Plus size={14} /> Новый контент
          </button>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {items.length === 0 ? (
              <div style={{ padding: 24, textAlign: "center", color: "var(--fg-muted)", fontSize: 13 }}>
                Архив пуст
              </div>
            ) : (
              <div className="list">
                {items.map((it) => (
                  <div key={it.id} className="list-row">
                    <span className="avatar">{it.type === "image" ? "Ø" : "▶"}</span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div className="name" style={{ fontSize: 13 }}>
                        {it.prompt.slice(0, 40)}
                        {it.prompt.length > 40 ? "…" : ""}
                      </div>
                      <div className="t-dim" style={{ fontSize: 9 }}>
                        {it.type.toUpperCase()} · {it.createdAt.toLocaleDateString("ru-RU")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        <section className="card" style={{ minHeight: 480, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
            <div style={{ textAlign: "center", maxWidth: 360 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  border: "1.5px solid var(--ink-1000)",
                  borderRadius: "var(--radius-2)",
                  margin: "0 auto 16px",
                  display: "grid",
                  placeItems: "center",
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontSize: 24,
                }}
              >
                ✦
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "0 0 6px" }}>
                Выберите тип контента
              </h2>
              <p style={{ color: "var(--fg-muted)", fontSize: 14, margin: 0 }}>
                Опишите цель в свободной форме. Афина возьмёт стиль из настроек агента.
              </p>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20 }}>
                <button
                  className={`btn ${type === "image" ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setType("image")}
                >
                  <Icon.Image size={14} /> Изображение
                </button>
                <button
                  className={`btn ${type === "video" ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setType("video")}
                >
                  <Icon.Video size={14} /> Видео
                </button>
              </div>
            </div>
          </div>

          <div className="composer">
            <div className="row">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Введите промпт"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit();
                  }
                }}
              />
              <button className="btn btn-accent" onClick={submit} disabled={busy || !prompt.trim()}>
                {busy ? <span className="spinner" /> : <Icon.ArrowRight size={14} />}
              </button>
            </div>
            <div className="hint">
              <span className="kbd">Enter</span> отправить, <span className="kbd">⇧ Enter</span> новая строка
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
