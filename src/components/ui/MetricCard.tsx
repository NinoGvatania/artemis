import type { ReactNode } from "react";

export function MetricCard({
  label,
  value,
  unit,
  delta,
  foot,
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  delta?: { kind: "up" | "down" | "flat"; text: string };
  foot?: ReactNode;
}) {
  const deltaColor =
    delta?.kind === "down"
      ? "var(--rust-500)"
      : delta?.kind === "up"
        ? "var(--sage-700)"
        : "var(--fg-muted)";
  return (
    <div className="metric-card">
      <div className="label">{label}</div>
      <div className="value">
        {value}
        {unit && <span className="unit">{unit}</span>}
      </div>
      {(delta || foot) && (
        <div className="foot">
          {delta && <span style={{ color: deltaColor }}>{delta.text}</span>}
          {foot && <span>{foot}</span>}
        </div>
      )}
    </div>
  );
}
