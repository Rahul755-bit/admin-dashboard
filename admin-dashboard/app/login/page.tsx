import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  return (
    <main className="dashboard-shell flex min-h-screen items-center justify-center px-4 py-10">
      <section className="card w-full max-w-md px-6 py-6">
        <div className="space-y-2">
          <p className="eyebrow">Secure access</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
            Sign in to admin
          </h1>
          <p className="text-sm leading-6 text-slate-500">
            Lightweight auth screen restored so the full dashboard structure stays intact.
          </p>
        </div>

        <form className="mt-6 grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="team@company.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Enter password" />
          </div>

          <Button className="mt-2 w-full">Sign in</Button>
        </form>

        <p className="mt-4 text-sm text-slate-500">
          Continue to the{" "}
          <Link href="/dashboard" className="font-semibold text-[var(--accent)]">
            dashboard
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
