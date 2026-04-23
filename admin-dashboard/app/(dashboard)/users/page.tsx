"use client";

import { useEffect, useState } from "react";

import { Header } from "@/components/Header";
import { SectionCard } from "@/components/SectionCard";
import { Button } from "@/components/ui/button";
import { UserModal, type UserForm } from "@/components/UserModal";
import { teamMembers } from "@/lib/dashboard-data";

type StoredUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  region: string;
  status: "Active" | "Review" | "At Risk";
};

const USERS_STORAGE_KEY = "admin-dashboard-users";

const INITIAL_USERS: StoredUser[] = teamMembers.map((member) => ({
  ...member,
  id: `seed-${member.name.toLowerCase().replaceAll(" ", "-")}`,
  email: `${member.name.toLowerCase().replaceAll(" ", ".")}@company.com`,
}));

function createUserId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `user-${Date.now()}`;
}

function loadStoredUsers() {
  if (typeof window === "undefined") {
    return INITIAL_USERS;
  }

  const savedUsers = window.localStorage.getItem(USERS_STORAGE_KEY);

  if (!savedUsers) {
    return INITIAL_USERS;
  }

  try {
    return JSON.parse(savedUsers) as StoredUser[];
  } catch {
    return INITIAL_USERS;
  }
}

export default function UsersPage() {
  const [users, setUsers] = useState<StoredUser[]>(loadStoredUsers);

  useEffect(() => {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  function handleCreateUser(user: UserForm) {
    const newUser: StoredUser = {
      id: createUserId(),
      name: user.name,
      email: user.email,
      role: user.role,
      region: "Local workspace",
      status: "Active",
    };

    setUsers((currentUsers) => [newUser, ...currentUsers]);
  }

  function handleDeleteUser(userId: string) {
    setUsers((currentUsers) => currentUsers.filter((user) => user.id !== userId));
  }

  return (
    <div className="space-y-6">
      <Header
        title="Users"
        description="Team and operator visibility with a compact status-first layout."
      />

      <section className="card px-5 py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Team members</h2>
            <p className="text-sm text-slate-500">
              Current ownership of the admin workflows. Saved locally in this browser.
            </p>
          </div>
          <UserModal onCreateUser={handleCreateUser} />
        </div>
      </section>

      <SectionCard
        title="Access roster"
        description="Current ownership of the admin workflows."
      >
        <div className="table-grid">
          {users.map((member) => (
            <article
              key={member.id}
              className="grid gap-3 rounded-2xl border border-[var(--border)] bg-white px-4 py-4 md:grid-cols-[1.2fr_1fr_1fr_0.8fr_auto] md:items-center"
            >
              <div>
                <p className="font-semibold text-slate-900">{member.name}</p>
                <p className="text-sm text-slate-500">{member.email}</p>
              </div>
              <p className="text-sm text-slate-600">{member.role}</p>
              <p className="text-sm text-slate-600">{member.region}</p>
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
              <Button
                variant="ghost"
                className="justify-self-start px-3 py-2 text-red-600 hover:bg-red-50"
                onClick={() => handleDeleteUser(member.id)}
              >
                Delete
              </Button>
            </article>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
