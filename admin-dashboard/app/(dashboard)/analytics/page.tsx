import { Header } from "@/components/Header";
import { SectionCard } from "@/components/SectionCard";
import { funnelStages, revenueSeries } from "@/lib/dashboard-data";

export default function AnalyticsPage() {
  const total = revenueSeries.reduce((sum, point) => sum + point.amount, 0);

  return (
    <div className="space-y-6">
      <Header
        title="Analytics"
        description="A concise reporting view with CSS-only visualizations to avoid heavy runtime cost."
      />

      <section className="content-grid">
        <SectionCard
          title="Weekly revenue mix"
          description="Distribution of revenue by day."
        >
          <div className="table-grid">
            {revenueSeries.map((point) => (
              <div key={point.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{point.label}</span>
                  <span className="text-slate-500">
                    ${point.amount}k · {Math.round((point.amount / total) * 100)}%
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${Math.round((point.amount / total) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Conversion funnel"
          description="How traffic moves from visit to paid conversion."
        >
          <div className="table-grid">
            {funnelStages.map((stage) => (
              <div key={stage.label} className="space-y-2 rounded-2xl bg-[var(--panel-muted)] p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900">{stage.label}</p>
                  <p className="text-sm text-slate-500">{stage.value}</p>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${stage.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </div>
  );
}
