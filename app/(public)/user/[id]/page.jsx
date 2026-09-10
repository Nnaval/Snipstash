import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import { User, Calendar, Code2 } from "lucide-react";
import PublicSnippetCard from "@/components/public/PublicSnippetCard";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const user = await db.user.findUnique({
    where: { id },
    select: { name: true },
  });

  if (!user) {
    return { title: "User Not Found - SnipStash" };
  }

  return {
    title: `${user.name || "Anonymous"} - SnipStash`,
    description: `View public snippets by ${user.name || "Anonymous"} on SnipStash`,
    openGraph: {
      title: `${user.name || "Anonymous"} - SnipStash`,
      description: `View public snippets by ${user.name || "Anonymous"} on SnipStash`,
    },
  };
}

export default async function UserProfilePage({ params }) {
  const { id } = await params;

  const user = await db.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      image: true,
      createdAt: true,
    },
  });

  if (!user) {
    notFound();
  }

  const snippets = await db.snippet.findMany({
    where: { userId: id, isPublic: true },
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
      {/* Profile header */}
      <div className="mb-8 rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <div className="flex items-center gap-4">
          {user.image ? (
            <Image
              src={user.image}
              alt=""
              width={64}
              height={64}
              className="rounded-full ring-2 ring-border/50"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 ring-2 ring-border/50">
              <User className="h-8 w-8 text-accent" />
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {user.name || "Anonymous"}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                Joined {joinDate}
              </span>
              <span className="flex items-center gap-1">
                <Code2 className="h-3.5 w-3.5" />
                {snippets.length} public {snippets.length === 1 ? "snippet" : "snippets"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Public snippets */}
      {snippets.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {snippets.map((snippet) => (
            <PublicSnippetCard key={snippet.id} snippet={snippet} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-card p-12 text-center ring-1 ring-border/50">
          <Code2 className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            No public snippets yet
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            This user hasn&apos;t shared any public snippets.
          </p>
        </div>
      )}
    </>
  );
}
