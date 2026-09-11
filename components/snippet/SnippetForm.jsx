"use client";

import { useState } from "react";
import { Save, Loader2 } from "lucide-react";
import CodeEditor from "./CodeEditor";
import LanguageSelect from "./LanguageSelect";
import TagInput from "./TagInput";
import { createSnippet, updateSnippet } from "@/lib/snippet-actions";

export default function SnippetForm({ initialData, collections = [] }) {
  const isEditing = !!initialData;

  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [code, setCode] = useState(initialData?.code || "");
  const [language, setLanguage] = useState(initialData?.language || "javascript");
  const [isPublic, setIsPublic] = useState(initialData?.isPublic || false);
  const [collectionId, setCollectionId] = useState(initialData?.collectionId || "");
  const [tags, setTags] = useState(initialData?.tags?.map((st) => st.tag.name) || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.set("title", title);
    formData.set("code", code);
    formData.set("language", language);
    formData.set("description", description);
    formData.set("isPublic", isPublic.toString());
    formData.set("tags", JSON.stringify(tags));
    formData.set("collectionId", collectionId);

    try {
      const result = isEditing
        ? await updateSnippet(initialData.id, formData)
        : await createSnippet(formData);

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
        <div className="rounded-xl bg-red-500/10 px-4 py-3 text-base text-red-400 ring-1 ring-red-500/20">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="mb-2 block text-base font-semibold text-foreground">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. React useDebounce Hook"
          required
          maxLength={100}
          className="w-full rounded-xl bg-muted px-4 py-3 text-base text-foreground placeholder:text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-base font-semibold text-foreground">
          Description{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What does this snippet do?"
          rows={2}
          className="w-full resize-none rounded-xl bg-muted px-4 py-3 text-base text-foreground placeholder:text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-base font-semibold text-foreground">
            Language
          </label>
          <LanguageSelect value={language} onChange={setLanguage} />
          <p className="mt-1.5 text-sm text-muted-foreground">
            19 languages available — scroll to see more
          </p>
        </div>
        <div>
          <label className="mb-2 block text-base font-semibold text-foreground">
            Visibility
          </label>
          <div className="flex gap-3">
            <label
              className={`flex flex-1 cursor-pointer items-start gap-3 rounded-xl px-4 py-3 ring-1 transition-all duration-200 ${
                !isPublic
                  ? "bg-accent/10 ring-accent/40"
                  : "bg-muted ring-border/50 hover:ring-border"
              }`}
            >
              <input
                type="radio"
                name="visibility"
                value="private"
                checked={!isPublic}
                onChange={() => setIsPublic(false)}
                className="mt-0.5 accent-current"
              />
              <div>
                <div className="text-base font-medium text-foreground">Private</div>
                <div className="text-sm text-muted-foreground">Only you</div>
              </div>
            </label>
            <label
              className={`flex flex-1 cursor-pointer items-start gap-3 rounded-xl px-4 py-3 ring-1 transition-all duration-200 ${
                isPublic
                  ? "bg-emerald-500/10 ring-emerald-500/30"
                  : "bg-muted ring-border/50 hover:ring-border"
              }`}
            >
              <input
                type="radio"
                name="visibility"
                value="public"
                checked={isPublic}
                onChange={() => setIsPublic(true)}
                className="mt-0.5 accent-current"
              />
              <div>
                <div className="text-base font-medium text-foreground">Public</div>
                <div className="text-sm text-muted-foreground">Anyone can view</div>
              </div>
            </label>
          </div>
        </div>
      </div>

      {collections.length > 0 && (
        <div>
          <label className="mb-2 block text-base font-semibold text-foreground">
            Collection{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <select
            value={collectionId}
            onChange={(e) => setCollectionId(e.target.value)}
            className="w-full rounded-xl bg-muted px-4 py-3 text-base text-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">No collection</option>
            {collections.map((col) => (
              <option key={col.id} value={col.id}>
                {col.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="mb-2 block text-base font-semibold text-foreground">
          Code
        </label>
        <CodeEditor value={code} onChange={setCode} language={language} />
      </div>

      <div>
        <label className="mb-2 block text-base font-semibold text-foreground">
          Tags{" "}
          <span className="font-normal text-muted-foreground">(press Enter to add)</span>
        </label>
        <TagInput tags={tags} onChange={setTags} />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading || !title.trim() || !code.trim()}
          className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Save className="h-5 w-5" />
          )}
          {isEditing ? "Save Changes" : "Create Snippet"}
        </button>
      </div>
    </form>
  );
}
