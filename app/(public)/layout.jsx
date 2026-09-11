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
      <main className="px-6 py-8 sm:px-10 lg:px-16">
        {children}
      </main>
    </div>
  );
}
