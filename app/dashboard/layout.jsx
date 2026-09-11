import { auth, signOut } from "@/lib/auth";
import DashboardNav from "@/components/dashboard/DashboardNav";

export const metadata = {
  title: "Dashboard - SnipStash",
};

export default async function DashboardLayout({ children }) {
  const session = await auth();

  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <div className="min-h-screen">
      <DashboardNav session={session} signOutAction={signOutAction} />
      <main className="px-6 py-8 sm:px-10 lg:px-16">
        {children}
      </main>
    </div>
  );
}
