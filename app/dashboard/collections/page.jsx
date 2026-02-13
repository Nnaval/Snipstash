import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { FolderPlus } from "lucide-react";
import CollectionList from "@/components/dashboard/CollectionList";

export const metadata = {
  title: "Collections - SnipStash",
};

export default async function CollectionsPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const collections = await db.collection.findMany({
    where: { userId: session.user.id },
    include: {
      _count: { select: { snippets: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Collections</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Organize your snippets into groups.
          </p>
        </div>
        <Link
          href="/dashboard/collections/new"
          className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover"
        >
          <FolderPlus className="h-4 w-4" />
          New Collection
        </Link>
      </div>

      <CollectionList collections={collections} />
    </>
  );
}
