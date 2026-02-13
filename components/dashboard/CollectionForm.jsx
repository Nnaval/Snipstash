"use client";

import { useState } from "react";
import { Save, Loader2 } from "lucide-react";
import { createCollection, updateCollection } from "@/lib/collection-actions";

export default function CollectionForm({ initialData }) {
  const isEditing = !!initialData;

  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.set("name", name);
    formData.set("description", description);

    try {
      const result = isEditing
        ? await updateCollection(initialData.id, formData)
        : await createCollection(formData);

      if (result?.error) {
        setError(result.error);
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400 ring-1 ring-red-500/20">
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. React Hooks"
          required
          maxLength={50}
          className="w-full rounded-xl bg-muted px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Description{" "}
          <span className="text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What kind of snippets belong here?"
          rows={3}
          className="w-full resize-none rounded-xl bg-muted px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading || !name.trim()}
          className="flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {isEditing ? "Save Changes" : "Create Collection"}
        </button>
      </div>
    </form>
  );
}
