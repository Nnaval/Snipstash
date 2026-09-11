"use client";

import { useState, useEffect, useRef } from "react";
import { updateProfile, changePassword, deleteAccount } from "@/lib/settings-actions";
import { User, Lock, AlertTriangle } from "lucide-react";

export default function SettingsForm({ initialName, initialEmail, hasPassword }) {
  const [profileMsg, setProfileMsg] = useState(null);
  const [passwordMsg, setPasswordMsg] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const deleteTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (deleteTimeoutRef.current) clearTimeout(deleteTimeoutRef.current);
    };
  }, []);

  async function handleProfileSubmit(e) {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMsg(null);
    const formData = new FormData(e.target);
    const result = await updateProfile(formData);
    setProfileLoading(false);
    if (result.error) {
      setProfileMsg({ type: "error", text: result.error });
    } else {
      setProfileMsg({ type: "success", text: "Profile updated successfully" });
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPasswordLoading(true);
    setPasswordMsg(null);
    const formData = new FormData(e.target);
    const result = await changePassword(formData);
    setPasswordLoading(false);
    if (result.error) {
      setPasswordMsg({ type: "error", text: result.error });
    } else {
      setPasswordMsg({ type: "success", text: "Password changed successfully" });
      e.target.reset();
    }
  }

  async function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true);
      deleteTimeoutRef.current = setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    if (deleteTimeoutRef.current) clearTimeout(deleteTimeoutRef.current);
    setDeleting(true);
    const result = await deleteAccount();
    if (result?.error) {
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  const inputClass =
    "w-full rounded-xl bg-muted px-4 py-3 text-base text-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent";

  return (
    <div className="space-y-8">
      {/* Profile Section */}
      <section className="rounded-2xl border border-border/50 bg-surface p-6">
        <div className="mb-4 flex items-center gap-2">
          <User className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-semibold text-foreground">Profile</h2>
        </div>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-base font-medium text-muted-foreground">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              defaultValue={initialName}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-base font-medium text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue={initialEmail}
              className={inputClass}
            />
          </div>
          {profileMsg && (
            <p className={`text-base ${profileMsg.type === "error" ? "text-red-400" : "text-green-400"}`}>
              {profileMsg.text}
            </p>
          )}
          <button
            type="submit"
            disabled={profileLoading}
            className="rounded-xl bg-accent px-6 py-3 text-base font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover disabled:opacity-50"
          >
            {profileLoading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </section>

      {/* Change Password Section — credentials users only */}
      {!hasPassword && (
        <section className="rounded-2xl border border-border/50 bg-surface p-6">
          <div className="mb-2 flex items-center gap-2">
            <Lock className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold text-foreground">Password</h2>
          </div>
          <p className="text-base text-muted-foreground">
            Your account is linked to Google. Password management is handled through your Google account.
          </p>
        </section>
      )}
      {hasPassword && (
        <section className="rounded-2xl border border-border/50 bg-surface p-6">
          <div className="mb-4 flex items-center gap-2">
            <Lock className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold text-foreground">Change Password</h2>
          </div>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label htmlFor="currentPassword" className="mb-1.5 block text-base font-medium text-muted-foreground">
                Current Password
              </label>
              <input
                id="currentPassword"
                name="currentPassword"
                type="password"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="newPassword" className="mb-1.5 block text-base font-medium text-muted-foreground">
                New Password
              </label>
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                required
                minLength={8}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="mb-1.5 block text-base font-medium text-muted-foreground">
                Confirm New Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                minLength={8}
                className={inputClass}
              />
            </div>
            {passwordMsg && (
              <p className={`text-base ${passwordMsg.type === "error" ? "text-red-400" : "text-green-400"}`}>
                {passwordMsg.text}
              </p>
            )}
            <button
              type="submit"
              disabled={passwordLoading}
              className="rounded-xl bg-accent px-6 py-3 text-base font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover disabled:opacity-50"
            >
              {passwordLoading ? "Changing..." : "Change Password"}
            </button>
          </form>
        </section>
      )}

      {/* Danger Zone */}
      <section className="rounded-2xl border border-red-500/30 bg-surface p-6">
        <div className="mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-400" />
          <h2 className="text-xl font-semibold text-red-400">Danger Zone</h2>
        </div>
        <p className="mb-4 text-base text-muted-foreground">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className={`rounded-xl px-6 py-3 text-base font-medium transition-all duration-200 disabled:opacity-50 ${
            confirmDelete
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
          }`}
        >
          {deleting ? "Deleting..." : confirmDelete ? "Click again to confirm" : "Delete Account"}
        </button>
      </section>
    </div>
  );
}
