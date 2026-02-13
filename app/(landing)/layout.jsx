import { auth, signOut } from "@/lib/auth";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

async function handleSignOut() {
  "use server";
  await signOut({ redirectTo: "/" });
}

export default async function LandingLayout({ children }) {
  let isLoggedIn = false;
  try {
    const session = await auth();
    isLoggedIn = !!session?.user;
  } catch {
    // Not authenticated
  }

  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} signOutAction={handleSignOut} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
