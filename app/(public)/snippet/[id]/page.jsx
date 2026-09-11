import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Image from "next/image";
import { LANGUAGES } from "@/lib/languages";
import CodeBlock from "@/components/snippet/CodeBlock";
import CopyButton from "@/components/snippet/CopyButton";
import ShareButton from "@/components/snippet/ShareButton";
import { unstable_cache } from "next/cache";

const getPublicSnippet = unstable_cache(
  async (id) => {
    return db.snippet.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, image: true } },
        tags: { include: { tag: true } },
      },
    });
  },
  ["public-snippet"],
  { revalidate: 60, tags: ["public-snippets"] }
);

export async function generateMetadata({ params }) {
  const { id } = await params;
  const snippet = await getPublicSnippet(id);

  if (!snippet) {
    return { title: "Snippet Not Found - SnipStash" };
  }

  const langLabel =
    LANGUAGES.find((l) => l.value === snippet.language)?.label ||
    snippet.language;

  return {
    title: `${snippet.title} - SnipStash`,
    description: snippet.description || `A ${langLabel} snippet shared on SnipStash`,
    openGraph: {
      title: `${snippet.title} - SnipStash`,
      description: snippet.description || `A ${langLabel} snippet shared on SnipStash`,
      type: "article",
    },
  };
}

export default async function PublicSnippetPage({ params }) {
  const { id } = await params;
  const session = await auth();

  const snippet = await getPublicSnippet(id);

  if (!snippet || !snippet.isPublic) {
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
          href="/explore"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to explore
        </Link>
      </div>

      <div className="rounded-2xl bg-card ring-1 ring-border/50">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-border/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
              {langLabel}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {snippet.title}
          </h1>
          {snippet.description && (
            <p className="text-sm text-muted-foreground">
              {snippet.description}
            </p>
          )}
          <Link
            href={`/user/${snippet.user.id}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {snippet.user.image ? (
              <Image
                src={snippet.user.image}
                alt=""
                width={20}
                height={20}
                className="rounded-full"
              />
            ) : (
              <User className="h-4 w-4" />
            )}
            {snippet.user.name || "Anonymous"}
          </Link>
        </div>

        {/* Code */}
        <div className="p-6 sm:p-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Code
            </span>
            <div className="flex items-center gap-1">
              <ShareButton shareToken={snippet.shareToken} />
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

      {/* CTA for unauthenticated users */}
      {!session && (
        <div className="mt-8 rounded-2xl bg-card p-8 text-center ring-1 ring-border/50">
          <h2 className="text-lg font-semibold text-foreground">
            Save and organize your own snippets
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Join SnipStash to create, tag, and manage your code snippets.
          </p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Link
              href="/register"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-accent/40 hover:-translate-y-0.5"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="rounded-lg px-5 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
