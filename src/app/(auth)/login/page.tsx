import Link from "next/link";

export default function LoginPage() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", background: "var(--bg)" }}>
      {/* left — blueprint plate */}
      <aside
        style={{
          background: "var(--paper-2)",
          borderRight: "1px solid var(--border)",
          padding: 48,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundImage:
            "linear-gradient(to right, var(--border-faint) 1px, transparent 1px),linear-gradient(to bottom, var(--border-faint) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div>
          <div className="t-dim" style={{ marginBottom: 8 }}>[ AUTH · 01 ]</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 56, lineHeight: 1, margin: 0 }}>
            Архитектурная платформа AI‑ассистентов.
          </h1>
          <p style={{ color: "var(--fg-muted)", fontSize: 16, maxWidth: 50 + "ch", marginTop: 16 }}>
            Афина соединяет мессенджеры, CRM и сайт-виджет в единый поток. Всё —
            под одной строгой инженерной диаграммой.
          </p>
        </div>
        <div className="t-dim">© 2026 · Athena · v1.0 · build 18</div>
      </aside>

      {/* right — form */}
      <section style={{ padding: 64, display: "grid", placeItems: "center" }}>
        <div style={{ width: "100%", maxWidth: 360 }}>
          <div className="t-dim" style={{ marginBottom: 8 }}>[ SIGN-IN ]</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, margin: "0 0 24px" }}>
            С возвращением.
          </h2>

          <form style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="field">
              <label className="field-label">Email</label>
              <input className="input" type="email" placeholder="you@company.com" />
            </div>
            <div className="field">
              <label className="field-label">Пароль</label>
              <input className="input" type="password" placeholder="••••••••" />
            </div>
            <button className="btn btn-primary btn-lg" type="submit" style={{ marginTop: 8 }}>
              Войти
            </button>
            <div className="t-dim" style={{ textAlign: "center" }}>
              Нет аккаунта?{" "}
              <Link href="/register" style={{ color: "var(--ferro-700)" }}>
                Зарегистрироваться
              </Link>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
