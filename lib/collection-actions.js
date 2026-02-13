"use server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCollection(formData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in to create a collection." };
  }

  const name = formData.get("name")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;

  if (!name) {
    return { error: "Collection name is required." };
  }

  if (name.length > 50) {
    return { error: "Collection name must be 50 characters or less." };
  }

  try {
    const collection = await db.collection.create({
      data: {
        name,
        description,
        userId: session.user.id,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/collections");
    redirect(`/dashboard/collections/${collection.id}`);
  } catch (error) {
    if (error?.digest?.includes("NEXT_REDIRECT")) throw error;
    return { error: "Failed to create collection. Please try again." };
  }
}

export async function updateCollection(collectionId, formData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in to update a collection." };
  }

  const existing = await db.collection.findUnique({
    where: { id: collectionId },
  });

  if (!existing || existing.userId !== session.user.id) {
    return { error: "Collection not found." };
  }

  const name = formData.get("name")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;

  if (!name) {
    return { error: "Collection name is required." };
  }

  if (name.length > 50) {
    return { error: "Collection name must be 50 characters or less." };
  }

  try {
    await db.collection.update({
      where: { id: collectionId },
      data: { name, description },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/collections");
    revalidatePath(`/dashboard/collections/${collectionId}`);
    redirect(`/dashboard/collections/${collectionId}`);
  } catch (error) {
    if (error?.digest?.includes("NEXT_REDIRECT")) throw error;
    return { error: "Failed to update collection. Please try again." };
  }
}

export async function deleteCollection(collectionId) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in to delete a collection." };
  }

  const existing = await db.collection.findUnique({
    where: { id: collectionId },
  });

  if (!existing || existing.userId !== session.user.id) {
    return { error: "Collection not found." };
  }

  try {
    await db.collection.delete({
      where: { id: collectionId },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/collections");
    redirect("/dashboard/collections");
  } catch (error) {
    if (error?.digest?.includes("NEXT_REDIRECT")) throw error;
    return { error: "Failed to delete collection. Please try again." };
  }
}
