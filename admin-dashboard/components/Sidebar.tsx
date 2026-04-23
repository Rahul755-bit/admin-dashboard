"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SVGProps } from "react";

import { navItems } from "@/lib/dashboard-data";

type IconProps = SVGProps<SVGSVGElement>;

function DashboardIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M4 13.5h7V4H4v9.5Z" />
      <path d="M13 20h7v-6.5h-7V20Z" />
      <path d="M13 11h7V4h-7v7Z" />
      <path d="M4 20h7v-4.5H4V20Z" />
    </svg>
  );
}

function AnalyticsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M4 19h16" />
      <path d="M7 16V9" />
      <path d="M12 16V5" />
      <path d="M17 16v-3" />
    </svg>
  );
}

function OrdersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M7 6h13" />
      <path d="M7 12h13" />
      <path d="M7 18h13" />
      <path d="M4 6h.01" />
      <path d="M4 12h.01" />
      <path d="M4 18h.01" />
    </svg>
  );
}

function UsersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M16 19a4 4 0 0 0-8 0" />
      <path d="M12 13a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
      <path d="M19 19a3 3 0 0 0-2.3-2.92" />
      <path d="M16.5 6.2a3 3 0 0 1 0 5.6" />
    </svg>
  );
}

function SettingsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 15.25A3.25 3.25 0 1 0 12 8.75a3.25 3.25 0 0 0 0 6.5Z" />
      <path d="M19.4 15a1 1 0 0 0 .2 1.1l.05.05a2 2 0 1 1-2.83 2.83l-.05-.05a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.92V20a2 2 0 1 1-4 0v-.08a1 1 0 0 0-.6-.92 1 1 0 0 0-1.1.2l-.05.05a2 2 0 1 1-2.83-2.83l.05-.05a1 1 0 0 0 .2-1.1 1 1 0 0 0-.92-.6H4a2 2 0 1 1 0-4h.08a1 1 0 0 0 .92-.6 1 1 0 0 0-.2-1.1l-.05-.05a2 2 0 1 1 2.83-2.83l.05.05a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.92V4a2 2 0 1 1 4 0v.08a1 1 0 0 0 .6.92 1 1 0 0 0 1.1-.2l.05-.05a2 2 0 1 1 2.83 2.83l-.05.05a1 1 0 0 0-.2 1.1 1 1 0 0 0 .92.6H20a2 2 0 1 1 0 4h-.08a1 1 0 0 0-.92.6Z" />
    </svg>
  );
}

function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </svg>
  );
}

function ChevronIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

const navIcons = {
  Dashboard: DashboardIcon,
  Analytics: AnalyticsIcon,
  Orders: OrdersIcon,
  Users: UsersIcon,
  Settings: SettingsIcon,
} as const;

type SidebarProps = {
  isCollapsed: boolean;
  onToggle: () => void;
};

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`border-b border-[var(--border)] bg-slate-950 text-white transition-all duration-300 lg:min-h-screen lg:border-b-0 lg:border-r ${
        isCollapsed ? "lg:w-[96px]" : "lg:w-[280px]"
      }`}
    >
      <div
        className={`sticky top-0 flex flex-col gap-8 py-6 transition-all duration-300 ${
          isCollapsed ? "px-3" : "px-5"
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold">
              AD
            </div>
            <button
              type="button"
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/12 hover:text-white"
              onClick={onToggle}
            >
              <MenuIcon className={`h-5 w-5 transition-transform ${isCollapsed ? "rotate-180" : ""}`} />
            </button>
          </div>
          <div className={isCollapsed ? "hidden" : "block"}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Admin Dashboard
            </p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-slate-300">
              Lightweight control center for revenue, orders, users, and team health.
            </p>
          </div>
        </div>

        <nav className="grid gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = navIcons[item.label as keyof typeof navIcons];
            const itemClasses = isActive
              ? "bg-white shadow-[0_10px_24px_rgba(15,23,42,0.18)]"
              : "bg-white/5 hover:bg-white/10 hover:translate-x-1";
            const labelClasses = isActive ? "text-slate-950" : "text-slate-200";
            const badgeClasses = isActive
              ? "bg-slate-100 text-slate-700"
              : "bg-white/10 text-slate-200";
            const iconClasses = isActive ? "text-slate-950" : "text-slate-300";
            const chevronClasses = isActive
              ? "translate-x-0 opacity-100 text-slate-500"
              : "translate-x-[-4px] opacity-0 text-slate-400 group-hover:translate-x-0 group-hover:opacity-100";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${itemClasses}`}
                title={isCollapsed ? item.label : undefined}
              >
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 items-center justify-center rounded-2xl transition ${
                      isActive ? "bg-[var(--accent-soft)]" : "bg-white/5 group-hover:bg-white/10"
                    }`}
                  >
                    {Icon ? <Icon className={`h-4.5 w-4.5 ${iconClasses}`} /> : null}
                  </span>
                  <span className={`${labelClasses} ${isCollapsed ? "hidden" : "inline"}`}>
                    {item.label}
                  </span>
                </span>
                <span
                  className={`flex items-center gap-2 ${isCollapsed ? "hidden" : "flex"}`}
                >
                  {item.badge ? (
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${badgeClasses}`}>
                      {item.badge}
                    </span>
                  ) : null}
                  <ChevronIcon className={`h-4 w-4 transition ${chevronClasses}`} />
                </span>
              </Link>
            );
          })}
        </nav>

        {!isCollapsed ? (
          <div className="rounded-3xl bg-white/5 p-4">
            <p className="text-sm font-semibold">Performance note</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              This rebuild avoids extra UI and chart libraries, which keeps the app responsive on low-resource systems.
            </p>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
