"use client";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Local tokens                                                       */
/* ------------------------------------------------------------------ */
const DATA_BLUE = "#4A90D9";
const DATA_BLUE_DIM = "rgba(74,144,217,0.15)";
const AMBER = "#C9A227";
const AMBER_DIM = "rgba(201,162,39,0.12)";

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */
function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border bg-[var(--card)]",
        className
      )}
      style={{
        borderColor: "var(--border)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Status pill                                                        */
/* ------------------------------------------------------------------ */
function StatusPill({ status }: { status: "production" | "development" | "review" }) {
  const config = {
    production: {
      bg: "rgba(175,214,13,0.12)",
      color: "var(--accent)",
      label: "Production",
    },
    development: {
      bg: DATA_BLUE_DIM,
      color: DATA_BLUE,
      label: "Development",
    },
    review: {
      bg: AMBER_DIM,
      color: AMBER,
      label: "Review",
    },
  };
  const c = config[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold"
      style={{ backgroundColor: c.bg, color: c.color }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.color }} />
      {c.label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  MiniChart — grid, gradient fill, peak/valley dots                  */
/* ------------------------------------------------------------------ */
function MiniChart({
  data,
  color = "var(--accent)",
}: {
  data: number[];
  color?: string;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const padX = 6;
  const padY = 10;
  const chartW = 100;
  const chartH = 50;
  const vbW = chartW + padX * 2;
  const vbH = chartH + padY * 2;

  const toX = (i: number) => padX + (i / (data.length - 1)) * chartW;
  const toY = (v: number) => padY + chartH - ((v - min) / range) * chartH;

  const points = data.map((v, i) => `${toX(i)},${toY(v)}`).join(" ");
  const areaPoints = `${toX(0)},${padY + chartH} ${points} ${toX(data.length - 1)},${padY + chartH}`;

  const peakIdx = data.indexOf(max);
  const valleyIdx = data.indexOf(min);
  const gradId = `grad-${color.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div className="relative h-full w-full">
      <svg viewBox={`0 0 ${vbW} ${vbH}`} className="h-full w-full" preserveAspectRatio="none">
        {/* Grid lines */}
        {[0, 0.5, 1].map((t) => {
          const y = padY + chartH * (1 - t);
          return (
            <line
              key={t}
              x1={padX}
              y1={y}
              x2={padX + chartW}
              y2={y}
              stroke="var(--border)"
              strokeOpacity={0.6}
              strokeWidth={0.5}
            />
          );
        })}

        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <polygon points={areaPoints} fill={`url(#${gradId})`} />

        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle cx={toX(peakIdx)} cy={toY(max)} r="2" fill={color} />
        <circle cx={toX(valleyIdx)} cy={toY(min)} r="2" fill={color} />
        <circle
          cx={toX(data.length - 1)}
          cy={toY(data[data.length - 1])}
          r="2.5"
          fill="var(--card)"
          stroke={color}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Trend arrow                                                        */
/* ------------------------------------------------------------------ */
function Trend({ value, positive }: { value: string; positive?: boolean }) {
  return (
    <span
      className="text-[10px] font-mono font-semibold"
      style={{ color: positive ? "var(--accent)" : DATA_BLUE }}
    >
      {positive ? "↑" : "↓"} {value}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  TableRow                                                           */
/* ------------------------------------------------------------------ */
function TableRow({
  project,
  stack,
  status,
  lastDeploy,
  highlighted = false,
}: {
  project: string;
  stack: string;
  status: "production" | "development" | "review";
  lastDeploy: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-[1.6fr_1fr_1.2fr_1fr] items-center gap-3 px-4 py-3 transition-colors",
        highlighted ? "bg-[var(--accent)]/[0.03]" : "hover:bg-[var(--secondary)]/50"
      )}
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <span className="text-[11px] font-semibold text-[var(--foreground)]">{project}</span>
      <span className="text-[11px] font-mono text-[var(--muted-foreground)]">{stack}</span>
      <span><StatusPill status={status} /></span>
      <span className="text-right text-[11px] font-mono text-[var(--muted-foreground)]">{lastDeploy}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Nav dot                                                            */
/* ------------------------------------------------------------------ */
function NavDot({ active }: { active?: boolean }) {
  return (
    <div
      className="h-1.5 w-1.5 rounded-full transition-colors"
      style={{
        backgroundColor: active ? "var(--accent)" : "var(--border)",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Main Shell                                                         */
/* ------------------------------------------------------------------ */
export function SaasDashboardShell() {
  const trafficData = [42, 58, 35, 72, 52, 85, 48, 68, 75, 60, 88, 55];
  const buildData = [12, 18, 15, 22, 19, 28, 16, 24, 21, 30, 17, 25];

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* Left sidebar nav hint */}
      <div
        className="flex w-9 shrink-0 flex-col items-center gap-5 py-5"
        style={{
          background: "var(--secondary)",
          borderRight: "1px solid var(--border)",
        }}
      >
        <div className="h-4 w-4 rounded-sm" style={{ background: "var(--accent)" }} />
        <NavDot active />
        <NavDot />
        <NavDot />
        <div className="mt-auto">
          <NavDot />
        </div>
      </div>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top tab bar */}
        <div
          className="flex items-center gap-1 border-b px-5 py-2.5"
          style={{ borderColor: "var(--border)" }}
        >
          <span
            className="rounded-md px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
            style={{
              background: "var(--secondary)",
              color: "var(--foreground)",
            }}
          >
            Projects
          </span>
          <span className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
            Metrics
          </span>
          <span className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
            Deploys
          </span>
          <span className="ml-auto text-[10px] font-mono text-[var(--muted-foreground)]">
            Updated 2m ago
          </span>
        </div>

        {/* Dashboard body */}
        <div
          className="flex flex-1 flex-col gap-4 overflow-auto p-5"
          style={{ background: "var(--card)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{
                  background: "var(--secondary)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="h-3 w-3 rounded-sm" style={{ background: "var(--accent)" }} />
              </div>
              <div>
                <span className="block text-[13px] font-bold text-[var(--foreground)]">
                  AFN Console
                </span>
                <span className="block text-[10px] font-mono text-[var(--muted-foreground)]">
                  Operations / Projects
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-mono font-semibold"
                style={{
                  background: "rgba(175,214,13,0.12)",
                  color: "var(--accent)",
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="absolute inset-0 animate-ping rounded-full opacity-50"
                    style={{ background: "var(--accent)" }}
                  />
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                </span>
                All healthy
              </span>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-4 gap-3">
            <Card className="p-3">
              <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                Active Projects
              </div>
              <div className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">
                12
              </div>
              <div className="mt-1">
                <Trend value="3 this month" positive />
              </div>
            </Card>
            <Card className="p-3">
              <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                Response Time
              </div>
              <div className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">
                2.1h
              </div>
              <div className="mt-1">
                <Trend value="0.4h avg" positive />
              </div>
            </Card>
            <Card className="p-3">
              <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                Client Uptime
              </div>
              <div className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">
                99.97%
              </div>
              <div className="mt-1 text-[10px] font-mono text-[var(--muted-foreground)]">
                30d window
              </div>
            </Card>
            <Card className="p-3">
              <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                Weekly Deploys
              </div>
              <div className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">
                47
              </div>
              <div className="mt-1">
                <Trend value="12 vs last" positive />
              </div>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="h-28 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground)]">
                  Client Traffic
                </span>
                <span className="text-[10px] font-mono text-[var(--muted-foreground)]">12h</span>
              </div>
              <MiniChart data={trafficData} color={DATA_BLUE} />
            </Card>
            <Card className="h-28 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground)]">
                  Build Pipeline
                </span>
                <span className="text-[10px] font-mono text-[var(--muted-foreground)]">7d</span>
              </div>
              <MiniChart data={buildData} color="var(--foreground)" />
            </Card>
          </div>

          {/* Table */}
          <Card className="flex-1 overflow-hidden">
            <div
              className="flex items-center justify-between border-b px-4 py-3"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground)]">
                Active Projects
              </span>
              <span className="text-[10px] font-mono text-[var(--muted-foreground)]">4 of 12</span>
            </div>

            {/* Table header */}
            <div
              className="grid grid-cols-[1.6fr_1fr_1.2fr_1fr] gap-3 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]"
              style={{
                borderBottom: "1px solid var(--border)",
                background: "var(--secondary)",
              }}
            >
              <span>Project</span>
              <span>Stack</span>
              <span>Status</span>
              <span className="text-right">Last Deploy</span>
            </div>

            <div>
              <TableRow
                project="corporate-site"
                stack="Next.js"
                status="production"
                lastDeploy="12m"
                highlighted
              />
              <TableRow
                project="store-mvp"
                stack="Shopify"
                status="development"
                lastDeploy="3h"
              />
              <TableRow
                project="internal-api"
                stack="Node.js"
                status="review"
                lastDeploy="1d"
              />
              <TableRow
                project="analytics-panel"
                stack="React"
                status="production"
                lastDeploy="2d"
              />
            </div>
          </Card>

          {/* Activity */}
          <div
            className="flex items-center gap-3 rounded-lg px-4 py-2.5"
            style={{
              background: "var(--secondary)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="relative h-2 w-2 shrink-0">
              <span
                className="absolute inset-0 animate-ping rounded-full opacity-50"
                style={{ background: "var(--accent)" }}
              />
              <span
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--accent)" }}
              />
            </div>
            <span className="text-[11px] font-mono text-[var(--foreground)]">
              Deploy complete:
            </span>
            <span className="text-[11px] font-mono font-semibold text-[var(--accent)]">
              corporate-site
            </span>
            <span className="ml-auto text-[10px] font-mono text-[var(--muted-foreground)]">
              v2.1.0 · 12m ago
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
