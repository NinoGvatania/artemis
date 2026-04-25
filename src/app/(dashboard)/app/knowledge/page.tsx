"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Icon } from "@/components/Icon";

type KB = { id: string; name: string; documents: number; createdAt: Date };

export default function KnowledgePage() {
  const [bases, setBases] = useState<KB[]>([]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const create = () => {
    if (!name.trim()) return;
    setBases((b) => [
      ...b,
      {
        id: crypto.randomUUID(),
        name,
        documents: text ? 1 : 0,
        createdAt: new Date(),
      },
    ]);
    setName("");
    setText("");
    setOpen(false);
  };

  return (
    <>
      <PageHead
        index="A.06 / Knowledge"
        title="Базы знаний."
        subtitle="Создайте базу знаний и используйте её как шаблон при подключении новых каналов."
        actions={
          <button className="btn btn-primary" onClick={() => setOpen(true)}>
            <Icon.Plus size={14} /> Новая база знаний
          </button>
        }
      />

      {bases.length === 0 ? (
        <EmptyState
          glyph="📕"
          title="У вас ещё нет баз знаний"
          description="Загрузите PDF, TXT, DOCX или впишите вручную — AI будет использовать это при RAG‑поиске."
          action={
            <button className="btn btn-primary" onClick={() => setOpen(true)}>
              <Icon.Plus size={14} /> Создать
            </button>
          }
        />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {bases.map((b) => (
            <div key={b.id} className="card">
              <div className="t-dim" style={{ marginBottom: 8 }}>KB · {b.id.slice(0, 6).toUpperCase()}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, margin: "0 0 8px" }}>{b.name}</h3>
              <div className="muted" style={{ fontSize: 13 }}>
                {b.documents} документ{b.documents === 1 ? "" : "ов"}
              </div>
              <hr className="rule-faint" style={{ margin: "12px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="badge badge-active"><span className="badge-dot" /> Indexed</span>
                <span className="t-dim">{b.createdAt.toLocaleDateString("ru-RU")}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Новая база знаний"
        index="A.06.new"
        width={560}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setOpen(false)}>Отмена</button>
            <button className="btn btn-accent" onClick={create} disabled={!name.trim()}>
              <Icon.Check size={14} /> Создать
            </button>
          </>
        }
      >
        <div className="field" style={{ marginBottom: 16 }}>
          <label className="field-label">Название</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Каталог продуктов 2026"
          />
        </div>
        <div className="field" style={{ marginBottom: 16 }}>
          <label className="field-label">Загрузка документов</label>
          <div
            style={{
              border: "1px dashed var(--border-strong)",
              borderRadius: "var(--radius-2)",
              padding: 24,
              textAlign: "center",
              color: "var(--fg-muted)",
              fontSize: 13,
            }}
          >
            <Icon.Upload size={20} style={{ marginBottom: 8 }} /> <br />
            Перетащите PDF / TXT / DOCX или <a href="#" style={{ color: "var(--ferro-700)" }}>выберите файлы</a>
          </div>
        </div>
        <div className="field">
          <label className="field-label">Или впишите текст вручную</label>
          <textarea
            className="textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Любая информация — она будет автоматически разбита на чанки и проиндексирована."
          />
        </div>
      </Modal>
    </>
  );
}
