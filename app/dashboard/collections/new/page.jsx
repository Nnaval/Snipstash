import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CollectionForm from "@/components/dashboard/CollectionForm";

export const metadata = {
  title: "New Collection - SnipStash",
};

export default async function NewCollectionPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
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

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Create New Collection
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Group related snippets together.
        </p>
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <CollectionForm />
      </div>
    </>
  );
}
