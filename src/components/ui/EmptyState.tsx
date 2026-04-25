import type { ReactNode } from "react";

export function EmptyState({
  glyph,
  title,
  description,
  action,
}: {
  glyph: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty">
      <div className="glyph">{glyph}</div>
      <h2 className="title">{title}</h2>
      {description && <p className="desc">{description}</p>}
      {action}
    </div>
  );
}
