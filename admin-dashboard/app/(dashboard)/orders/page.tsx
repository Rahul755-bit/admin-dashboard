import { Header } from "@/components/Header";
import { SectionCard } from "@/components/SectionCard";
import { recentOrders } from "@/lib/dashboard-data";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <Header
        title="Orders"
        description="Order operations with a clean table layout and no client-heavy data grid."
      />

      <SectionCard
        title="Order queue"
        description="Latest orders across web, partner, and sales channels."
      >
        <div className="table-grid">
          {recentOrders.map((order) => (
            <article
              key={order.id}
              className="grid gap-3 rounded-2xl border border-[var(--border)] bg-white px-4 py-4 md:grid-cols-[0.7fr_1.6fr_0.8fr_0.8fr_0.8fr]"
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
            </article>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
