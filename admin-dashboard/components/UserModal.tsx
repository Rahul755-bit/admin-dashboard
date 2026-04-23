"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type UserForm = {
  name: string;
  email: string;
  role: string;
};

const INITIAL_FORM: UserForm = {
  name: "",
  email: "",
  role: "",
};

type UserModalProps = {
  onCreateUser: (user: UserForm) => void;
};

export function UserModal({ onCreateUser }: UserModalProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<UserForm>(INITIAL_FORM);

  function updateField<K extends keyof UserForm>(key: K, value: UserForm[K]) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onCreateUser({
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role.trim(),
    });

    setOpen(false);
    setForm(INITIAL_FORM);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button>Add user</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create team member</DialogTitle>
          <DialogDescription>
            Add a new operator without loading a heavy modal library.
          </DialogDescription>
        </DialogHeader>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="user-name">Full name</Label>
            <Input
              id="user-name"
              required
              value={form.name}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("name", event.target.value)
              }
              placeholder="Ava Patel"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="user-email">Email</Label>
            <Input
              id="user-email"
              type="email"
              required
              value={form.email}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("email", event.target.value)
              }
              placeholder="ava@company.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="user-role">Role</Label>
            <Input
              id="user-role"
              required
              value={form.role}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("role", event.target.value)
              }
              placeholder="Operations lead"
            />
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save user</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
