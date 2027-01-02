import { CheckCircle2, Sparkles, TrendingUp } from "lucide-react";

const bars = [34, 48, 42, 61, 56, 74, 69, 86, 79, 94, 88, 100];

const events = [
  {
    name: "Northstar Labs",
    action: "Upgraded to Scale Annual",
    amount: "+$3,480",
    time: "2m ago",
  },
  {
    name: "Fieldwork AI",
    action: "Added 8 team seats",
    amount: "+$640",
    time: "14m ago",
  },
  {
    name: "Kite Commerce",
    action: "Completed SSO setup",
    amount: "Active",
    time: "41m ago",
  },
];

export function DashboardPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface dp-card-shadow">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border bg-surface-muted/70 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        <div className="rounded-md border border-border bg-surface px-3 py-0.5 font-mono text-[11px] text-subtle">
          app.launchkit.io/overview
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Live
        </span>
      </div>

      {/* App body */}
      <div className="grid lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="hidden border-r border-border bg-surface-muted/35 p-4 lg:col-span-3 lg:block">
          <div className="mb-5 flex items-center gap-2 px-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-accent text-[11px] font-bold text-accent-foreground">
              L
            </span>
            <span className="text-xs font-semibold text-foreground">
              LaunchKit Workspace
            </span>
          </div>
          <nav className="space-y-1 text-xs" aria-label="Preview navigation">
            {[
              { label: "Overview", active: true },
              { label: "Revenue", active: false },
              { label: "Activations", active: false },
              { label: "Workflows", active: false },
              { label: "Integrations", active: false },
              { label: "Billing", active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={
                  item.active
                    ? "rounded-lg bg-accent-soft px-3 py-2 font-medium text-accent"
                    : "rounded-lg px-3 py-2 text-muted"
                }
              >
                {item.label}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main dashboard */}
        <div className="p-5 sm:p-6 lg:col-span-9">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Monthly Recurring Revenue", value: "$84,920", delta: "+24.6%" },
              { label: "Active Workspaces", value: "2,418", delta: "+18.2%" },
              { label: "Trial Activation", value: "68.4%", delta: "+5.1%" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-border bg-surface-muted/40 p-4"
              >
                <div className="text-[11px] font-medium text-subtle">
                  {kpi.label}
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="text-xl font-semibold tracking-tight text-foreground">
                    {kpi.value}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-accent">
                    <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    {kpi.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div className="mt-5 rounded-xl border border-border bg-surface-muted/25 p-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-foreground">
                Net new revenue (last 12 weeks)
              </div>
              <span className="text-[11px] text-subtle">Updated just now</span>
            </div>
            <div
              className="mt-4 flex h-32 items-end gap-2 sm:gap-2.5"
              role="img"
              aria-label="Upward revenue growth chart across 12 weeks"
            >
              {bars.map((height, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-accent/40 to-accent transition-opacity hover:opacity-85"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          {/* Activity rows */}
          <div className="mt-5 divide-y divide-border rounded-xl border border-border">
            {events.map((event) => (
              <div
                key={event.name}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold text-foreground">
                      {event.name}
                    </span>
                    <span className="text-subtle"> · {event.action}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-medium text-foreground">
                    {event.amount}
                  </span>
                  <span className="text-subtle">{event.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
