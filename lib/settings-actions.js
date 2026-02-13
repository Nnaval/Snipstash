"use server";

import { auth, signOut } from "@/lib/auth";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function updateProfile(formData) {
  const session = await auth();
  if (!session?.user) {
    return { error: "Not authenticated" };
  }

  const name = formData.get("name")?.trim();
  const email = formData.get("email")?.trim();

  if (!email) {
    return { error: "Email is required" };
  }

  try {
    const existing = await db.user.findUnique({ where: { email } });
    if (existing && existing.id !== session.user.id) {
      return { error: "Email is already in use" };
    }

    await db.user.update({
      where: { id: session.user.id },
      data: { name: name || null, email },
    });

    return { success: true };
  } catch (err) {
    return { error: "Failed to update profile" };
  }
}

export async function changePassword(formData) {
  const session = await auth();
  if (!session?.user) {
    return { error: "Not authenticated" };
  }

  const currentPassword = formData.get("currentPassword");
  const newPassword = formData.get("newPassword");
  const confirmPassword = formData.get("confirmPassword");

  if (!currentPassword || !newPassword || !confirmPassword) {
    return { error: "All password fields are required" };
  }

  if (newPassword.length < 8) {
    return { error: "New password must be at least 8 characters" };
  }

  if (newPassword !== confirmPassword) {
    return { error: "New passwords do not match" };
  }

  try {
    const user = await db.user.findUnique({ where: { id: session.user.id } });
    if (!user?.password) {
      return { error: "Password change is not available for OAuth accounts" };
    }

    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) {
      return { error: "Current password is incorrect" };
    }

    const hashed = await bcrypt.hash(newPassword, 12);
    await db.user.update({
      where: { id: session.user.id },
      data: { password: hashed },
    });

    return { success: true };
  } catch (err) {
    return { error: "Failed to change password" };
  }
}

export async function deleteAccount() {
  const session = await auth();
  if (!session?.user) {
    return { error: "Not authenticated" };
  }

  try {
    await db.user.delete({ where: { id: session.user.id } });
    await signOut({ redirectTo: "/" });
  } catch (err) {
    return { error: "Failed to delete account" };
  }
}
