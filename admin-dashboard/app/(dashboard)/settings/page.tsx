import { Header } from "@/components/Header";
import { SectionCard } from "@/components/SectionCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <Header
        title="Settings"
        description="Configuration panels that stay fully functional without heavy form libraries."
      />

      <section className="content-grid">
        <SectionCard
          title="Workspace preferences"
          description="Operational settings for the dashboard workspace."
        >
          <form className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="workspace-name">Workspace name</Label>
              <Input id="workspace-name" defaultValue="Admin Dashboard" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <select
                id="timezone"
                defaultValue="Asia/Calcutta"
                className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--accent)]"
              >
                <option>Asia/Calcutta</option>
                <option>UTC</option>
                <option>America/New_York</option>
              </select>
            </div>
          </form>
        </SectionCard>

        <SectionCard
          title="System posture"
          description="Safeguards used in this rebuild."
        >
          <div className="table-grid text-sm leading-6 text-slate-600">
            <p className="rounded-2xl bg-[var(--panel-muted)] px-4 py-4">
              Server-rendered pages reduce hydration cost and memory usage.
            </p>
            <p className="rounded-2xl bg-[var(--panel-muted)] px-4 py-4">
              CSS-based charts replace large visualization libraries.
            </p>
            <p className="rounded-2xl bg-[var(--panel-muted)] px-4 py-4">
              Shared static data keeps route rendering simple and predictable.
            </p>
          </div>
        </SectionCard>
      </section>
    </div>
  );
}
