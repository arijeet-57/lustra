"use client";

import { useEffect, useState } from "react";
import { Button, Input, Card, Badge } from "@lustra/ui";

interface Category {
  id: string;
  name: string;
  slug: string;
  _count: { designs: number };
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/admin/categories");
    const data = await res.json();
    setCategories(data.categories ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setError(null);

    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to create category");
      return;
    }
    setName("");
    load();
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to delete category");
      return;
    }
    load();
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-text">Categories</h1>
        <p className="text-sm text-muted mt-1">Catalogs designs are grouped under.</p>
      </div>

      <form onSubmit={handleAdd} className="flex items-end gap-3 max-w-md">
        <div className="flex-1">
          <Input
            label="New category"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Landing Pages"
          />
        </div>
        <Button type="submit" loading={loading}>
          Add
        </Button>
      </form>

      {error && <p className="text-xs text-red-600">{error}</p>}

      <Card className="divide-y divide-border">
        {categories.length === 0 && (
          <p className="p-5 text-sm text-muted">No categories yet — add one above.</p>
        )}
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-text">{cat.name}</span>
              <Badge>{cat._count.designs} designs</Badge>
            </div>
            <button
              onClick={() => handleDelete(cat.id)}
              className="text-xs text-muted hover:text-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        ))}
      </Card>
    </div>
  );
}
