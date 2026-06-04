"use client";

/* ─── Tokens ─── */
const LIME = "var(--accent)";
const LIME_10 = "rgba(175,214,13,0.1)";
const BLUE = "#5B8DEF";
const BLUE_20 = "rgba(91,141,239,0.2)";
const AMBER = "#E8A838";
const AMBER_20 = "rgba(232,168,56,0.2)";
const RED = "#EF5350";

/* ─── Sparkline ─── */
function Sparkline({
  data,
  color = LIME,
  fill = LIME_10,
  width = 60,
  height = 24,
}: {
  data: number[];
  color?: string;
  fill?: string;
  width?: number;
  height?: number;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pad = 2;
  const w = width - pad * 2;
  const h = height - pad * 2;

  const points = data
    .map((v, i) => {
      const x = pad + (i / (data.length - 1)) * w;
      const y = pad + h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  const area = `${pad},${pad + h} ${points} ${pad + w},${pad + h}`;

  return (
    <svg width={width} height={height} className="shrink-0">
      <polygon points={area} fill={fill} />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={pad + w}
        cy={pad + h - ((data[data.length - 1] - min) / range) * h}
        r="2"
        fill="var(--card)"
        stroke={color}
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* ─── Trend badge ─── */
function TrendBadge({
  value,
  positive,
}: {
  value: string;
  positive: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-mono font-semibold"
      style={{
        background: positive ? LIME_10 : "rgba(239,83,80,0.1)",
        color: positive ? LIME : RED,
      }}
    >
      {positive ? "↑" : "↓"} {value}
    </span>
  );
}

/* ─── Stat Card ─── */
function StatCard({
  label,
  value,
  sub,
  trend,
  positive,
  data,
  color = LIME,
}: {
  label: string;
  value: string;
  sub?: string;
  trend: string;
  positive: boolean;
  data: number[];
  color?: string;
}) {
  const fill = color === LIME ? LIME_10 : color === BLUE ? BLUE_20 : AMBER_20;
  return (
    <div
      className="relative flex flex-col justify-between overflow-hidden rounded-lg border p-3"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-start justify-between">
        <span
          className="text-[9px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--muted-foreground)" }}
        >
          {label}
        </span>
        <TrendBadge value={trend} positive={positive} />
      </div>
      <div className="mt-2 flex items-end justify-between gap-2">
        <div>
          <div
            className="text-xl font-bold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            {value}
          </div>
          {sub && (
            <div
              className="mt-0.5 text-[9px] font-mono"
              style={{ color: "var(--muted-foreground)" }}
            >
              {sub}
            </div>
          )}
        </div>
        <Sparkline data={data} color={color} fill={fill} />
      </div>
    </div>
  );
}

/* ─── Area Chart ─── */
function AreaChart({
  data,
  labels,
  color = BLUE,
  title,
  period,
}: {
  data: number[];
  labels: string[];
  color?: string;
  title: string;
  period: string;
}) {
  const w = 280;
  const h = 120;
  const pad = { top: 10, right: 10, bottom: 24, left: 10 };
  const cw = w - pad.left - pad.right;
  const ch = h - pad.top - pad.bottom;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const toX = (i: number) => pad.left + (i / (data.length - 1)) * cw;
  const toY = (v: number) => pad.top + ch - ((v - min) / range) * ch;

  const points = data.map((v, i) => `${toX(i)},${toY(v)}`).join(" ");
  const area = `${toX(0)},${pad.top + ch} ${points} ${toX(data.length - 1)},${pad.top + ch}`;

  const gradId = `grad-${color.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div
      className="flex flex-col overflow-hidden rounded-lg border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div className="flex items-center justify-between px-3 pt-3">
        <span
          className="text-[10px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--foreground)" }}
        >
          {title}
        </span>
        <span
          className="text-[9px] font-mono"
          style={{ color: "var(--muted-foreground)" }}
        >
          {period}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={area} fill={`url(#${gradId})`} />
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((t) => (
          <line
            key={t}
            x1={pad.left}
            y1={pad.top + ch * (1 - t)}
            x2={pad.left + cw}
            y2={pad.top + ch * (1 - t)}
            stroke="var(--border)"
            strokeOpacity={0.5}
            strokeWidth={0.5}
          />
        ))}
        {/* X labels */}
        {labels.map((l, i) => (
          <text
            key={`chart-label-${i}`}
            x={toX(i)}
            y={h - 4}
            textAnchor="middle"
            style={{ fill: "var(--muted-foreground)", fontSize: "7px", fontFamily: "monospace" }}
          >
            {l}
          </text>
        ))}
        {/* Current value dot */}
        <circle
          cx={toX(data.length - 1)}
          cy={toY(data[data.length - 1])}
          r="3"
          fill="var(--card)"
          stroke={color}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

/* ─── Bar Chart ─── */
function BarChart({
  data,
  labels,
  color = LIME,
  title,
  period,
}: {
  data: number[];
  labels: string[];
  color?: string;
  title: string;
  period: string;
}) {
  const w = 200;
  const h = 120;
  const pad = { top: 10, right: 10, bottom: 24, left: 10 };
  const cw = w - pad.left - pad.right;
  const ch = h - pad.top - pad.bottom;

  const max = Math.max(...data);
  const barW = (cw / data.length) * 0.6;
  const gap = (cw / data.length) * 0.4;

  return (
    <div
      className="flex flex-col overflow-hidden rounded-lg border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div className="flex items-center justify-between px-3 pt-3">
        <span
          className="text-[10px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--foreground)" }}
        >
          {title}
        </span>
        <span
          className="text-[9px] font-mono"
          style={{ color: "var(--muted-foreground)" }}
        >
          {period}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
        {/* Grid */}
        {[0.25, 0.5, 0.75].map((t) => (
          <line
            key={t}
            x1={pad.left}
            y1={pad.top + ch * (1 - t)}
            x2={pad.left + cw}
            y2={pad.top + ch * (1 - t)}
            stroke="var(--border)"
            strokeOpacity={0.5}
            strokeWidth={0.5}
          />
        ))}
        {/* Bars */}
        {data.map((v, i) => {
          const bh = (v / max) * ch;
          const x = pad.left + i * (barW + gap) + gap / 2;
          const y = pad.top + ch - bh;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barW}
              height={bh}
              rx={1.5}
              fill={color}
              opacity={0.85}
            />
          );
        })}
        {/* Labels */}
        {labels.map((l, i) => (
          <text
            key={`bar-label-${i}`}
            x={pad.left + i * (barW + gap) + gap / 2 + barW / 2}
            y={h - 4}
            textAnchor="middle"
            style={{ fill: "var(--muted-foreground)", fontSize: "7px", fontFamily: "monospace" }}
          >
            {l}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* ─── Status pill ─── */
function StatusPill({ status }: { status: "production" | "development" | "review" | "failed" }) {
  const configs = {
    production: { bg: LIME_10, color: LIME, label: "Prod" },
    development: { bg: BLUE_20, color: BLUE, label: "Dev" },
    review: { bg: AMBER_20, color: AMBER, label: "Review" },
    failed: { bg: "rgba(239,83,80,0.1)", color: RED, label: "Failed" },
  };
  const c = configs[status];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-mono font-semibold"
      style={{ background: c.bg, color: c.color }}
    >
      <span className="h-1 w-1 rounded-full" style={{ background: c.color }} />
      {c.label}
    </span>
  );
}

/* ─── Table ─── */
function ProjectsTable() {
  const projects = [
    { name: "aerotf-web", stack: "Next.js", status: "production" as const, deploy: "2m", health: 99.9 },
    { name: "trialworld-store", stack: "Shopify", status: "production" as const, deploy: "15m", health: 99.7 },
    { name: "corporate-site", stack: "Astro", status: "development" as const, deploy: "1h", health: 98.2 },
    { name: "analytics-panel", stack: "React", status: "review" as const, deploy: "3h", health: 97.5 },
    { name: "internal-api", stack: "Node.js", status: "production" as const, deploy: "5h", health: 99.8 },
  ];

  return (
    <div
      className="overflow-hidden rounded-lg border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div
        className="flex items-center justify-between px-3 py-2"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <span
          className="text-[10px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--foreground)" }}
        >
          Active Projects
        </span>
        <span
          className="text-[9px] font-mono"
          style={{ color: "var(--muted-foreground)" }}
        >
          {projects.length} total
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Project", "Stack", "Status", "Deploy", "Health"].map((h) => (
                <th
                  key={h}
                  className="px-3 py-1.5 text-left text-[9px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr
                key={p.name}
                className="transition-colors"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <td className="px-3 py-1.5">
                  <span
                    className="text-[10px] font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {p.name}
                  </span>
                </td>
                <td className="px-3 py-1.5">
                  <span
                    className="text-[9px] font-mono"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {p.stack}
                  </span>
                </td>
                <td className="px-3 py-1.5">
                  <StatusPill status={p.status} />
                </td>
                <td className="px-3 py-1.5">
                  <span
                    className="text-[9px] font-mono"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {p.deploy}
                  </span>
                </td>
                <td className="px-3 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="h-1 w-10 overflow-hidden rounded-full" style={{ background: "var(--secondary)" }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${p.health}%`,
                          background: p.health > 99 ? LIME : p.health > 98 ? AMBER : RED,
                        }}
                      />
                    </div>
                    <span
                      className="text-[9px] font-mono"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {p.health}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Activity item ─── */
function ActivityItem({
  icon,
  text,
  meta,
  time,
}: {
  icon: string;
  text: string;
  meta?: string;
  time: string;
}) {
  return (
    <div className="flex items-start gap-2 py-1.5">
      <span
        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded text-[8px]"
        style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] leading-tight" style={{ color: "var(--foreground)" }}>
          {text}
          {meta && (
            <span style={{ color: "var(--accent)" }}> {meta}</span>
          )}
        </p>
        <p className="text-[8px] font-mono" style={{ color: "var(--muted-foreground)" }}>
          {time}
        </p>
      </div>
    </div>
  );
}

/* ─── Deploy Item ─── */
function DeployItem({
  project,
  version,
  status,
  time,
}: {
  project: string;
  version: string;
  status: "success" | "failed" | "pending";
  time: string;
}) {
  const statusColor =
    status === "success" ? LIME : status === "failed" ? RED : AMBER;
  return (
    <div className="flex items-center gap-2 py-1.5">
      <div className="relative h-2 w-2 shrink-0">
        {status === "pending" && (
          <span
            className="absolute inset-0 animate-ping rounded-full opacity-40"
            style={{ background: statusColor }}
          />
        )}
        <span
          className="absolute inset-0 rounded-full"
          style={{ background: statusColor }}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[10px]" style={{ color: "var(--foreground)" }}>
          {project}
          <span style={{ color: "var(--muted-foreground)" }}> {version}</span>
        </p>
        <p className="text-[8px] font-mono" style={{ color: "var(--muted-foreground)" }}>
          {time}
        </p>
      </div>
    </div>
  );
}

/* ─── Sidebar icon ─── */
function NavIcon({ active, children }: { active?: boolean; children: React.ReactNode }) {
  return (
    <button
      className="flex h-8 w-8 items-center justify-center rounded-md transition-colors"
      style={{
        background: active ? "var(--secondary)" : "transparent",
        color: active ? "var(--accent)" : "var(--muted-foreground)",
      }}
    >
      {children}
    </button>
  );
}

/* ─── Main Shell ─── */
export function SaasDashboardShell() {
  const trafficData = [42, 58, 35, 72, 52, 85, 48, 68, 75, 60, 88, 55];
  const buildData = [12, 18, 15, 22, 19, 28, 16, 24, 21, 30, 17, 25];
  const revenueData = [8.2, 8.5, 8.1, 9.0, 8.8, 9.3, 9.1, 9.5, 9.2, 9.8, 9.6, 10.1];
  const errorData = [0.8, 0.5, 1.2, 0.3, 0.6, 0.2, 0.4, 0.1, 0.3, 0.2, 0.1, 0.05];

  const trafficLabels = ["00", "02", "04", "06", "08", "10", "12", "14", "16", "18", "20", "22"];
  const buildLabels = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div className="flex h-full w-full overflow-hidden" style={{ background: "var(--background)" }}>
      {/* ─── Left Icon Rail ─── */}
      <div
        className="flex w-10 shrink-0 flex-col items-center gap-1 py-3"
        style={{
          background: "var(--card)",
          borderRight: "1px solid var(--border)",
        }}
      >
        <div
          className="mb-3 h-5 w-5 rounded-sm"
          style={{ background: "var(--accent)" }}
        />
        <NavIcon active>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        </NavIcon>
        <NavIcon>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20V10M18 20V4M6 20v-4" />
          </svg>
        </NavIcon>
        <NavIcon>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v6m0 6v6m4.22-13.22l-4.24 4.24m-4.24 4.24l4.24-4.24M23 12h-6m-6 0H1m20.07 4.93l-4.24-4.24m-4.24-4.24l4.24 4.24M12 23v-6m0-6V1m-4.93 20.07l4.24-4.24m4.24-4.24l-4.24 4.24" />
          </svg>
        </NavIcon>
        <NavIcon>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        </NavIcon>
        <div className="mt-auto">
          <NavIcon>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.68 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          </NavIcon>
        </div>
      </div>

      {/* ─── Main Content ─── */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-3 py-2"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold" style={{ color: "var(--foreground)" }}>
              AFN Console
            </span>
            <span style={{ color: "var(--border)" }}>/</span>
            <span className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>
              Operations
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Search */}
            <div
              className="flex items-center gap-1.5 rounded-md px-2 py-1"
              style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--muted-foreground)" }}>
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <span className="text-[9px]" style={{ color: "var(--muted-foreground)" }}>
                Search...
              </span>
              <span
                className="ml-1 rounded px-1 text-[8px] font-mono"
                style={{ background: "var(--border)", color: "var(--muted-foreground)" }}
              >
                ⌘K
              </span>
            </div>
            {/* Status */}
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-mono font-semibold"
              style={{ background: LIME_10, color: LIME }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full opacity-50" style={{ background: LIME }} />
                <span className="absolute inset-0 rounded-full" style={{ background: LIME }} />
              </span>
              All healthy
            </span>
          </div>
        </div>

        {/* Dashboard Body */}
        <div
          className="flex flex-1 gap-3 overflow-auto p-3"
          style={{ background: "var(--background)" }}
        >
          {/* Left column */}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            {/* Stats row */}
            <div className="grid grid-cols-4 gap-2">
              <StatCard
                label="Active Projects"
                value="12"
                sub="3 this month"
                trend="+3"
                positive
                data={trafficData}
                color={LIME}
              />
              <StatCard
                label="Avg Response"
                value="2.1h"
                sub="0.4h best"
                trend="-12%"
                positive
                data={revenueData.map((v) => v * 10)}
                color={BLUE}
              />
              <StatCard
                label="Uptime"
                value="99.97%"
                sub="30d window"
                trend="+0.02"
                positive
                data={[99.5, 99.6, 99.4, 99.8, 99.7, 99.9, 99.8, 99.95, 99.9, 99.92, 99.95, 99.97]}
                color={LIME}
              />
              <StatCard
                label="Error Rate"
                value="0.05%"
                sub="-0.3% vs last"
                trend="-82%"
                positive
                data={errorData.map((v) => v * 100)}
                color={AMBER}
              />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-[1.4fr_1fr] gap-3">
              <AreaChart
                data={trafficData}
                labels={trafficLabels}
                title="Client Traffic"
                period="12h"
                color={BLUE}
              />
              <BarChart
                data={buildData}
                labels={buildLabels}
                title="Build Pipeline"
                period="7d"
                color={LIME}
              />
            </div>

            {/* Projects table */}
            <ProjectsTable />
          </div>

          {/* Right column — Activity + Deploys */}
          <div className="flex w-44 shrink-0 flex-col gap-3">
            {/* Activity */}
            <div
              className="overflow-hidden rounded-lg border"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <div
                className="px-3 py-2"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--foreground)" }}
                >
                  Activity
                </span>
              </div>
              <div className="px-3 py-1">
                <ActivityItem icon="D" text="Deploy completed" meta="aerotf-web" time="2m ago" />
                <ActivityItem icon="M" text="Merge request" meta="#247" time="15m ago" />
                <ActivityItem icon="A" text="Alert resolved" meta="API latency" time="32m ago" />
                <ActivityItem icon="B" text="Build passed" meta="analytics-panel" time="1h ago" />
                <ActivityItem icon="T" text="Test suite" meta="142 passed" time="2h ago" />
              </div>
            </div>

            {/* Deploy Timeline */}
            <div
              className="flex-1 overflow-hidden rounded-lg border"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <div
                className="px-3 py-2"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--foreground)" }}
                >
                  Deploys
                </span>
              </div>
              <div className="px-3 py-1">
                <DeployItem project="aerotf-web" version="v2.4.1" status="success" time="2m ago" />
                <DeployItem project="trialworld" version="v1.8.3" status="success" time="15m ago" />
                <DeployItem project="corporate" version="v0.9.2" status="pending" time="In progress" />
                <DeployItem project="analytics" version="v1.2.0" status="success" time="3h ago" />
                <DeployItem project="internal-api" version="v3.1.4" status="success" time="5h ago" />
              </div>
            </div>

            {/* System Health */}
            <div
              className="rounded-lg border p-3"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <span
                className="mb-2 block text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: "var(--foreground)" }}
              >
                System
              </span>
              <div className="space-y-2">
                {[
                  { label: "API", load: 34, ok: true },
                  { label: "DB", load: 62, ok: true },
                  { label: "CDN", load: 12, ok: true },
                  { label: "Queue", load: 89, ok: false },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <span
                      className="w-8 text-[9px] font-mono"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {s.label}
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "var(--secondary)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${s.load}%`,
                          background: s.ok ? (s.load > 80 ? AMBER : LIME) : RED,
                        }}
                      />
                    </div>
                    <span
                      className="w-6 text-right text-[8px] font-mono"
                      style={{ color: s.ok ? "var(--muted-foreground)" : RED }}
                    >
                      {s.load}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
