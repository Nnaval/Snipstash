import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";
import DeleteCollectionButton from "@/components/dashboard/DeleteCollectionButton";
import SnippetList from "@/components/dashboard/SnippetList";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const collection = await db.collection.findUnique({
    where: { id },
    select: { name: true },
  });
  return {
    title: collection
      ? `${collection.name} - SnipStash`
      : "Collection Not Found",
  };
}

export default async function CollectionDetailPage({ params }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  const collection = await db.collection.findUnique({
    where: { id },
    include: {
      snippets: {
        include: {
          tags: { include: { tag: true } },
          collection: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!collection || collection.userId !== session.user.id) {
    notFound();
  }

  return (
    <>
      <div className="mb-6">
        <Link
          href="/dashboard/collections"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to collections
        </Link>
      </div>

      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {collection.name}
          </h1>
          {collection.description && (
            <p className="mt-1 text-sm text-muted-foreground">
              {collection.description}
            </p>
          )}
          <p className="mt-2 text-xs text-muted-foreground">
            {collection.snippets.length} snippet
            {collection.snippets.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/dashboard/collections/${collection.id}/edit`}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </Link>
          <DeleteCollectionButton collectionId={collection.id} />
        </div>
      </div>

      <SnippetList snippets={collection.snippets} />
    </>
  );
}
