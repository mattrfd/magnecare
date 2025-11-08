import { Header, Notification } from "@/components/layout";
import { HeroSection, LearnMoreSection, NetworkSection } from "@/components/sections";

export default function Home() {
  return (
    <main>
      <Notification />
      <Header />
      <HeroSection />
      <LearnMoreSection />
      <NetworkSection />
    </main>
  );
}
