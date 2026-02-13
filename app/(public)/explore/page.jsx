import { db } from "@/lib/db";
import { Compass } from "lucide-react";
import Link from "next/link";
import PublicSnippetCard from "@/components/public/PublicSnippetCard";
import ExploreSearchBar from "@/components/public/ExploreSearchBar";

const PAGE_SIZE = 20;

export const metadata = {
  title: "Explore Snippets - SnipStash",
  description: "Browse and discover public code snippets shared by the SnipStash community.",
};

export default async function ExplorePage({ searchParams }) {
  const { q, language, sort, cursor } = await searchParams;

  const where = { isPublic: true };

  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { code: { contains: q, mode: "insensitive" } },
    ];
  }

  if (language) {
    where.language = language;
  }

  let orderBy;
  switch (sort) {
    case "oldest":
      orderBy = { createdAt: "asc" };
      break;
    case "title-az":
      orderBy = { title: "asc" };
      break;
    case "title-za":
      orderBy = { title: "desc" };
      break;
    default:
      orderBy = { createdAt: "desc" };
  }

  const snippets = await db.snippet.findMany({
    where,
    include: {
      user: { select: { id: true, name: true, image: true } },
      tags: { include: { tag: true } },
    },
    orderBy,
    take: PAGE_SIZE + 1,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
  });

  const hasMore = snippets.length > PAGE_SIZE;
  const displaySnippets = hasMore ? snippets.slice(0, PAGE_SIZE) : snippets;
  const nextCursor = hasMore ? displaySnippets[displaySnippets.length - 1].id : null;

  function buildPageUrl(newCursor) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (language) params.set("language", language);
    if (sort && sort !== "newest") params.set("sort", sort);
    if (newCursor) params.set("cursor", newCursor);
    const qs = params.toString();
    return `/explore${qs ? `?${qs}` : ""}`;
  }

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Compass className="h-7 w-7 text-accent" />
          <h1 className="text-3xl font-bold text-foreground">Explore</h1>
        </div>
        <p className="text-muted-foreground">
          Discover code snippets shared by the community.
        </p>
      </div>

      <div className="mb-6">
        <ExploreSearchBar />
      </div>

      {displaySnippets.length > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displaySnippets.map((snippet) => (
              <PublicSnippetCard key={snippet.id} snippet={snippet} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex items-center justify-center gap-4">
            {cursor && (
              <Link
                href={buildPageUrl(null)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground ring-1 ring-border/50"
              >
                First Page
              </Link>
            )}
            {hasMore && (
              <Link
                href={buildPageUrl(nextCursor)}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover"
              >
                Next Page
              </Link>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-2xl bg-card p-12 text-center ring-1 ring-border/50">
          <Compass className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            No snippets found
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {q || language
              ? "Try adjusting your search or filters."
              : "No public snippets have been shared yet. Be the first!"}
          </p>
        </div>
      )}
    </>
  );
}
