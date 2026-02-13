"use server";

import crypto from "crypto";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { sendPasswordResetEmail } from "@/lib/email";

export async function requestPasswordReset(formData) {
  const email = formData.get("email");

  if (!email) {
    return { error: "Email is required." };
  }

  try {
    const user = await db.user.findUnique({
      where: { email },
    });

    // Don't reveal whether the email exists or if user is OAuth-only
    if (!user || !user.password) {
      return { success: true };
    }

    const token = crypto.randomUUID();

    // Delete any existing reset tokens for this email
    await db.verificationToken.deleteMany({
      where: { identifier: email },
    });

    // Create a new token that expires in 1 hour
    await db.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    await sendPasswordResetEmail(email, token);
  } catch (error) {
    console.error("Password reset request error:", error);
    // Return success even on error to not reveal information
  }

  return { success: true };
}

export async function resetPassword(formData) {
  const token = formData.get("token");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (!token) {
    return { error: "Invalid reset link." };
  }

  if (!password || !confirmPassword) {
    return { error: "Password and confirmation are required." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  try {
    const verificationToken = await db.verificationToken.findUnique({
      where: { token },
    });

    if (!verificationToken) {
      return { error: "Invalid or expired reset link. Please request a new one." };
    }

    if (verificationToken.expires < new Date()) {
      // Clean up expired token
      await db.verificationToken.delete({
        where: { token },
      });
      return { error: "This reset link has expired. Please request a new one." };
    }

    const user = await db.user.findUnique({
      where: { email: verificationToken.identifier },
    });

    if (!user) {
      return { error: "Account not found." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    // Delete the used token
    await db.verificationToken.delete({
      where: { token },
    });

    return { success: true };
  } catch (error) {
    console.error("Password reset error:", error);
    return { error: "Something went wrong. Please try again." };
  }
}
