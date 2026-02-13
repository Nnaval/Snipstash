import { auth, signOut } from "@/lib/auth";
import PublicNav from "@/components/public/PublicNav";

async function handleSignOut() {
  "use server";
  await signOut({ redirectTo: "/" });
}

export default async function PublicLayout({ children }) {
  let isLoggedIn = false;
  try {
    const session = await auth();
    isLoggedIn = !!session?.user;
  } catch {
    // Not authenticated — that's fine for public pages
  }

  return (
    <div className="min-h-screen">
      <PublicNav isLoggedIn={isLoggedIn} signOutAction={handleSignOut} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
