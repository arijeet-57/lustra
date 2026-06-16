"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Input } from "@lustra/ui";

interface Category {
  id: string;
  name: string;
}

export interface DesignFormValues {
  id?: string;
  title: string;
  description: string;
  price: number;
  categoryId: string;
  liveUrl: string;
  screenshots: string[];
  techStack: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}

export function DesignForm({
  categories,
  initial,
}: {
  categories: Category[];
  initial?: Partial<DesignFormValues> & { id?: string };
}) {
  const router = useRouter();
  const [values, setValues] = useState<DesignFormValues>({
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    price: initial?.price ?? 0,
    categoryId: initial?.categoryId ?? categories[0]?.id ?? "",
    liveUrl: initial?.liveUrl ?? "",
    screenshots: initial?.screenshots ?? [],
    techStack: initial?.techStack ?? "",
    status: initial?.status ?? "PUBLISHED",
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    try {
      for (const file of Array.from(files)) {
        const presignRes = await fetch("/api/admin/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, contentType: file.type }),
        });
        if (!presignRes.ok) throw new Error("Failed to get upload URL");
        const { uploadUrl, publicUrl } = await presignRes.json();

        const putRes = await fetch(uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });
        if (!putRes.ok) throw new Error("Upload failed");

        setValues((v) => ({ ...v, screenshots: [...v.screenshots, publicUrl] }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removeScreenshot = (url: string) => {
    setValues((v) => ({ ...v, screenshots: v.screenshots.filter((s) => s !== url) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (values.screenshots.length === 0) {
      setError("Add at least one screenshot");
      return;
    }

    setSaving(true);
    const payload = {
      title: values.title,
      description: values.description,
      price: values.price,
      categoryId: values.categoryId,
      liveUrl: values.liveUrl,
      screenshots: values.screenshots,
      techStack: values.techStack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      status: values.status,
    };

    const res = await fetch(initial?.id ? `/api/admin/designs/${initial.id}` : "/api/admin/designs", {
      method: initial?.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to save design");
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-2xl">
      <Input
        label="Title"
        required
        value={values.title}
        onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
        placeholder="Aurora Dashboard Kit"
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-silver">Description</label>
        <textarea
          rows={4}
          value={values.description}
          onChange={(e) => setValues((v) => ({ ...v, description: e.target.value }))}
          placeholder="Short description of this design…"
          className="rounded-md bg-surface border border-border px-3 py-2 text-sm text-text placeholder:text-muted outline-none focus-within:border-silver/30 transition-colors resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-silver">Category</label>
          <select
            value={values.categoryId}
            onChange={(e) => setValues((v) => ({ ...v, categoryId: e.target.value }))}
            className="h-9 rounded-md bg-surface border border-border px-3 text-sm text-text outline-none"
          >
            {categories.length === 0 && <option value="">No categories yet</option>}
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-silver">Status</label>
          <select
            value={values.status}
            onChange={(e) =>
              setValues((v) => ({ ...v, status: e.target.value as DesignFormValues["status"] }))
            }
            className="h-9 rounded-md bg-surface border border-border px-3 text-sm text-text outline-none"
          >
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      <Input
        label="Live site URL"
        type="url"
        value={values.liveUrl}
        onChange={(e) => setValues((v) => ({ ...v, liveUrl: e.target.value }))}
        placeholder="https://your-deployed-site.com"
      />

      <Input
        label="Tech stack (comma separated)"
        value={values.techStack}
        onChange={(e) => setValues((v) => ({ ...v, techStack: e.target.value }))}
        placeholder="Next.js, Tailwind, Framer Motion"
      />

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-silver">Screenshots</label>

        {values.screenshots.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {values.screenshots.map((url) => (
              <div key={url} className="relative group rounded-lg overflow-hidden border border-border aspect-video">
                <Image src={url} alt="" fill className="object-cover" unoptimized />
                <button
                  type="button"
                  onClick={() => removeScreenshot(url)}
                  className="absolute top-1 right-1 w-5 h-5 rounded bg-bg/80 text-text text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <label className="glass flex items-center justify-center h-24 rounded-lg border-dashed cursor-pointer text-sm text-muted hover:text-text transition-colors">
          {uploading ? "Uploading…" : "Click or drop images to upload"}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/avif"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </label>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      <div className="flex items-center gap-3">
        <Button type="submit" loading={saving} disabled={uploading}>
          {initial?.id ? "Save changes" : "Create design"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.push("/admin")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
