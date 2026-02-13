import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CollectionForm from "@/components/dashboard/CollectionForm";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const collection = await db.collection.findUnique({
    where: { id },
    select: { name: true },
  });
  return {
    title: collection
      ? `Edit ${collection.name} - SnipStash`
      : "Collection Not Found",
  };
}

export default async function EditCollectionPage({ params }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  const collection = await db.collection.findUnique({
    where: { id },
  });

  if (!collection || collection.userId !== session.user.id) {
    notFound();
  }

  return (
    <>
      <div className="mb-6">
        <Link
          href={`/dashboard/collections/${collection.id}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to collection
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Edit Collection</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Update your collection details.
        </p>
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <CollectionForm initialData={collection} />
      </div>
    </>
  );
}
