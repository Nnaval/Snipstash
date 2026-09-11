import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { User, Calendar, Code2, ArrowLeft } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";
import PublicSnippetCard from "@/components/public/PublicSnippetCard";
import CopyProfileLinkButton from "@/components/public/CopyProfileLinkButton";

async function getUserData(id) {
  const [user, allSnippets] = await Promise.all([
    db.user.findUnique({
      where: { id },
      select: { id: true, name: true, image: true, createdAt: true },
    }),
    db.snippet.findMany({
      where: { userId: id, isPublic: true },
      select: { language: true },
    }),
  ]);
  return { user, allSnippets };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { user } = await getUserData(id);

  if (!user) return { title: "User Not Found - SnipStash" };

  return {
    title: `${user.name || "Anonymous"} - SnipStash`,
    description: `View public snippets by ${user.name || "Anonymous"} on SnipStash`,
    openGraph: {
      title: `${user.name || "Anonymous"} - SnipStash`,
      description: `View public snippets by ${user.name || "Anonymous"} on SnipStash`,
    },
  };
}

export default async function UserProfilePage({ params, searchParams }) {
  const { id } = await params;
  const { lang } = await searchParams;

  const { user, allSnippets } = await getUserData(id);

  if (!user) notFound();

  // Unique languages with counts
  const languageCounts = allSnippets.reduce((acc, s) => {
    acc[s.language] = (acc[s.language] || 0) + 1;
    return acc;
  }, {});
  const usedLanguages = Object.keys(languageCounts).sort();

  // Filtered snippets for display
  const where = { userId: id, isPublic: true };
  if (lang && usedLanguages.includes(lang)) where.language = lang;

  const snippets = await db.snippet.findMany({
    where,
    include: {
      user: { select: { id: true, name: true, image: true } },
      tags: { include: { tag: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const joinDate = new Date(user.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });

  return (
    <>
      <div className="mb-6">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Discover
        </Link>
      </div>

      {/* Profile header */}
      <div className="mb-8 rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-5">
            {user.image ? (
              <Image
                src={user.image}
                alt=""
                width={80}
                height={80}
                className="rounded-full ring-2 ring-border/50"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-accent/10 ring-2 ring-border/50">
                <User className="h-9 w-9 text-accent" />
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                {user.name || "Anonymous"}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  Joined {joinDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Code2 className="h-4 w-4" />
                  {allSnippets.length} public {allSnippets.length === 1 ? "snippet" : "snippets"}
                </span>
                {usedLanguages.length > 0 && (
                  <span className="text-muted-foreground">
                    {usedLanguages.length} {usedLanguages.length === 1 ? "language" : "languages"}
                  </span>
                )}
              </div>
            </div>
          </div>

          <CopyProfileLinkButton userId={user.id} />
        </div>
      </div>

      {/* Language filter */}
      {usedLanguages.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2">
          <Link
            href={`/user/${id}`}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
              !lang
                ? "bg-accent text-accent-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </Link>
          {usedLanguages.map((l) => {
            const label = LANGUAGES.find((x) => x.value === l)?.label || l;
            const isActive = lang === l;
            return (
              <Link
                key={l}
                href={`/user/${id}?lang=${l}`}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
                <span className="ml-1.5 text-xs opacity-70">{languageCounts[l]}</span>
              </Link>
            );
          })}
        </div>
      )}

      {/* Snippets grid */}
      {snippets.length > 0 ? (
        <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {snippets.map((snippet) => (
            <PublicSnippetCard key={snippet.id} snippet={snippet} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-card p-12 text-center ring-1 ring-border/50">
          <Code2 className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            {lang ? "No snippets in this language" : "No public snippets yet"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {lang
              ? "Try selecting a different language above."
              : "This user hasn't shared any public snippets."}
          </p>
        </div>
      )}
    </>
  );
}
