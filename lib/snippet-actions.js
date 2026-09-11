"use server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createSnippet(formData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in to create a snippet." };
  }

  const title = formData.get("title")?.toString().trim();
  const code = formData.get("code")?.toString();
  const language = formData.get("language")?.toString();
  const description = formData.get("description")?.toString().trim() || null;
  const isPublic = formData.get("isPublic") === "true";
  const tagsRaw = formData.get("tags")?.toString();
  const collectionId = formData.get("collectionId")?.toString() || null;

  if (!title || !code || !language) {
    return { error: "Title, code, and language are required." };
  }

  if (title.length > 100) {
    return { error: "Title must be 100 characters or less." };
  }

  if (collectionId) {
    const collection = await db.collection.findUnique({
      where: { id: collectionId },
    });
    if (!collection || collection.userId !== session.user.id) {
      return { error: "Collection not found." };
    }
  }

  const tags = tagsRaw ? JSON.parse(tagsRaw) : [];

  if (tags.length > 10) {
    return { error: "You can add a maximum of 10 tags per snippet." };
  }

  if (tags.some((tag) => typeof tag !== "string" || tag.trim().length === 0 || tag.length > 30)) {
    return { error: "Each tag must be between 1 and 30 characters." };
  }

  try {
    const snippet = await db.snippet.create({
      data: {
        title,
        code,
        language,
        description,
        isPublic,
        userId: session.user.id,
        collectionId,
        tags: {
          create: tags.map((tag) => ({
            tag: {
              connectOrCreate: {
                where: { name: tag },
                create: { name: tag },
              },
            },
          })),
        },
      },
    });

    revalidatePath("/dashboard");
    revalidateTag("public-snippets");
    redirect(`/dashboard/snippet/${snippet.id}`);
  } catch (error) {
    if (error?.digest?.includes("NEXT_REDIRECT")) throw error;
    return { error: "Failed to create snippet. Please try again." };
  }
}

export async function updateSnippet(snippetId, formData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in to update a snippet." };
  }

  const existing = await db.snippet.findUnique({
    where: { id: snippetId },
  });

  if (!existing || existing.userId !== session.user.id) {
    return { error: "Snippet not found." };
  }

  const title = formData.get("title")?.toString().trim();
  const code = formData.get("code")?.toString();
  const language = formData.get("language")?.toString();
  const description = formData.get("description")?.toString().trim() || null;
  const isPublic = formData.get("isPublic") === "true";
  const tagsRaw = formData.get("tags")?.toString();
  const collectionId = formData.get("collectionId")?.toString() || null;

  if (!title || !code || !language) {
    return { error: "Title, code, and language are required." };
  }

  if (title.length > 100) {
    return { error: "Title must be 100 characters or less." };
  }

  if (collectionId) {
    const collection = await db.collection.findUnique({
      where: { id: collectionId },
    });
    if (!collection || collection.userId !== session.user.id) {
      return { error: "Collection not found." };
    }
  }

  const tags = tagsRaw ? JSON.parse(tagsRaw) : [];

  if (tags.length > 10) {
    return { error: "You can add a maximum of 10 tags per snippet." };
  }

  if (tags.some((tag) => typeof tag !== "string" || tag.trim().length === 0 || tag.length > 30)) {
    return { error: "Each tag must be between 1 and 30 characters." };
  }

  try {
    await db.snippetTag.deleteMany({
      where: { snippetId },
    });

    await db.snippet.update({
      where: { id: snippetId },
      data: {
        title,
        code,
        language,
        description,
        isPublic,
        collectionId,
        tags: {
          create: tags.map((tag) => ({
            tag: {
              connectOrCreate: {
                where: { name: tag },
                create: { name: tag },
              },
            },
          })),
        },
      },
    });

    revalidatePath("/dashboard");
    revalidatePath(`/dashboard/snippet/${snippetId}`);
    revalidateTag("public-snippets");
    redirect(`/dashboard/snippet/${snippetId}`);
  } catch (error) {
    if (error?.digest?.includes("NEXT_REDIRECT")) throw error;
    return { error: "Failed to update snippet. Please try again." };
  }
}

export async function deleteSnippet(snippetId) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in to delete a snippet." };
  }

  const existing = await db.snippet.findUnique({
    where: { id: snippetId },
  });

  if (!existing || existing.userId !== session.user.id) {
    return { error: "Snippet not found." };
  }

  try {
    await db.snippet.delete({
      where: { id: snippetId },
    });

    revalidatePath("/dashboard");
    revalidateTag("public-snippets");
    redirect("/dashboard");
  } catch (error) {
    if (error?.digest?.includes("NEXT_REDIRECT")) throw error;
    return { error: "Failed to delete snippet. Please try again." };
  }
}
