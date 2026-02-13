import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SnippetForm from "@/components/snippet/SnippetForm";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const snippet = await db.snippet.findUnique({
    where: { id },
    select: { title: true },
  });
  return {
    title: snippet ? `Edit ${snippet.title} - SnipStash` : "Snippet Not Found",
  };
}

export default async function EditSnippetPage({ params }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  const snippet = await db.snippet.findUnique({
    where: { id },
    include: {
      tags: {
        include: { tag: true },
      },
    },
  });

  if (!snippet || snippet.userId !== session.user.id) {
    notFound();
  }

  const collections = await db.collection.findMany({
    where: { userId: session.user.id },
    orderBy: { name: "asc" },
  });

  return (
    <>
      <div className="mb-6">
        <Link
          href={`/dashboard/snippet/${snippet.id}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to snippet
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Edit Snippet</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Update your code snippet.
        </p>
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <SnippetForm initialData={snippet} collections={collections} />
      </div>
    </>
  );
}
