"use client";

import type { UserRole, UserStatus } from "@prisma/client";
import { useTransition } from "react";
import { setMemberRole, setMemberStatus } from "@/app/kitchen/actions";

export function MemberControls({ id, role, status }: { id: string; role: UserRole; status: UserStatus }) {
  const [pending, start] = useTransition();
  return (
    <div className="flex items-center gap-2">
      <form action={setMemberRole.bind(null, id)}>
        <label className="sr-only" htmlFor={`role-${id}`}>
          Role
        </label>
        <select
          id={`role-${id}`}
          name="role"
          defaultValue={role}
          disabled={pending}
          onChange={(e) => {
            const fd = new FormData();
            fd.set("role", e.target.value);
            start(() => setMemberRole(id, fd));
          }}
          className="rounded-full border-2 border-ink bg-paper px-3 py-1.5 text-sm font-bold"
        >
          <option value="MEMBER">Member</option>
          <option value="MODERATOR">Moderator</option>
          <option value="ADMIN">Admin</option>
        </select>
      </form>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          const next = status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
          if (next === "SUSPENDED" && !window.confirm("Suspend this account? They can still browse.")) return;
          start(() => setMemberStatus(id, next));
        }}
        className="rounded-full border-2 border-ink px-3 py-1.5 text-sm font-bold hover:bg-cream disabled:opacity-50"
      >
        {status === "ACTIVE" ? "Suspend" : "Unsuspend"}
      </button>
    </div>
  );
}
