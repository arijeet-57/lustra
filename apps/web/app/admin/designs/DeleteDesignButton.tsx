"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteDesignButton({ id }: { id: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Delete this design? This cannot be undone.")) return;
    setPending(true);
    await fetch(`/api/admin/designs/${id}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      disabled={pending}
      className="text-xs text-muted hover:text-red-600 transition-colors disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
