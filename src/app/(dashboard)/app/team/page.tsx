"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Icon } from "@/components/Icon";

type Member = { id: string; email: string; role: "ADMIN" | "OPERATOR" | "VIEWER"; name?: string };

export default function TeamPage() {
  const [members, setMembers] = useState<Member[]>([
    { id: "u1", email: "demo@athena.ai", role: "ADMIN", name: "Demo Owner" },
  ]);
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Member["role"]>("OPERATOR");

  const filtered = members.filter((m) =>
    filter ? m.email.toLowerCase().includes(filter.toLowerCase()) : true,
  );

  const invite = () => {
    if (!email.trim()) return;
    setMembers((mm) => [...mm, { id: crypto.randomUUID(), email, role }]);
    setEmail("");
    setOpen(false);
  };

  return (
    <>
      <PageHead
        index="A.09 / Team"
        title="Команда."
        subtitle="Администраторы, операторы и наблюдатели — каждый со своей областью доступа."
        actions={
          <button className="btn btn-primary" onClick={() => setOpen(true)}>
            <Icon.Plus size={14} /> Добавить сотрудника
          </button>
        }
      />

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <div className="search" style={{ width: 320 }}>
          <Icon.Search size={12} />
          <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Поиск по email" />
        </div>
      </div>

      {members.length === 0 ? (
        <EmptyState glyph="👥" title="В команде только вы" />
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Email</th>
                <th style={{ width: 160 }}>Роль</th>
                <th style={{ width: 120 }}>Статус</th>
                <th style={{ width: 80 }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span
                      className="avatar"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "var(--radius-full)",
                        background: "var(--ink-1000)",
                        color: "var(--paper)",
                        display: "grid",
                        placeItems: "center",
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        fontSize: 13,
                      }}
                    >
                      {m.email.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      {m.name && <div style={{ fontWeight: 500 }}>{m.name}</div>}
                      <div className="muted" style={{ fontSize: 12 }}>{m.email}</div>
                    </div>
                  </td>
                  <td>
                    <span className="badge">
                      <span className="badge-dot" /> {m.role}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-active">
                      <span className="badge-dot" /> Active
                    </span>
                  </td>
                  <td>
                    <button className="icon-btn"><Icon.More size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Пригласить сотрудника"
        index="A.09.invite"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setOpen(false)}>Отмена</button>
            <button className="btn btn-accent" onClick={invite} disabled={!email.trim()}>
              <Icon.Mail size={14} /> Отправить приглашение
            </button>
          </>
        }
      >
        <div className="field" style={{ marginBottom: 16 }}>
          <label className="field-label">Email</label>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
          />
        </div>
        <div className="field" style={{ marginBottom: 16 }}>
          <label className="field-label">Роль</label>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {(["ADMIN", "OPERATOR", "VIEWER"] as const).map((r) => (
              <label key={r} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                <input type="radio" className="radio" checked={role === r} onChange={() => setRole(r)} />
                {r}
              </label>
            ))}
          </div>
        </div>
        <div className="field">
          <label className="field-label">Доступ к каналам</label>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {["Telegram · Лидия", "WhatsApp · Sergei"].map((c) => (
              <label key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                <input type="checkbox" className="check" defaultChecked /> {c}
              </label>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
}
