import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import SnippetForm from "@/components/snippet/SnippetForm";

export const metadata = {
  title: "New Snippet - SnipStash",
};

export default async function NewSnippetPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const collections = await db.collection.findMany({
    where: { userId: session.user.id },
    orderBy: { name: "asc" },
  });

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Create New Snippet
        </h1>
        <p className="mt-1 text-base text-muted-foreground">
          Save a code snippet to your library.
        </p>
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <SnippetForm collections={collections} />
      </div>
    </>
  );
}
