import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { Code2, FolderOpen } from "lucide-react";
import SnippetList from "@/components/dashboard/SnippetList";
import SearchFilterBar from "@/components/dashboard/SearchFilterBar";
import ActiveFilters from "@/components/dashboard/ActiveFilters";
import DashboardStat from "@/components/dashboard/DashboardStat";
import ShareProfileButton from "@/components/dashboard/ShareProfileButton";

function buildOrderBy(sort) {
  switch (sort) {
    case "oldest":
      return { createdAt: "asc" };
    case "title-az":
      return { title: "asc" };
    case "title-za":
      return { title: "desc" };
    case "updated":
      return { updatedAt: "desc" };
    default:
      return { createdAt: "desc" };
  }
}

export default async function DashboardPage({ searchParams }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const params = await searchParams;
  const q = params?.q || "";
  const language = params?.language || "";
  const tag = params?.tag || "";
  const collection = params?.collection || "";
  const sort = params?.sort || "newest";

  const where = { userId: session.user.id };

  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { code: { contains: q, mode: "insensitive" } },
      { language: { contains: q, mode: "insensitive" } },
      { tags: { some: { tag: { name: { contains: q, mode: "insensitive" } } } } },
    ];
  }

  if (language) {
    where.language = language;
  }

  if (tag) {
    where.tags = { some: { tag: { name: tag } } };
  }

  if (collection) {
    where.collectionId = collection;
  }

  const [snippets, userTags, collections, totalSnippets, totalCollections] =
    await Promise.all([
      db.snippet.findMany({
        where,
        include: {
          tags: { include: { tag: true } },
          collection: true,
        },
        orderBy: buildOrderBy(sort),
      }),
      db.tag.findMany({
        where: {
          snippets: { some: { snippet: { userId: session.user.id } } },
        },
        orderBy: { name: "asc" },
      }),
      db.collection.findMany({
        where: { userId: session.user.id },
        orderBy: { name: "asc" },
      }),
      db.snippet.count({ where: { userId: session.user.id } }),
      db.collection.count({ where: { userId: session.user.id } }),
    ]);

  const hasFilters = q || language || tag || collection;

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">
          Welcome, {session.user.name || "Developer"}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <DashboardStat
            icon={Code2}
            value={totalSnippets}
            label={totalSnippets === 1 ? "Snippet" : "Snippets"}
          />
          <DashboardStat
            icon={FolderOpen}
            value={totalCollections}
            label={totalCollections === 1 ? "Collection" : "Collections"}
          />
          <ShareProfileButton userId={session.user.id} />
        </div>
      </div>

      <div className="mb-3">
        <SearchFilterBar tags={userTags} collections={collections} />
      </div>

      <div className="mb-12">
        <ActiveFilters collections={collections} />
      </div>

      {hasFilters && snippets.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 py-16">
          <p className="mb-2 text-xl font-semibold text-foreground">
            No snippets found
          </p>
          <p className="text-base text-muted-foreground">
            Try adjusting your search or filters.
          </p>
        </div>
      ) : (
        <SnippetList snippets={snippets} />
      )}
    </>
  );
}
