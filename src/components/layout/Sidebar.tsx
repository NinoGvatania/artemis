"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";

type NavItem = {
  href: string;
  label: string;
  icon: keyof typeof Icon;
  beta?: boolean;
};

const NAV: NavItem[] = [
  { href: "/app/statistics", label: "Статистика", icon: "Stats" },
  { href: "/app/content", label: "Генерация контента", icon: "Sparkle", beta: true },
  { href: "/app/inbox", label: "Сообщения", icon: "Inbox" },
  { href: "/app/channels", label: "Каналы", icon: "Channel" },
  { href: "/app/tables", label: "Таблицы", icon: "Table" },
  { href: "/app/knowledge", label: "Базы знаний", icon: "Knowledge" },
  { href: "/app/integrations", label: "Интеграции", icon: "Plug" },
  { href: "/app/broadcasts", label: "Рассылки", icon: "Broadcast" },
  { href: "/app/team", label: "Команда", icon: "Team" },
  { href: "/app/billing", label: "Платежи", icon: "Billing" },
];

export function Sidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/app/statistics" className="brand">
        <span className="mark">A</span>
        <span>
          <span className="name">Афина</span>
          <span className="tag">PLATFORM · v1.0</span>
        </span>
      </Link>

      <ul className="nav-list">
        {NAV.map((item) => {
          const ActiveIcon = Icon[item.icon];
          const active = pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <li key={item.href}>
              <Link href={item.href} className={`nav-item${active ? " active" : ""}`}>
                <span className="ico">
                  <ActiveIcon size={16} strokeWidth={1.5} />
                </span>
                <span>{item.label}</span>
                {item.beta && <span className="beta">Beta</span>}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="sidebar-footer">
        <div
          style={{
            border: "1px solid var(--border-strong)",
            borderRadius: "var(--radius-2)",
            padding: "10px 12px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <span className="t-dim">[ B.01 ] Партнёрская программа</span>
          <span style={{ fontSize: 12, color: "var(--fg-muted)", lineHeight: 1.4 }}>
            Получайте 20% от платежей приглашённых клиентов.
          </span>
        </div>
        <a href="#" className="nav-item" style={{ color: "var(--ferro-700)" }}>
          <span className="ico">
            <Icon.Help size={14} strokeWidth={1.5} />
          </span>
          Служба поддержки
        </a>
        <a href="#" className="nav-item" style={{ color: "var(--ferro-700)" }}>
          <span className="ico">
            <Icon.Video size={14} strokeWidth={1.5} />
          </span>
          Видеоинструкция
        </a>

        <Link href="/app/channels/add" className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start", height: 32 }}>
          <Icon.Settings size={14} /> Заказать настройку
        </Link>
        <Link href="/app/channels/add" className="btn btn-primary btn-sm">
          <Icon.Plus size={14} /> Добавить канал
        </Link>

        <div className="user-pill">
          <span className="avatar">{userEmail.charAt(0).toUpperCase()}</span>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ color: "var(--fg)", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis" }}>{userEmail}</div>
            <div className="t-dim" style={{ fontSize: 10 }}>OWNER</div>
          </div>
          <button className="icon-btn" aria-label="Настройки">
            <Icon.Settings size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
