import { auth } from "@/lib/auth";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { CTASection } from "@/components/landing/CTASection";

export default async function Home() {
  let isLoggedIn = false;
  try {
    const session = await auth();
    isLoggedIn = !!session?.user;
  } catch {
    // Not authenticated
  }

  return (
    <>
      <HeroSection isLoggedIn={isLoggedIn} />
      <FeaturesSection />
      <HowItWorksSection />
      <CTASection isLoggedIn={isLoggedIn} />
    </>
  );
}
