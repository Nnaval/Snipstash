import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import SettingsForm from "@/components/dashboard/SettingsForm";

export const metadata = {
  title: "Settings - SnipStash",
};

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, password: true },
  });

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold text-foreground">Settings</h1>
      <SettingsForm
        initialName={user.name || ""}
        initialEmail={user.email}
        hasPassword={!!user.password}
      />
    </>
  );
}
