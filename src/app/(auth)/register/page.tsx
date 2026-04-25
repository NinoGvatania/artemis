import Link from "next/link";

export default function RegisterPage() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", background: "var(--bg)" }}>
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
          <div className="t-dim" style={{ marginBottom: 8 }}>[ AUTH · 02 ]</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 56, lineHeight: 1, margin: 0 }}>
            Запустите AI‑ассистента за минуту.
          </h1>
          <p style={{ color: "var(--fg-muted)", fontSize: 16, maxWidth: 50 + "ch", marginTop: 16 }}>
            Бесплатно — 100 сообщений в месяц. Без карты, без скрытых лимитов.
          </p>
        </div>
        <div className="t-dim">© 2026 · Athena · v1.0 · build 18</div>
      </aside>

      <section style={{ padding: 64, display: "grid", placeItems: "center" }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <div className="t-dim" style={{ marginBottom: 8 }}>[ SIGN-UP ]</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, margin: "0 0 24px" }}>
            Создайте аккаунт.
          </h2>

          <form style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="field">
              <label className="field-label">Имя организации</label>
              <input className="input" placeholder="Athena AI" />
            </div>
            <div className="field">
              <label className="field-label">Email</label>
              <input className="input" type="email" placeholder="you@company.com" />
            </div>
            <div className="field">
              <label className="field-label">Пароль</label>
              <input className="input" type="password" placeholder="не короче 8 символов" />
            </div>
            <button className="btn btn-accent btn-lg" type="submit" style={{ marginTop: 8 }}>
              Зарегистрироваться
            </button>
            <div className="t-dim" style={{ textAlign: "center" }}>
              Уже есть аккаунт?{" "}
              <Link href="/login" style={{ color: "var(--ferro-700)" }}>
                Войти
              </Link>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
