import { Header } from "@/components/Header";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import {
  alerts,
  metrics,
  recentOrders,
  revenueSeries,
  teamMembers,
} from "@/lib/dashboard-data";

export default function DashboardPage() {
  const maxRevenue = Math.max(...revenueSeries.map((point) => point.amount));

  return (
    <div className="space-y-6">
      <Header
        title="Executive dashboard"
        description="A fast overview of revenue, orders, team coverage, and operational health. This version stays light by rendering plain components and CSS-driven charts."
      />

      <section className="data-grid">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section className="content-grid">
        <SectionCard
          title="Revenue momentum"
          description="Daily performance snapshot for the current week."
        >
          <div className="flex min-h-72 items-end gap-3">
            {revenueSeries.map((point) => (
              <div key={point.label} className="flex flex-1 flex-col items-center gap-3">
                <div className="flex h-56 w-full items-end rounded-2xl bg-[var(--panel-muted)] p-2">
                  <div
                    className="w-full rounded-xl bg-[linear-gradient(180deg,#5ca2ff_0%,#165dff_100%)]"
                    style={{ height: `${(point.amount / maxRevenue) * 100}%` }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-slate-900">${point.amount}k</p>
                  <p className="text-xs text-slate-500">{point.label}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Team pulse"
          description="Current ownership across key operating roles."
        >
          <div className="table-grid">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="rounded-2xl border border-[var(--border)] bg-[var(--panel-muted)] px-4 py-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{member.name}</p>
                    <p className="text-sm text-slate-500">{member.role}</p>
                  </div>
                  <span
                    className="status-pill"
                    data-tone={
                      member.status === "Active"
                        ? "success"
                        : member.status === "Review"
                          ? "warning"
                          : "danger"
                    }
                  >
                    {member.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{member.region}</p>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>

      <section className="content-grid">
        <SectionCard
          title="Recent orders"
          description="Latest commercial activity across channels."
        >
          <div className="table-grid">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="grid gap-2 rounded-2xl border border-[var(--border)] px-4 py-4 md:grid-cols-[0.7fr_1.4fr_0.8fr_0.7fr_0.8fr] md:items-center"
              >
                <p className="font-semibold text-slate-900">{order.id}</p>
                <p className="text-sm text-slate-600">{order.customer}</p>
                <p className="text-sm font-medium text-slate-900">{order.amount}</p>
                <p className="text-sm text-slate-500">{order.channel}</p>
                <span
                  className="status-pill"
                  data-tone={
                    order.status === "Fulfilled"
                      ? "success"
                      : order.status === "Pending"
                        ? "warning"
                        : "danger"
                  }
                >
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Attention items"
          description="Quick notes from operations and support."
        >
          <div className="table-grid">
            {alerts.map((alert) => (
              <article
                key={alert}
                className="rounded-2xl border border-[var(--border)] bg-white px-4 py-4 text-sm leading-6 text-slate-600"
              >
                {alert}
              </article>
            ))}
          </div>
        </SectionCard>
      </section>
    </div>
  );
}
