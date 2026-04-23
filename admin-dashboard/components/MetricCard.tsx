import type { Metric } from "@/lib/dashboard-data";

type MetricCardProps = {
  metric: Metric;
};

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <article className="card px-5 py-5">
      <p className="text-sm font-medium text-slate-500">{metric.label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <p className="text-3xl font-semibold tracking-tight text-slate-950">{metric.value}</p>
        <span className="status-pill" data-tone={metric.tone}>
          {metric.change}
        </span>
      </div>
    </article>
  );
}
