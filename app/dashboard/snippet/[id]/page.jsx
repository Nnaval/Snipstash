import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Pencil, Globe, Lock, Calendar, Clock } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";
import CodeBlock from "@/components/snippet/CodeBlock";
import CopyButton from "@/components/snippet/CopyButton";
import ShareButton from "@/components/snippet/ShareButton";
import DeleteSnippetButton from "@/components/snippet/DeleteSnippetButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const snippet = await db.snippet.findUnique({
    where: { id },
    select: { title: true },
  });
  return {
    title: snippet ? `${snippet.title} - SnipStash` : "Snippet Not Found",
  };
}

export default async function SnippetViewPage({ params }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  const snippet = await db.snippet.findUnique({
    where: { id },
    include: {
      tags: {
        include: { tag: true },
      },
    },
  });

  if (!snippet || snippet.userId !== session.user.id) {
    notFound();
  }

  const langLabel =
    LANGUAGES.find((l) => l.value === snippet.language)?.label ||
    snippet.language;

  const createdDate = new Date(snippet.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const updatedDate = new Date(snippet.updatedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
      </div>

      <div className="rounded-2xl bg-card ring-1 ring-border/50">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-border/50 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                {langLabel}
              </span>
              <span
                className={`flex items-center gap-1 rounded-md px-2.5 py-0.5 text-xs font-medium ${
                  snippet.isPublic
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {snippet.isPublic ? (
                  <Globe className="h-3 w-3" />
                ) : (
                  <Lock className="h-3 w-3" />
                )}
                {snippet.isPublic ? "Public" : "Private"}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              {snippet.title}
            </h1>
            {snippet.description && (
              <p className="mt-2 text-sm text-muted-foreground">
                {snippet.description}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/dashboard/snippet/${snippet.id}/edit`}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
            >
              <Pencil className="h-4 w-4" />
              Edit
            </Link>
            <DeleteSnippetButton snippetId={snippet.id} />
          </div>
        </div>

        {/* Code */}
        <div className="p-6 sm:p-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Code
            </span>
            <div className="flex items-center gap-1">
              {snippet.isPublic && <ShareButton snippetId={snippet.id} />}
              <CopyButton code={snippet.code} />
            </div>
          </div>
          <CodeBlock code={snippet.code} language={snippet.language} />
        </div>

        {/* Footer: tags + timestamps */}
        <div className="flex flex-col gap-4 border-t border-border/50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap gap-1.5">
            {snippet.tags.map((st) => (
              <span
                key={st.tag.name}
                className="rounded-md bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
              >
                {st.tag.name}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Created {createdDate}
            </span>
            {snippet.updatedAt > snippet.createdAt && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                Updated {updatedDate}
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
