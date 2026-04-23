"use client";

import { useState, type ReactNode } from "react";

import { Sidebar } from "@/components/Sidebar";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="dashboard-shell">
      <div
        className={`dashboard-grid ${isCollapsed ? "dashboard-grid-collapsed" : ""}`}
      >
        <Sidebar
          isCollapsed={isCollapsed}
          onToggle={() => setIsCollapsed((current) => !current)}
        />
        <main className="px-4 py-4 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
